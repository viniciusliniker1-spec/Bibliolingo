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
import { finishActivity, createLessonSession, recordProgressAnswer } from "../domain/progress";
import { mergeReviewItems, registerReviewResult } from "../../src/domain/review";
import { flushProgressSave, loadProgress, scheduleProgressSave } from "../services/progressStorage";
import { probeInfo, probeMark, probeTime } from "../services/startupProbe";
import type { MobileAuthSession } from "../services/auth";
import { useMobileAuth } from "./MobileAuthProvider";
import { useMobileLumi } from "./MobileLumiProvider";
import {
  createSyncEvent,
  enqueueSyncEvent,
  hasMeaningfulLocalProgress,
  mergeProgressProjection,
  progressFingerprint
} from "../../src/sync/engine";
import type { CommonProgressProjection, SyncConnectionState, SyncEvent } from "../../src/sync/types";
import { fetchMobileRemoteProgress, submitMobileSyncEvent } from "../services/syncRemote";
import {
  getMobileDeviceId,
  loadMobileSyncMetadata,
  saveMobileSyncMetadata,
  type MobileSyncMetadata
} from "../services/syncStorage";
import type { ActiveLessonSession, CompletionResult, MobileProgress } from "../types/progress";
import type { BibleAnnotation, BibleLocation, BibleStudyNote, UserProfile, UserSettings } from "../../src/types/progress";
import { mergeBibleStudyNotes, tombstoneBibleStudyNote } from "../../src/domain/bibleStudyNotes";
import {
  fetchMobileAccountState,
  flushPendingMobileAccountState,
  queueMobileAccountState
} from "../services/accountStateRemote";
import { classifySyncFailure, compactPendingEvents, needsLegacyImport, syncFailureMessage } from "../services/syncCore";
import { classifySyncFailure as classifyServerFailure } from "../../src/sync/errors";
import { moveToDeadLetter, SyncAuthError } from "../../src/sync/queue";

import { equipSkin, grantBookSkins, grantShield, grantSticker, importAccountSkins, mergeWallets, purchaseSkin, type PurchaseResult } from "../domain/lumiWallet";
import type { ChestReward } from "../domain/chestRewards";
import { applyFreeze, type FreezeResult } from "../domain/streakFreeze";
import { archivePlan, setStepDone, startPlan } from "../domain/readingPlans";
import { awardDevotional } from "../domain/devotional";
import { withAlbumAchievement } from "../domain/albumAchievement";
import type { StudyPlanDefinition } from "../../src/domain/studyPlans";

interface MobileProgressContextValue {
  progress: MobileProgress;
  hydrated: boolean;
  syncStatus: SyncConnectionState;
  syncError?: string;
  lastSyncedAt?: string;
  migrationRequired: boolean;
  startActivity: (activityId: string, journeyMode?: "canonical" | "individual", journeyBookId?: string) => ActiveLessonSession;
  setStepIndex: (stepIndex: number) => void;
  answerQuestion: (
    questionId: string,
    correct: boolean,
    details?: { conceptId?: string; lessonId?: string; mode?: "lesson" | "checkpoint" | "review" | "formation" | "deepen" | "greek" | "hebrew"; difficulty?: "easy" | "medium" | "hard" }
  ) => void;
  completeActivity: (
    activityId: string,
    total: number,
    correct: number,
    checkpoint: boolean,
    passAccuracy?: number
  ) => CompletionResult;
  syncNow: () => Promise<boolean>;
  /** Quantos eventos esperam para ser enviados à conta (diagnóstico). */
  pendingSyncEvents: number;
  importLocalProgress: () => Promise<void>;
  markGreekLexeme: (lexemeId: string) => void;
  setBibleLocation: (location: BibleLocation) => void;
  saveBibleAnnotation: (annotation: BibleAnnotation) => void;
  saveBibleStudyNote: (note: BibleStudyNote) => void;
  removeBibleStudyNote: (noteId: string) => void;
  updatePreferences: (profile: Partial<UserProfile>, settings?: Partial<UserSettings>) => void;
  replaceProgress: (progress: MobileProgress) => void;
  /** Compra uma skin com as moedas calculadas no aparelho (sem servidor). */
  purchaseLumiSkin: (itemId: string) => PurchaseResult;
  /** Libera, sem custo, as skins da Bíblia dos livros concluídos. Devolve quantas eram novas. */
  unlockBibleSkins: (skinIds: string[]) => number;
  /** Gasta moedas Lumi para salvar 1–2 dias perdidos e manter a ofensiva. */
  freezeStreak: () => FreezeResult;
  /** Guarda na carteira os prêmios do baú que não são moedas (escudo e figurinha). */
  grantChestReward: (reward: ChestReward) => void;
  /** Planos de leitura guiados. */
  startReadingPlan: (plan: StudyPlanDefinition) => void;
  setReadingStepDone: (enrollmentId: string, stepId: string, completed: boolean) => void;
  /** Concede XP e conta o dia na ofensiva ao concluir o devocional (o chamador garante que é só uma vez por dia). */
  awardDevotionalXp: () => void;
  archiveReadingPlan: (enrollmentId: string) => void;
  equipLumiSkin: (itemId: string) => boolean;
  /** Devolve corações pelo relógio de 5 minutos (nunca passa do máximo). */
  regenerateHearts: (count: number) => void;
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
  incorrectQuestionIds: [],
  reviewItems: [],
  learnedGreekLexemeIds: [],
  hearts: 5,
  profile: { onboarded: true, goal: "daily-habit", dailyGoal: 100, knowledgeLevel: "intermediate" },
  settings: { heartsEnabled: true, maxHearts: 5, soundEnabled: true, hapticsEnabled: true, reduceMotionEnabled: false, dailyReminderEnabled: false, dailyReminderTime: "19:00" },
  attempts: [],
  earnedAchievementIds: [],
  activity: {},
  promptsGenerated: {},
  bibleAnnotations: {},
  bibleStudyNotes: [],
  greekSkills: {},
  ignoredRecommendationIds: [],
  recentRecommendationIds: [],
  personalGoals: [],
  planEnrollments: [],
  planCompletionEvents: [],
  planChangeEvents: [],
  missionAssignments: [],
  missionEvents: [],
  storageRevision: 0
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
    earnedAchievementIds: progress.earnedAchievementIds,
    incorrectQuestionIds: progress.incorrectQuestionIds
  };
}

function mergeBibleAnnotations(
  local: Record<string, BibleAnnotation>,
  remote: Record<string, BibleAnnotation>
) {
  const merged = { ...local };
  for (const [id, annotation] of Object.entries(remote)) {
    const current = merged[id];
    if (!current || current.updatedAt.localeCompare(annotation.updatedAt) <= 0) merged[id] = annotation;
  }
  return merged;
}

function mergeUnique<T>(values: T[]) {
  const seen = new Set<string>();
  return values.filter((value) => {
    const key = JSON.stringify(value);
    if (seen.has(key)) return false;
    seen.add(key);
    return true;
  });
}

function mergeProgressSnapshots(local: MobileProgress, remote: MobileProgress): MobileProgress {
  return {
    ...remote,
    ...local,
    xp: Math.max(local.xp, remote.xp),
    streak: Math.max(local.streak, remote.streak),
    bestStreak: Math.max(local.bestStreak, remote.bestStreak),
    lastStudyDate: [local.lastStudyDate, remote.lastStudyDate].filter(Boolean).sort().at(-1),
    completedLessonIds: [...new Set([...remote.completedLessonIds, ...local.completedLessonIds])],
    completedCheckpointIds: [...new Set([...remote.completedCheckpointIds, ...local.completedCheckpointIds])],
    perfectLessonIds: [...new Set([...remote.perfectLessonIds, ...local.perfectLessonIds])],
    incorrectQuestionIds: [...new Set([...remote.incorrectQuestionIds, ...local.incorrectQuestionIds])],
    earnedAchievementIds: [...new Set([...remote.earnedAchievementIds, ...local.earnedAchievementIds])],
    learnedGreekLexemeIds: [...new Set([...remote.learnedGreekLexemeIds, ...local.learnedGreekLexemeIds])],
    ignoredRecommendationIds: [...new Set([...remote.ignoredRecommendationIds, ...local.ignoredRecommendationIds])],
    recentRecommendationIds: [...new Set([...remote.recentRecommendationIds, ...local.recentRecommendationIds])],
    reviewItems: mergeReviewItems(local.reviewItems, remote.reviewItems),
    attempts: mergeUnique([...remote.attempts, ...local.attempts]),
    personalGoals: mergeUnique([...remote.personalGoals, ...local.personalGoals]),
    planEnrollments: mergeUnique([...remote.planEnrollments, ...local.planEnrollments]),
    planCompletionEvents: mergeUnique([...remote.planCompletionEvents, ...local.planCompletionEvents]),
    planChangeEvents: mergeUnique([...remote.planChangeEvents, ...local.planChangeEvents]),
    missionAssignments: mergeUnique([...remote.missionAssignments, ...local.missionAssignments]),
    missionEvents: mergeUnique([...remote.missionEvents, ...local.missionEvents]),
    activity: { ...remote.activity, ...local.activity },
    promptsGenerated: { ...remote.promptsGenerated, ...local.promptsGenerated },
    bibleAnnotations: mergeBibleAnnotations(remote.bibleAnnotations, local.bibleAnnotations),
    bibleStudyNotes: mergeBibleStudyNotes(local.bibleStudyNotes, remote.bibleStudyNotes),
    greekSkills: { ...remote.greekSkills, ...local.greekSkills },
    activeLesson: local.activeLesson ?? remote.activeLesson,
    lumiWallet: mergeWallets(local.lumiWallet, remote.lumiWallet),
    storageRevision: Math.max(local.storageRevision, remote.storageRevision) + 1
  };
}

function localDate() {
  const date = new Date();
  return [date.getFullYear(), String(date.getMonth() + 1).padStart(2, "0"), String(date.getDate()).padStart(2, "0")].join("-");
}

export function MobileProgressProvider({ children }: PropsWithChildren) {
  const { session, configured, loading: authLoading, refreshSession } = useMobileAuth();
  const accountOwner = session?.user.id;
  // A conta ainda informa as skins compradas antes da carteira local.
  const lumiAccount = useMobileLumi();
  const [progress, setProgress] = useState<MobileProgress>(EMPTY_PROGRESS);
  const [hydrated, setHydrated] = useState(false);
  const [metadata, setMetadata] = useState<MobileSyncMetadata>({ pendingEvents: [], lastServerSequence: 0 });
  const [metadataReady, setMetadataReady] = useState(false);
  const [syncStatus, setSyncStatus] = useState<SyncConnectionState>("local-only");
  const [syncError, setSyncError] = useState<string>();
  const [migrationRequired, setMigrationRequired] = useState(false);
  const [accountStateReady, setAccountStateReady] = useState(false);
  const [storageOwner, setStorageOwner] = useState<string>();
  const storageOwnerRef = useRef<string | undefined>(undefined);
  const progressRef = useRef(progress);
  const metadataRef = useRef(metadata);
  const syncing = useRef<Promise<boolean> | undefined>(undefined);
  const remoteXpRef = useRef(0);
  const queueChainRef = useRef<Promise<void>>(Promise.resolve());

  useEffect(() => { progressRef.current = progress; }, [progress]);
  useEffect(() => { metadataRef.current = metadata; }, [metadata]);

  useEffect(() => {
    if (authLoading) return;
    let active = true;
    const nextOwner = accountOwner;
    const previousOwner = storageOwnerRef.current;
    setHydrated(false);
    setMetadataReady(false);
    setAccountStateReady(false);
    void flushProgressSave(previousOwner);
    const startedAt = globalThis.performance?.now?.() ?? Date.now();
    Promise.all([loadProgress(nextOwner), loadMobileSyncMetadata(nextOwner)]).then(([stored, loadedMetadata]) => {
      if (!active) return;
      // Fila de envio que cresceu demais (sincronização que não andava) volta ao tamanho normal logo na abertura.
      probeMark("progresso lido");
      probeInfo("tentativas", stored.attempts.length);
      probeInfo("revisões", stored.reviewItems.length);
      probeInfo("eventos na fila", loadedMetadata.pendingEvents.length);
      const compacted = probeTime("enxugar fila", () => compactPendingEvents(loadedMetadata.pendingEvents));
      const storedMetadata = compacted.length === loadedMetadata.pendingEvents.length ? loadedMetadata : { ...loadedMetadata, pendingEvents: compacted };
      if (storedMetadata !== loadedMetadata) void saveMobileSyncMetadata(storedMetadata, nextOwner).catch(() => undefined);
      storageOwnerRef.current = nextOwner;
      progressRef.current = stored;
      metadataRef.current = storedMetadata;
      setStorageOwner(nextOwner);
      setProgress(stored);
      setMetadata(storedMetadata);
      setMetadataReady(true);
      setHydrated(true);
      console.info("[BibliolingoPerf] progress_total_hydration_ms=" + Math.round((globalThis.performance?.now?.() ?? Date.now()) - startedAt));
    });
    return () => { active = false; };
  }, [accountOwner, authLoading]);

  useEffect(() => {
    if (!hydrated || storageOwner !== accountOwner) return;
    scheduleProgressSave(progress, storageOwner);
  }, [accountOwner, hydrated, progress, storageOwner]);

  useEffect(() => {
    if (!hydrated || !session) {
      setAccountStateReady(false);
      return;
    }
    let active = true;
    setAccountStateReady(false);
    probeMark("conta: pedindo ao servidor");
    void fetchMobileAccountState(session).then((remote) => {
      probeMark("conta: resposta do servidor");
      if (!active) return;
      if (remote) {
        probeInfo("tentativas no servidor", remote.progressSnapshot?.attempts?.length ?? 0);
        setProgress((current) => {
          const restored = remote.progressSnapshot
            ? probeTime("conta: juntar progresso", () => mergeProgressSnapshots(current, remote.progressSnapshot!))
            : current;
          return {
            ...restored,
            profile: { ...restored.profile, ...remote.profile },
            settings: { ...restored.settings, ...remote.settings },
            bibleAnnotations: mergeBibleAnnotations(restored.bibleAnnotations, remote.bibleAnnotations),
            bibleLocation: remote.bibleLocation ?? restored.bibleLocation,
            learnedGreekLexemeIds: [...new Set([
              ...restored.learnedGreekLexemeIds,
              ...remote.learnedGreekLexemeIds
            ])],
            storageRevision: restored.storageRevision + 1
          };
        });
      }
    }).catch((error) => {
      // Uma falha de rede não substitui dados locais por um estado vazio e
      // também não bloqueia o outbox: o estado local continuará sendo salvo.
      console.warn("[BibliolingoSync] account_state_hydration_failed", error);
    }).finally(() => {
      if (active) setAccountStateReady(true);
    });
    return () => { active = false; };
  }, [hydrated, session]);

  useEffect(() => {
    if (!session || !accountStateReady) return;
    let active = true;
    let timer: ReturnType<typeof setTimeout> | undefined;
    const snapshot = {
      profile: progress.profile,
      settings: progress.settings,
      bibleAnnotations: progress.bibleAnnotations,
      bibleLocation: progress.bibleLocation,
      learnedGreekLexemeIds: progress.learnedGreekLexemeIds,
      progressSnapshot: progress,
      progressUpdatedAt: new Date().toISOString()
    };
    void queueMobileAccountState(session.user.id, snapshot).then(() => {
      if (!active) return;
      timer = setTimeout(() => {
        void flushPendingMobileAccountState(session).catch((error) => {
          console.warn("[BibliolingoSync] account_state_flush_failed", error);
        });
      }, 1_200);
    });
    return () => {
      active = false;
      if (timer) clearTimeout(timer);
    };
  }, [accountStateReady, progress, session]);

  useEffect(() => {
    if (!session || !accountStateReady) return;
    const retry = setInterval(() => {
      void flushPendingMobileAccountState(session).catch(() => undefined);
    }, 30_000);
    return () => clearInterval(retry);
  }, [accountStateReady, session]);

  useEffect(() => () => {
    void flushProgressSave(storageOwnerRef.current);
  }, []);

  const queueEvent = useCallback((
    eventType: SyncEvent["eventType"],
    payload: Record<string, unknown>
  ) => {
    const operation = queueChainRef.current.then(async () => {
      const deviceId = await getMobileDeviceId();
      const event = createSyncEvent({
        deviceId,
        platform: "android",
        eventType,
        payload,
        localDate: localDate(),
        timezone: Intl.DateTimeFormat().resolvedOptions().timeZone
      });
      const owner = storageOwnerRef.current;
      const latest = await loadMobileSyncMetadata(owner);
      const next = { ...latest, pendingEvents: compactPendingEvents(enqueueSyncEvent(latest.pendingEvents, event)) };
      metadataRef.current = next;
      setMetadata(next);
      await saveMobileSyncMetadata(next, owner);
    });
    queueChainRef.current = operation.catch(() => undefined);
    return operation;
  }, []);

  const syncNow = useCallback((): Promise<boolean> => {
    if (!session || !configured || !metadataReady || storageOwnerRef.current !== session.user.id) return Promise.resolve(false);
    if (syncing.current) return syncing.current;
    const task = (async () => {
    setSyncError(undefined);
    setSyncStatus("syncing");
    try {
      await queueChainRef.current;
      const owner = session.user.id;
      let activeSession: MobileAuthSession = session;
      // Login expirado no meio do envio: renova uma vez e repete; se a renovação for recusada, pede para entrar de novo.
      const withFreshLogin = async <T,>(operation: (current: MobileAuthSession) => Promise<T>): Promise<T> => {
        try {
          return await operation(activeSession);
        } catch (error) {
          if (classifyServerFailure(error) !== "auth") throw error;
          const renewed = await refreshSession();
          if (!renewed || renewed.user.id !== owner) throw new SyncAuthError();
          activeSession = renewed;
          return operation(renewed);
        }
      };
      await withFreshLogin(flushPendingMobileAccountState);
      probeMark("sincronização começou");
      let nextMetadata = await loadMobileSyncMetadata(owner);
      for (const event of nextMetadata.pendingEvents) {
        probeTime("eventos enviados", () => undefined);
        let result: { server_sequence?: number | null } | undefined;
        let refusal: string | undefined;
        try {
          result = await withFreshLogin((current) => submitMobileSyncEvent(current, event));
        } catch (error) {
          // Recusado de vez (dado inválido): guarda à parte. Antes, um evento assim travava todos os seguintes.
          if (classifyServerFailure(error) !== "rejected") throw error;
          refusal = error instanceof Error ? error.message : "Evento recusado pelo servidor.";
        }
        // Serialize acknowledgement with enqueues and read the latest snapshot:
        // never replace events created while the network request was in flight.
        const acknowledgement = queueChainRef.current.then(async () => {
          const latest = await loadMobileSyncMetadata(owner);
          const acknowledged: MobileSyncMetadata = refusal !== undefined ? moveToDeadLetter(latest, event, refusal) : {
            ...latest,
            pendingEvents: latest.pendingEvents.filter((item) => item.eventId !== event.eventId),
            lastServerSequence: Math.max(latest.lastServerSequence, Number(result?.server_sequence ?? 0)),
            lastSyncedAt: new Date().toISOString()
          };
          await saveMobileSyncMetadata(acknowledged, owner);
          metadataRef.current = acknowledged;
          setMetadata(acknowledged);
          return acknowledged;
        });
        queueChainRef.current = acknowledgement.then(() => undefined, () => undefined);
        nextMetadata = await acknowledgement;
      }
      const remote = await withFreshLogin(fetchMobileRemoteProgress);
      if (storageOwnerRef.current !== owner) return false;
      probeMark("sincronização: progresso do servidor");
      const local = projection(progressRef.current);
      remoteXpRef.current = remote.totalXp;
      const result = mergeProgressProjection(local, remote);
      const reviewItems = mergeReviewItems(progressRef.current.reviewItems, remote.reviewItems ?? []);
      if (result.changed || Boolean(remote.activeSession) || reviewItems.length !== progressRef.current.reviewItems.length) {
        setProgress((current) => ({
          ...current,
          xp: result.merged.xp,
          streak: result.merged.streak,
          bestStreak: result.merged.bestStreak,
          lastStudyDate: result.merged.lastStudyDate,
          completedLessonIds: result.merged.completedLessonIds,
          completedCheckpointIds: result.merged.completedCheckpointIds,
          perfectLessonIds: result.merged.perfectLessonIds,
          incorrectQuestionIds: result.merged.incorrectQuestionIds,
          reviewItems,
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
            incorrect: Object.values(remote.activeSession.answers).filter((answer) => !answer).length
          } : current.activeLesson
        }));
      }
      setMigrationRequired(
        hasMeaningfulLocalProgress(local)
        && needsLegacyImport({ localXp: local.xp, remoteXp: remote.totalXp, localOnlyCount: result.localOnlyCount, importedOn: nextMetadata.legacyImportedOn, today: localDate() })
      );
      metadataRef.current = nextMetadata;
      setMetadata(nextMetadata);
      setSyncStatus("synced");
      probeMark("sincronização terminou");
      return true;
    } catch (error) {
      setSyncError(syncFailureMessage(error));
      setSyncStatus(error instanceof SyncAuthError ? "auth-required" : classifySyncFailure(error));
      console.warn("[BibliolingoSync] progress_sync_failed", error);
      return false;
    }
    })();
    const shared = task.finally(() => {
      if (syncing.current === shared) syncing.current = undefined;
    });
    syncing.current = shared;
    return shared;
  }, [configured, metadataReady, refreshSession, session]);

  useEffect(() => {
    if (!session || !metadataReady) {
      setSyncStatus("local-only");
      return;
    }
    const timer = setTimeout(() => void syncNow(), 600);
    return () => clearTimeout(timer);
  }, [metadata.pendingEvents.length, metadataReady, session, syncNow]);

  useEffect(() => {
    if (!session || syncStatus !== "offline") return;
    const retry = setInterval(() => void syncNow(), 30_000);
    return () => clearInterval(retry);
  }, [session, syncNow, syncStatus]);

  useEffect(() => {
    const subscription = AppState.addEventListener("change", (state) => {
      if (state === "active") {
        void syncNow();
      } else {
        void flushProgressSave(storageOwnerRef.current);
        if (session) void flushPendingMobileAccountState(session).catch(() => undefined);
      }
    });
    return () => subscription.remove();
  }, [session, syncNow]);

  const startActivity = useCallback((activityId: string, journeyMode?: "canonical" | "individual", journeyBookId?: string) => {
    if (progressRef.current.activeLesson?.activityId === activityId && progressRef.current.activeLesson.journeyMode === journeyMode && progressRef.current.activeLesson.journeyBookId === journeyBookId) return progressRef.current.activeLesson;
    const lessonSession = { ...createLessonSession(activityId), journeyMode, journeyBookId };
    setProgress((current) => ({ ...current, activeLesson: lessonSession }));
    void queueEvent("active_session.updated", {
      activity_id: activityId,
      step_index: 0,
      started_at: lessonSession.startedAt,
      answers: {},
      journey_mode: journeyMode,
      journey_book_id: journeyBookId
    });
    return lessonSession;
  }, [queueEvent]);

  const setStepIndex = useCallback((stepIndex: number) => {
    const active = progressRef.current.activeLesson;
    setProgress((current) => current.activeLesson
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
  }, [queueEvent]);

  const answerQuestion = useCallback((
    questionId: string,
    correct: boolean,
    details?: { conceptId?: string; lessonId?: string; mode?: "lesson" | "checkpoint" | "review" | "formation" | "deepen" | "greek" | "hebrew"; difficulty?: "easy" | "medium" | "hard" }
  ) => {
    const active = progressRef.current.activeLesson;
    const now = new Date();
    setProgress((current) => {
      const currentReview = current.reviewItems.find((item) =>
        item.questionId === questionId || (details?.conceptId && item.conceptId === details.conceptId)
      );
      const conceptId = details?.conceptId ?? currentReview?.conceptId;
      const nextReview = conceptId
        ? registerReviewResult(currentReview, {
            questionId,
            conceptId,
            correct,
            difficulty: details?.difficulty ?? "medium",
            mode: details?.mode ?? "lesson",
            now
          })
        : undefined;
      const answered = recordProgressAnswer(current, {
        questionId,
        correct,
        lessonId: details?.lessonId ?? active?.activityId ?? "review",
        conceptId,
        mode: details?.mode ?? "lesson",
        now
      });
      return {
        ...answered,
        reviewItems: conceptId
          ? [
              ...answered.reviewItems.filter((item) => item.conceptId !== conceptId),
              ...(nextReview ? [nextReview] : [])
            ]
          : answered.reviewItems
      };
    });
    if (active || details?.mode === "review") {
      void queueEvent("answer.recorded", {
        lesson_id: details?.lessonId ?? active?.activityId ?? "review",
        question_id: questionId,
        concept_id: details?.conceptId,
        mode: details?.mode ?? "lesson",
        is_correct: correct,
        answered_at: now.toISOString()
      });
    }
  }, [queueEvent]);

  const completeActivity = useCallback((
    activityId: string,
    total: number,
    correct: number,
    checkpoint: boolean,
    passAccuracy?: number
  ) => {
    const current = progressRef.current;
    const previousAchievementIds = new Set(current.earnedAchievementIds);
    const result = finishActivity(current, activityId, total, correct, checkpoint, passAccuracy);
    const newlyUnlocked = result.progress.earnedAchievementIds.filter((id) => !previousAchievementIds.has(id));
    setProgress(result.progress);
    void (async () => {
      await queueEvent(checkpoint ? "checkpoint.completed" : "lesson.completed", {
        activity_id: activityId,
        total,
        correct,
        ...(checkpoint && typeof passAccuracy === "number" ? { pass_accuracy: passAccuracy } : {})
      });
      for (const achievementId of newlyUnlocked) {
        await queueEvent("achievement.unlocked", { achievement_id: achievementId });
      }
      await syncNow();
    })();
    return result;
  }, [queueEvent, syncNow]);

  const markGreekLexeme = useCallback((lexemeId: string) => {
    setProgress((current) => current.learnedGreekLexemeIds.includes(lexemeId)
      ? current
      : { ...current, learnedGreekLexemeIds: [...current.learnedGreekLexemeIds, lexemeId], storageRevision: current.storageRevision + 1 });
  }, []);

  const setBibleLocation = useCallback((location: BibleLocation) => {
    setProgress((current) => ({ ...current, bibleLocation: location, storageRevision: current.storageRevision + 1 }));
  }, []);

  const saveBibleAnnotation = useCallback((annotation: BibleAnnotation) => {
    setProgress((current) => ({
      ...current,
      bibleAnnotations: { ...current.bibleAnnotations, [annotation.id]: annotation },
      storageRevision: current.storageRevision + 1
    }));
  }, []);

  const saveBibleStudyNote = useCallback((note: BibleStudyNote) => {
    setProgress((current) => ({
      ...current,
      bibleStudyNotes: [{ ...note, deletedAt: undefined }, ...current.bibleStudyNotes.filter((item) => item.id !== note.id)],
      storageRevision: current.storageRevision + 1
    }));
  }, []);

  const removeBibleStudyNote = useCallback((noteId: string) => {
    setProgress((current) => ({
      ...current,
      // Guarda um marcador de exclusão: sem ele, a próxima junção com o servidor traria a nota de volta.
      bibleStudyNotes: current.bibleStudyNotes.map((item) => item.id === noteId ? tombstoneBibleStudyNote(item) : item),
      storageRevision: current.storageRevision + 1
    }));
  }, []);

  const updatePreferences = useCallback((profile: Partial<UserProfile>, settings: Partial<UserSettings> = {}) => {
    setProgress((current) => ({ ...current, profile: { ...current.profile, ...profile }, settings: { ...current.settings, ...settings, heartsEnabled: true }, storageRevision: current.storageRevision + 1 }));
  }, []);

  const replaceProgress = useCallback((next: MobileProgress) => {
    setProgress(next);
  }, []);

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
    const marked = queueChainRef.current.then(async () => {
      const owner = storageOwnerRef.current;
      const next = { ...await loadMobileSyncMetadata(owner), legacyImportedOn: localDate() };
      await saveMobileSyncMetadata(next, owner);
      if (storageOwnerRef.current === owner) metadataRef.current = next;
    });
    queueChainRef.current = marked.catch(() => undefined);
    await queueChainRef.current;
    setMigrationRequired(false);
  }, [queueEvent]);

  useEffect(() => {
    if (!session || !migrationRequired) return;
    void importLocalProgress();
  }, [importLocalProgress, migrationRequired, session]);

  const purchaseLumiSkin = useCallback((itemId: string): PurchaseResult => {
    const result = purchaseSkin(progressRef.current, itemId);
    if (result.ok) setProgress((current) => ({ ...current, lumiWallet: result.wallet, storageRevision: current.storageRevision + 1 }));
    return result;
  }, []);

  const unlockBibleSkins = useCallback((skinIds: string[]) => {
    const wallet = grantBookSkins(progressRef.current.lumiWallet, skinIds);
    const added = wallet.purchases.length - (progressRef.current.lumiWallet?.purchases.length ?? 0);
    if (added <= 0) return 0;
    setProgress((current) => {
      const next = grantBookSkins(current.lumiWallet, skinIds);
      return next === current.lumiWallet ? current : { ...current, lumiWallet: next, storageRevision: current.storageRevision + 1 };
    });
    return added;
  }, []);

  const freezeStreak = useCallback((): FreezeResult => {
    const result = applyFreeze(progressRef.current);
    if (result.ok) {
      setProgress((current) => ({ ...current, lumiWallet: result.wallet, lastStudyDate: result.lastStudyDate, storageRevision: current.storageRevision + 1 }));
    }
    return result;
  }, []);

  const startReadingPlan = useCallback((plan: StudyPlanDefinition) => setProgress((current) => startPlan(current, plan)), []);
  const setReadingStepDone = useCallback((enrollmentId: string, stepId: string, completed: boolean) => setProgress((current) => setStepDone(current, enrollmentId, stepId, completed)), []);
  const awardDevotionalXp = useCallback(() => setProgress((current) => awardDevotional(current)), []);
  const archiveReadingPlan = useCallback((enrollmentId: string) => setProgress((current) => archivePlan(current, enrollmentId)), []);

  const grantChestReward = useCallback((reward: ChestReward) => {
    if (reward.kind === "coins") return;
    setProgress((current) => withAlbumAchievement({
      ...current,
      lumiWallet: reward.kind === "shield" ? grantShield(current.lumiWallet) : grantSticker(current.lumiWallet, reward.id),
      storageRevision: current.storageRevision + 1
    }));
  }, []);

  // Álbum completo por qualquer caminho (inclusive cartas vindas da conta) registra a conquista.
  const albumStickers = progress.lumiWallet?.stickers;
  useEffect(() => {
    if (!hydrated) return;
    setProgress((current) => {
      const next = withAlbumAchievement(current);
      return next === current ? current : { ...next, storageRevision: current.storageRevision + 1 };
    });
  }, [hydrated, albumStickers]);

  const equipLumiSkin = useCallback((itemId: string) => {
    const wallet = equipSkin(progressRef.current.lumiWallet, itemId);
    if (!wallet) return false;
    setProgress((current) => ({ ...current, lumiWallet: wallet, storageRevision: current.storageRevision + 1 }));
    return true;
  }, []);

  const regenerateHearts = useCallback((count: number) => {
    if (count <= 0) return;
    setProgress((current) => {
      const hearts = Math.min(current.settings.maxHearts, current.hearts + count);
      return hearts === current.hearts ? current : { ...current, hearts, storageRevision: current.storageRevision + 1 };
    });
  }, []);

  // Skins compradas no servidor antes da carteira local continuam sendo da pessoa.
  const accountSkinIds = lumiAccount.state.inventory.map((entry) => entry.itemId).sort().join("|");
  const accountEquipped = lumiAccount.state.equipment.find((entry) => entry.category === "skin")?.itemId;
  useEffect(() => {
    if (!hydrated || !accountSkinIds) return;
    setProgress((current) => {
      const wallet = importAccountSkins(current.lumiWallet, accountSkinIds.split("|"), accountEquipped);
      return wallet === current.lumiWallet ? current : { ...current, lumiWallet: wallet, storageRevision: current.storageRevision + 1 };
    });
  }, [hydrated, accountSkinIds, accountEquipped]);

  const value = useMemo(() => ({
    progress,
    hydrated,
    syncStatus,
    syncError,
    lastSyncedAt: metadata.lastSyncedAt,
    migrationRequired,
    startActivity,
    setStepIndex,
    answerQuestion,
    completeActivity,
    syncNow,
    importLocalProgress,
    markGreekLexeme,
    setBibleLocation,
    saveBibleAnnotation,
    saveBibleStudyNote,
    removeBibleStudyNote,
    updatePreferences,
    replaceProgress,
    purchaseLumiSkin,
    unlockBibleSkins,
    freezeStreak,
    pendingSyncEvents: metadata.pendingEvents.length,
    grantChestReward,
    startReadingPlan,
    setReadingStepDone,
    awardDevotionalXp,
    archiveReadingPlan,
    equipLumiSkin,
    regenerateHearts
  }), [
    progress, hydrated, syncStatus, syncError, metadata.lastSyncedAt, migrationRequired, startActivity, setStepIndex,
    answerQuestion, completeActivity, syncNow, importLocalProgress, markGreekLexeme, setBibleLocation, saveBibleAnnotation, saveBibleStudyNote, removeBibleStudyNote, updatePreferences, replaceProgress, purchaseLumiSkin, unlockBibleSkins, freezeStreak, equipLumiSkin, regenerateHearts
  ]);

  return <MobileProgressContext.Provider value={value}>{children}</MobileProgressContext.Provider>;
}

export function useMobileProgress() {
  const context = useContext(MobileProgressContext);
  if (!context) throw new Error("useMobileProgress deve ser usado dentro de MobileProgressProvider");
  return context;
}
