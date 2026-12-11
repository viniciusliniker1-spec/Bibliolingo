import {
  createContext,
  type PropsWithChildren,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState
} from "react";
import { AppState } from "react-native";
import {
  applyAnswer,
  createInitialProgress,
  createLessonSession,
  finishActivity,
  resolveOwnerProgress
} from "../domain/progress";
import { loadOwnerProgress, saveOwnerProgress } from "../services/progressStorage";
import { useMobileAuth } from "./MobileAuthProvider";
import {
  createSyncEvent,
  enqueueSyncEvent,
  hasMeaningfulLocalProgress,
  mergeProgressProjection,
  progressFingerprint
} from "../../src/sync/engine";
import { GAMIFICATION } from "../../src/config/gamification";
import { classifySyncFailure } from "../../src/sync/errors";
import { GUEST_OWNER_KEY, ownerKeyFor, userIdFromOwnerKey } from "../../src/sync/ownership";
import { drainSyncQueue, SyncAuthError } from "../../src/sync/queue";
import type {
  CommonProgressProjection,
  RemoteProgressProjection,
  SyncConnectionState,
  SyncEvent
} from "../../src/sync/types";
import type { MobileAuthSession } from "../services/auth";
import { fetchMobileRemoteProgress, submitMobileSyncEvent } from "../services/syncRemote";
import {
  claimGuestMobileSyncQueue,
  getMobileDeviceId,
  readMobileSyncMetadata,
  updateMobileSyncMetadata,
  type MobileSyncMetadata
} from "../services/syncStorage";
import type { ActiveLessonSession, CompletionResult, MobileProgress } from "../types/progress";

interface MobileProgressContextValue {
  progress: MobileProgress;
  hydrated: boolean;
  syncStatus: SyncConnectionState;
  migrationRequired: boolean;
  startActivity: (activityId: string) => ActiveLessonSession;
  setStepIndex: (stepIndex: number) => void;
  answerQuestion: (questionId: string, correct: boolean) => void;
  completeActivity: (
    activityId: string,
    total: number,
    correct: number,
    checkpoint: boolean,
    passAccuracy?: number
  ) => CompletionResult;
  syncNow: () => Promise<void>;
  importLocalProgress: () => Promise<void>;
}

const MobileProgressContext = createContext<MobileProgressContextValue | null>(null);

const EMPTY_PROGRESS: MobileProgress = {
  schemaVersion: 1,
  xp: 0,
  streak: 0,
  bestStreak: 0,
  completedLessonIds: [],
  completedCheckpointIds: [],
  perfectLessonIds: [],
  incorrectQuestionIds: []
};

function projection(progress: MobileProgress): CommonProgressProjection {
  return {
    xp: progress.xp,
    streak: progress.streak,
    bestStreak: progress.bestStreak,
    lastStudyDate: progress.lastStudyDate,
    completedLessonIds: progress.completedLessonIds,
    completedCheckpointIds: progress.completedCheckpointIds,
    perfectLessonIds: progress.perfectLessonIds,
    earnedAchievementIds: [],
    incorrectQuestionIds: progress.incorrectQuestionIds
  };
}

function localDate() {
  const date = new Date();
  return [date.getFullYear(), String(date.getMonth() + 1).padStart(2, "0"), String(date.getDate()).padStart(2, "0")].join("-");
}

export function MobileProgressProvider({ children }: PropsWithChildren) {
  const { session, configured, refreshSession, loading: authLoading } = useMobileAuth();
  const ownerKey = ownerKeyFor(session?.user.id);
  const [progress, setProgress] = useState<MobileProgress>(EMPTY_PROGRESS);
  /** Dono (conta ou convidado) do progresso carregado. */
  const [progressOwner, setProgressOwner] = useState<string>();
  const [metadata, setMetadata] = useState<MobileSyncMetadata>({ pendingEvents: [], lastServerSequence: 0 });
  const [metadataOwner, setMetadataOwner] = useState<string>();
  const [syncStatus, setSyncStatus] = useState<SyncConnectionState>("local-only");
  const [migrationRequired, setMigrationRequired] = useState(false);
  const progressRef = useRef(progress);
  const progressOwnerRef = useRef<string | undefined>(undefined);
  const sessionRef = useRef<MobileAuthSession | undefined>(session);
  const syncing = useRef(false);
  const rerun = useRef(false);
  const remoteXpRef = useRef(0);
  const queueChainRef = useRef<Promise<void>>(Promise.resolve());
  const hydrated = !authLoading && progressOwner === ownerKey;
  const metadataReady = metadataOwner === ownerKey;

  useEffect(() => { sessionRef.current = session; }, [session]);

  /**
   * Atualiza o progresso de forma síncrona na ref, para que dois toques
   * seguidos (antes de a tela renderizar de novo) vejam o estado já alterado.
   */
  const commitProgress = useCallback((updater: (current: MobileProgress) => MobileProgress) => {
    const next = updater(progressRef.current);
    progressRef.current = next;
    setProgress(next);
    return next;
  }, []);

  // Carrega o progresso do dono atual; ao entrar, sair ou trocar de conta,
  // troca de balde (convidado -> conta mescla; conta -> outra não herda nada).
  useEffect(() => {
    if (authLoading) return;
    const previousOwner = progressOwnerRef.current;
    if (previousOwner === ownerKey) return;
    let active = true;
    resolveOwnerProgress(
      { previousOwner, nextOwner: ownerKey, current: progressRef.current },
      {
        load: loadOwnerProgress,
        save: saveOwnerProgress,
        claimGuestQueue: claimGuestMobileSyncQueue,
        guestOwnerKey: GUEST_OWNER_KEY
      }
    )
      .catch(() => createInitialProgress())
      .then((next) => {
        if (!active) return;
        progressOwnerRef.current = ownerKey;
        progressRef.current = next;
        setProgress(next);
        setProgressOwner(ownerKey);
      });
    return () => { active = false; };
  }, [authLoading, ownerKey]);

  useEffect(() => {
    if (authLoading) return;
    let active = true;
    setMigrationRequired(false);
    remoteXpRef.current = 0;
    readMobileSyncMetadata(ownerKey).then((stored) => {
      if (!active) return;
      setMetadata(stored);
      setMetadataOwner(ownerKey);
    });
    return () => { active = false; };
  }, [authLoading, ownerKey, progressOwner]);

  useEffect(() => {
    if (!hydrated || !progressOwner) return;
    saveOwnerProgress(progress, progressOwner).catch(() => undefined);
  }, [hydrated, progress, progressOwner]);

  const queueEvent = useCallback((
    eventType: SyncEvent["eventType"],
    payload: Record<string, unknown>
  ) => {
    const owner = progressOwnerRef.current ?? GUEST_OWNER_KEY;
    const operation = queueChainRef.current.then(async () => {
      const deviceId = await getMobileDeviceId();
      const event = createSyncEvent({
        deviceId,
        platform: "android",
        eventType,
        payload,
        localDate: localDate(),
        timezone: Intl.DateTimeFormat().resolvedOptions().timeZone,
        ownerId: userIdFromOwnerKey(owner)
      });
      const next = await updateMobileSyncMetadata(owner, (latest) => ({
        ...latest,
        pendingEvents: enqueueSyncEvent(latest.pendingEvents, event)
      }));
      if (progressOwnerRef.current === owner) setMetadata(next);
    });
    queueChainRef.current = operation.catch(() => undefined);
    return operation;
  }, []);

  const syncNowRef = useRef<() => Promise<void>>(async () => undefined);

  const syncNow = useCallback(async () => {
    const startSession = sessionRef.current;
    if (!startSession || !configured || !metadataReady || !hydrated) return;
    const userId = startSession.user.id;
    const owner = progressOwnerRef.current;
    if (!owner || userIdFromOwnerKey(owner) !== userId) return;
    if (syncing.current) {
      rerun.current = true;
      return;
    }
    syncing.current = true;
    rerun.current = false;
    setSyncStatus("syncing");
    let activeSession = startSession;
    let refreshed = false;
    // Token expirado: renova antes de desistir. Falha de rede na renovação é
    // lançada e vira "aguardando internet"; recusa definitiva vira "entre de novo".
    const refreshAuth = async () => {
      refreshed = true;
      const next = await refreshSession({ force: true });
      if (!next || next.user.id !== userId) return false;
      activeSession = next;
      sessionRef.current = next;
      return true;
    };
    try {
      // Renova antes de enviar se o token já está para expirar.
      if (activeSession.expires_at * 1000 - Date.now() < 60_000) {
        const next = await refreshSession().catch(() => activeSession);
        if (next && next.user.id === userId) activeSession = next;
      }
      await drainSyncQueue<MobileSyncMetadata>({
        ownerId: userId,
        read: () => readMobileSyncMetadata(owner),
        update: (mutator) => updateMobileSyncMetadata(owner, mutator),
        send: (event) => submitMobileSyncEvent(activeSession, event),
        onSent: (latest, _event, result) => ({
          ...latest,
          lastServerSequence: Math.max(latest.lastServerSequence, Number(result.server_sequence ?? 0)),
          lastSyncedAt: new Date().toISOString()
        }),
        refreshAuth
      });
      let remote: RemoteProgressProjection;
      try {
        remote = await fetchMobileRemoteProgress(activeSession);
      } catch (error) {
        if (classifySyncFailure(error) !== "auth") throw error;
        if (refreshed || !await refreshAuth()) throw new SyncAuthError();
        remote = await fetchMobileRemoteProgress(activeSession);
      }
      // A conta mudou durante a sincronização: o resultado não é deste progresso.
      if (progressOwnerRef.current !== owner) return;
      const local = projection(progressRef.current);
      remoteXpRef.current = remote.totalXp;
      const result = mergeProgressProjection(local, remote);
      if (result.changed || Boolean(remote.activeSession)) {
        commitProgress((current) => ({
          ...current,
          xp: result.merged.xp,
          streak: result.merged.streak,
          bestStreak: result.merged.bestStreak,
          lastStudyDate: result.merged.lastStudyDate,
          completedLessonIds: result.merged.completedLessonIds,
          completedCheckpointIds: result.merged.completedCheckpointIds,
          perfectLessonIds: result.merged.perfectLessonIds,
          incorrectQuestionIds: result.merged.incorrectQuestionIds,
          activeLesson: remote.activeSession && (
            !current.activeLesson
            || (current.activeLesson.activityId === remote.activeSession.activityId
              && remote.activeSession.stepIndex > current.activeLesson.stepIndex)
          ) ? {
            activityId: remote.activeSession.activityId,
            stepIndex: remote.activeSession.stepIndex,
            startedAt: remote.activeSession.startedAt,
            answers: remote.activeSession.answers,
            answeredQuestionIds: Object.keys(remote.activeSession.answers),
            correct: Object.values(remote.activeSession.answers).filter(Boolean).length,
            incorrect: Object.values(remote.activeSession.answers).filter((answer) => !answer).length,
            // As respostas desta sessão já foram creditadas onde foram dadas.
            answerXpCredited: Object.values(remote.activeSession.answers).filter(Boolean).length * GAMIFICATION.xp.exercise
          } : current.activeLesson
        }));
      }
      // Depois de uma importação, o servidor limita o XP antigo; só volta a
      // pedir se houver lições concluídas aqui que o servidor não tem.
      const alreadyImported = Boolean((await readMobileSyncMetadata(owner)).legacyImportedAt);
      setMigrationRequired(
        hasMeaningfulLocalProgress(local)
        && (result.localOnlyCount > 0 || (!alreadyImported && local.xp > remote.totalXp))
      );
      const latest = await readMobileSyncMetadata(owner);
      if (progressOwnerRef.current === owner) {
        setMetadata(latest);
        setSyncStatus("synced");
      }
    } catch (error) {
      if (progressOwnerRef.current === owner) {
        setSyncStatus(error instanceof SyncAuthError
          ? "auth-required"
          : classifySyncFailure(error) === "retry" ? "offline" : "error");
        readMobileSyncMetadata(owner).then((latest) => {
          if (progressOwnerRef.current === owner) setMetadata(latest);
        }).catch(() => undefined);
      }
    } finally {
      syncing.current = false;
      if (rerun.current) {
        rerun.current = false;
        setTimeout(() => void syncNowRef.current(), 0);
      }
    }
  }, [commitProgress, configured, hydrated, metadataReady, refreshSession]);

  useEffect(() => { syncNowRef.current = syncNow; }, [syncNow]);

  useEffect(() => {
    if (!session || !metadataReady || !hydrated) {
      setSyncStatus("local-only");
      return;
    }
    const timer = setTimeout(() => void syncNow(), 350);
    return () => clearTimeout(timer);
  }, [metadata.pendingEvents.length, metadataReady, hydrated, session, syncNow]);

  useEffect(() => {
    const subscription = AppState.addEventListener("change", (state) => {
      if (state === "active") void syncNow();
    });
    return () => subscription.remove();
  }, [syncNow]);

  const startActivity = useCallback((activityId: string) => {
    if (progressRef.current.activeLesson?.activityId === activityId) return progressRef.current.activeLesson;
    const lessonSession = createLessonSession(activityId);
    commitProgress((current) => ({ ...current, activeLesson: lessonSession }));
    void queueEvent("active_session.updated", {
      activity_id: activityId,
      step_index: 0,
      started_at: lessonSession.startedAt,
      answers: {}
    });
    return lessonSession;
  }, [commitProgress, queueEvent]);

  const setStepIndex = useCallback((stepIndex: number) => {
    const active = progressRef.current.activeLesson;
    commitProgress((current) => current.activeLesson
      ? { ...current, activeLesson: { ...current.activeLesson, stepIndex } }
      : current);
    if (active) {
      void queueEvent("active_session.updated", {
        activity_id: active.activityId,
        step_index: stepIndex,
        started_at: active.startedAt,
        answers: active.answers
      });
    }
  }, [commitProgress, queueEvent]);

  const answerQuestion = useCallback((questionId: string, correct: boolean) => {
    const active = progressRef.current.activeLesson;
    const outcome = applyAnswer(progressRef.current, questionId, correct);
    // Toque repetido na mesma questão: nada muda e nenhum evento é enviado.
    if (!active || !outcome.recorded) return;
    commitProgress(() => outcome.progress);
    void queueEvent("answer.recorded", {
      lesson_id: active.activityId,
      question_id: questionId,
      is_correct: correct,
      answered_at: new Date().toISOString()
    });
  }, [commitProgress, queueEvent]);

  const completeActivity = useCallback((
    activityId: string,
    total: number,
    correct: number,
    checkpoint: boolean,
    passAccuracy?: number
  ) => {
    const current = progressRef.current;
    // Segundo toque em "Ver resultado": a atividade já foi concluída, não
    // soma XP nem envia outro evento.
    if (current.activeLesson?.activityId !== activityId) {
      const accuracy = correct / Math.max(1, total);
      return {
        progress: current,
        xpEarned: 0,
        accuracy,
        passed: !checkpoint || accuracy >= (passAccuracy ?? 0.8)
      };
    }
    const result = finishActivity(current, activityId, total, correct, checkpoint, passAccuracy);
    commitProgress(() => result.progress);
    void queueEvent(checkpoint ? "checkpoint.completed" : "lesson.completed", {
      activity_id: activityId,
      total,
      correct,
      ...(checkpoint && typeof passAccuracy === "number" ? { pass_accuracy: passAccuracy } : {})
    });
    return result;
  }, [commitProgress, queueEvent]);

  const importLocalProgress = useCallback(async () => {
    const local = projection(progressRef.current);
    if (!hasMeaningfulLocalProgress(local)) {
      setMigrationRequired(false);
      return;
    }
    await queueEvent("legacy.imported", {
      fingerprint: progressFingerprint(local),
      legacy_xp: Math.max(0, local.xp - remoteXpRef.current),
      completed_lesson_ids: local.completedLessonIds,
      completed_checkpoint_ids: local.completedCheckpointIds,
      achievement_ids: local.earnedAchievementIds
    });
    const importOwner = progressOwnerRef.current;
    if (importOwner) {
      await updateMobileSyncMetadata(importOwner, (latest) => ({
        ...latest,
        legacyImportedAt: new Date().toISOString()
      }));
    }
    setMigrationRequired(false);
  }, [queueEvent]);

  const value = useMemo(() => ({
    progress,
    hydrated,
    syncStatus,
    migrationRequired,
    startActivity,
    setStepIndex,
    answerQuestion,
    completeActivity,
    syncNow,
    importLocalProgress
  }), [
    progress, hydrated, syncStatus, migrationRequired, startActivity, setStepIndex,
    answerQuestion, completeActivity, syncNow, importLocalProgress
  ]);

  return <MobileProgressContext.Provider value={value}>{children}</MobileProgressContext.Provider>;
}

export function useMobileProgress() {
  const context = useContext(MobileProgressContext);
  if (!context) throw new Error("useMobileProgress deve ser usado dentro de MobileProgressProvider");
  return context;
}
