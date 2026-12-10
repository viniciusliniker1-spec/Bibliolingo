import { useCallback, useEffect, useRef, useState } from "react";
import { useAuth } from "../auth/AuthContext";
import type { AuthSession } from "../auth/supabaseAuth";
import { capAttempts } from "../domain/attempts";
import { getWebAuthConfiguration } from "../auth/supabaseAuth";
import { toLocalDateKey } from "../domain/streak";
import { buildReviewItemsFromHistory, mergeReviewItems } from "../domain/review";
import { conceptForQuestion } from "../domain/reviewCatalog";
import type { AppState } from "../types/progress";
import type { PersonalGoal, PlanChangeEvent, PlanCompletionEvent, PlanEnrollment } from "../domain/studyPlans";
import type { MissionAssignment, MissionEvent } from "../domain/missions";
import {
  createSyncEvent,
  enqueueSyncEvent,
  hasMeaningfulLocalProgress,
  mergeProgressProjection,
  progressFingerprint
} from "./engine";
import { classifySyncFailure } from "./errors";
import { userIdFromOwnerKey } from "./ownership";
import { drainSyncQueue, SyncAuthError } from "./queue";
import { fetchRemoteProgress, submitEvent } from "./remote";
import { getWebDeviceId, readSyncMetadata, updateSyncMetadata } from "./webStorage";
import type {
  CommonProgressProjection,
  RemoteProgressProjection,
  SyncConnectionState,
  SyncEvent,
  SyncMetadata
} from "./types";

export type SyncableAction = {
  type: string;
  lessonId?: string;
  stepIndex?: number;
  questionId?: string;
  correct?: boolean;
  conceptId?: string;
  difficulty?: "easy" | "medium" | "hard";
  mode?: string;
  checkpoint?: boolean;
  passAccuracy?: number;
  recommendationId?: string;
  goal?: PersonalGoal | import("../types/progress").StudyGoal;
  enrollment?: PlanEnrollment;
  mission?: MissionAssignment;
  event?: PlanCompletionEvent | PlanChangeEvent | MissionEvent;
};

function projection(state: AppState): CommonProgressProjection {
  return {
    xp: state.xp,
    streak: state.streak,
    bestStreak: state.bestStreak,
    lastStudyDate: state.lastStudyDate,
    completedLessonIds: state.completedLessonIds,
    completedCheckpointIds: state.completedCheckpointIds,
    perfectLessonIds: state.perfectLessonIds,
    earnedAchievementIds: state.earnedAchievementIds,
    incorrectQuestionIds: state.attempts.filter((attempt) => !attempt.correct).map((attempt) => attempt.questionId)
  };
}

const EMPTY_METADATA: SyncMetadata = {
  cursor: { lastServerSequence: 0 },
  pendingEvents: [],
  status: "local-only"
};

/**
 * @param ownerKey dono do estado carregado em `state` (conta ou convidado).
 *   Eventos são enfileirados no balde desse dono e só são enviados quando a
 *   sessão ativa é dessa mesma conta.
 */
export function useWebSync(
  state: AppState,
  ready: boolean,
  applyRemoteState: (state: AppState) => void,
  ownerKey: string
) {
  const { session, refreshSession } = useAuth();
  const config = getWebAuthConfiguration();
  const [metadata, setMetadata] = useState<SyncMetadata>(EMPTY_METADATA);
  const [metadataOwner, setMetadataOwner] = useState<string>();
  const [syncStatus, setSyncStatus] = useState<SyncConnectionState>("local-only");
  const [migrationRequired, setMigrationRequired] = useState(false);
  const stateRef = useRef(state);
  const ownerRef = useRef(ownerKey);
  const sessionRef = useRef<AuthSession | undefined>(session);
  const syncingRef = useRef(false);
  const rerunRef = useRef(false);
  const remoteXpRef = useRef(0);
  const knownAchievements = useRef<{ owner: string; ids: Set<string> } | undefined>(undefined);
  const queueChainRef = useRef<Promise<void>>(Promise.resolve());
  const metadataReady = metadataOwner === ownerKey;

  useEffect(() => { stateRef.current = state; }, [state]);
  useEffect(() => { sessionRef.current = session; }, [session]);

  useEffect(() => {
    ownerRef.current = ownerKey;
    let active = true;
    setMigrationRequired(false);
    remoteXpRef.current = 0;
    readSyncMetadata(ownerKey).then((stored) => {
      if (!active) return;
      setMetadata(stored);
      setMetadataOwner(ownerKey);
    }).catch(() => setSyncStatus("error"));
    return () => { active = false; };
  }, [ownerKey]);

  const queueEvent = useCallback((
    eventType: SyncEvent["eventType"],
    payload: Record<string, unknown>
  ) => {
    const owner = ownerRef.current;
    const operation = queueChainRef.current.then(async () => {
      const now = new Date();
      const event = createSyncEvent({
        deviceId: await getWebDeviceId(),
        platform: "web",
        eventType,
        payload,
        localDate: toLocalDateKey(now),
        timezone: Intl.DateTimeFormat().resolvedOptions().timeZone,
        ownerId: userIdFromOwnerKey(owner)
      });
      const next = await updateSyncMetadata(owner, (latest) => ({
        ...latest,
        pendingEvents: enqueueSyncEvent(latest.pendingEvents, event),
        status: userIdFromOwnerKey(owner) ? "syncing" : "local-only"
      }));
      if (ownerRef.current === owner) setMetadata(next);
    });
    queueChainRef.current = operation.catch(() => undefined);
    return operation;
  }, []);

  const recordAction = useCallback((action: SyncableAction) => {
    const current = stateRef.current;
    if (action.type === "UPSERT_MISSION_ASSIGNMENT" && action.mission) {
      void queueEvent("mission.event", { kind: "assignment", value: action.mission });
      return;
    }
    if (action.type === "RECORD_MISSION_EVENT" && action.event) {
      void queueEvent("mission.event", { kind: "lifecycle", value: action.event });
      return;
    }
    if (action.type === "UPSERT_PERSONAL_GOAL" && typeof action.goal === "object" && action.goal) {
      void queueEvent("study_plan.event", { kind: "goal", value: action.goal });
      return;
    }
    if (action.type === "UPSERT_PLAN_ENROLLMENT" && action.enrollment) {
      void queueEvent("study_plan.event", { kind: "enrollment", value: action.enrollment });
      return;
    }
    if (action.type === "RECORD_PLAN_COMPLETION" && action.event) {
      void queueEvent("study_plan.event", { kind: "completion", value: action.event });
      return;
    }
    if (action.type === "RECORD_PLAN_CHANGE" && action.event) {
      void queueEvent("study_plan.event", { kind: "change", value: action.event });
      return;
    }
    if ((action.type === "DISMISS_RECOMMENDATION" || action.type === "RECORD_RECOMMENDATION") && action.recommendationId) {
      void queueEvent("adaptive.preferences_updated", {
        operation: action.type === "DISMISS_RECOMMENDATION" ? "dismiss" : "record",
        recommendation_id: action.recommendationId
      });
      return;
    }
    if (action.type === "START_SESSION" && action.lessonId) {
      void queueEvent("active_session.updated", {
        activity_id: action.lessonId,
        step_index: 0,
        started_at: new Date().toISOString(),
        answers: {}
      });
      return;
    }
    if (action.type === "SET_STEP" && current.activeSession && typeof action.stepIndex === "number") {
      void queueEvent("active_session.updated", {
        activity_id: current.activeSession.lessonId,
        step_index: action.stepIndex,
        started_at: current.activeSession.startedAt,
        answers: current.activeSession.answers
      });
      return;
    }
    if (action.type === "ANSWER" && action.lessonId && action.questionId) {
      void queueEvent("answer.recorded", {
        lesson_id: action.lessonId,
        question_id: action.questionId,
        concept_id: action.conceptId,
        difficulty: action.difficulty,
        is_correct: Boolean(action.correct),
        mode: action.mode,
        answered_at: new Date().toISOString()
      });
      return;
    }
    if (action.type === "FINISH" && action.lessonId && current.activeSession) {
      const answers = Object.values(current.activeSession.answers);
      if (answers.length > 0) {
        void queueEvent(action.checkpoint ? "checkpoint.completed" : "lesson.completed", {
          activity_id: action.lessonId,
          total: answers.length,
          correct: answers.filter(Boolean).length,
          ...(action.checkpoint && typeof action.passAccuracy === "number"
            ? { pass_accuracy: action.passAccuracy }
            : {})
        });
      }
    }
  }, [queueEvent]);

  useEffect(() => {
    if (!ready) return;
    // Ao trocar de dono, as conquistas do estado recém-carregado são a base,
    // não conquistas novas.
    if (!knownAchievements.current || knownAchievements.current.owner !== ownerKey) {
      knownAchievements.current = { owner: ownerKey, ids: new Set(state.earnedAchievementIds) };
      return;
    }
    const known = knownAchievements.current.ids;
    state.earnedAchievementIds
      .filter((id) => !known.has(id))
      .forEach((achievementId) => {
        known.add(achievementId);
        void queueEvent("achievement.unlocked", { achievement_id: achievementId });
      });
  }, [ownerKey, queueEvent, ready, state.earnedAchievementIds]);

  const syncNow = useCallback(async (): Promise<void> => {
    const startSession = sessionRef.current ?? session;
    if (!startSession || !config || !metadataReady || !ready) return;
    const userId = startSession.user.id;
    const owner = ownerRef.current;
    if (userIdFromOwnerKey(owner) !== userId) return;
    if (syncingRef.current) {
      rerunRef.current = true;
      return;
    }
    if (!navigator.onLine) {
      setSyncStatus("offline");
      return;
    }
    syncingRef.current = true;
    rerunRef.current = false;
    setSyncStatus("syncing");
    let activeSession = startSession;
    let refreshedOnce = false;
    const refreshAuth = async () => {
      const next = await refreshSession({ force: true });
      if (!next || next.user.id !== userId) return false;
      activeSession = next;
      return true;
    };
    try {
      await drainSyncQueue({
        ownerId: userId,
        read: () => readSyncMetadata(owner),
        update: (mutator) => updateSyncMetadata(owner, mutator),
        send: (event) => submitEvent(config, activeSession, event),
        onSent: (latest, _event, confirmation): SyncMetadata => ({
          ...latest,
          cursor: {
            lastServerSequence: Math.max(
              latest.cursor.lastServerSequence,
              Number(confirmation.server_sequence ?? 0)
            ),
            lastSyncedAt: new Date().toISOString()
          },
          status: "syncing"
        }),
        refreshAuth: async () => {
          refreshedOnce = true;
          return refreshAuth();
        }
      });

      let remote: RemoteProgressProjection;
      try {
        remote = await fetchRemoteProgress(config, activeSession);
      } catch (error) {
        if (classifySyncFailure(error) !== "auth" || refreshedOnce || !await refreshAuth()) {
          throw classifySyncFailure(error) === "auth" ? new SyncAuthError() : error;
        }
        remote = await fetchRemoteProgress(config, activeSession);
      }
      // A conta mudou durante a sincronização: o resultado é de outra pessoa.
      if (ownerRef.current !== owner) return;
      remoteXpRef.current = remote.totalXp;
      const current = stateRef.current;
      const local = projection(current);
      const merged = mergeProgressProjection(local, remote);
      const remoteReviews = remote.reviewItems?.length
        ? remote.reviewItems
        : buildReviewItemsFromHistory(
        remote.answerHistory ?? [],
        conceptForQuestion
      );
      const reviewItems = mergeReviewItems(current.reviewItems, remoteReviews);
      const reviewsChanged = reviewItems.some((item, index) =>
        item.questionId !== current.reviewItems[index]?.questionId
        || item.lastReviewedAt !== current.reviewItems[index]?.lastReviewedAt
      ) || reviewItems.length !== current.reviewItems.length;
      const attemptsById = new Map(current.attempts.map((attempt) => [attempt.id, attempt]));
      for (const attempt of remote.adaptiveAttempts ?? []) attemptsById.set(attempt.id, attempt);
      const attempts = capAttempts(
        [...attemptsById.values()].sort((a, b) => a.answeredAt.localeCompare(b.answeredAt))
      );
      const ignoredRecommendationIds = [...new Set([
        ...current.ignoredRecommendationIds,
        ...(remote.ignoredRecommendationIds ?? [])
      ])].slice(-100);
      const recentRecommendationIds = [...new Set([
        ...(remote.recentRecommendationIds ?? []),
        ...current.recentRecommendationIds
      ])].slice(-20);
      const adaptiveChanged = attempts.length !== current.attempts.length
        || attempts.some((attempt, index) => attempt.id !== current.attempts[index]?.id)
        || ignoredRecommendationIds.length !== current.ignoredRecommendationIds.length
        || recentRecommendationIds.join("|") !== current.recentRecommendationIds.join("|");
      const goalsById = new Map(current.personalGoals.map((item) => [item.id, item]));
      for (const goal of remote.personalGoals ?? []) {
        const existing = goalsById.get(goal.id);
        if (!existing || goal.updatedAt > existing.updatedAt) goalsById.set(goal.id, goal);
      }
      const enrollmentsById = new Map(current.planEnrollments.map((item) => [item.id, item]));
      for (const enrollment of remote.planEnrollments ?? []) {
        const existing = enrollmentsById.get(enrollment.id);
        if (!existing || enrollment.updatedAt > existing.updatedAt) enrollmentsById.set(enrollment.id, enrollment);
      }
      const completionById = new Map(current.planCompletionEvents.map((item) => [item.id, item]));
      for (const event of remote.planCompletionEvents ?? []) completionById.set(event.id, event);
      const changeById = new Map(current.planChangeEvents.map((item) => [item.id, item]));
      for (const event of remote.planChangeEvents ?? []) changeById.set(event.id, event);
      const personalGoals = [...goalsById.values()];
      const planEnrollments = [...enrollmentsById.values()];
      const planCompletionEvents = [...completionById.values()];
      const planChangeEvents = [...changeById.values()];
      const planningChanged = personalGoals.length !== current.personalGoals.length
        || planEnrollments.some((item) => current.planEnrollments.find((localItem) => localItem.id === item.id)?.updatedAt !== item.updatedAt)
        || planCompletionEvents.length !== current.planCompletionEvents.length
        || planChangeEvents.length !== current.planChangeEvents.length;
      const missionById = new Map(current.missionAssignments.map((item) => [item.id, item]));
      for (const mission of remote.missionAssignments ?? []) missionById.set(mission.id, mission);
      const missionEventById = new Map(current.missionEvents.map((item) => [item.id, item]));
      for (const event of remote.missionEvents ?? []) missionEventById.set(event.id, event);
      const missionAssignments = [...missionById.values()];
      const missionEvents = [...missionEventById.values()];
      const missionsChanged = missionAssignments.length !== current.missionAssignments.length || missionEvents.length !== current.missionEvents.length;
      const useRemoteSession = Boolean(remote.activeSession && (
        !current.activeSession
        || (
          current.activeSession.lessonId === remote.activeSession.activityId
          && remote.activeSession.stepIndex > current.activeSession.stepIndex
        )
      ));
      if (merged.changed || useRemoteSession || reviewsChanged || adaptiveChanged || planningChanged || missionsChanged) {
        applyRemoteState({
          ...current,
          xp: merged.merged.xp,
          streak: merged.merged.streak,
          bestStreak: merged.merged.bestStreak,
          lastStudyDate: merged.merged.lastStudyDate,
          completedLessonIds: merged.merged.completedLessonIds,
          completedCheckpointIds: merged.merged.completedCheckpointIds,
          perfectLessonIds: merged.merged.perfectLessonIds,
          earnedAchievementIds: merged.merged.earnedAchievementIds,
          reviewItems,
          attempts,
          ignoredRecommendationIds,
          recentRecommendationIds,
          personalGoals,
          planEnrollments,
          planCompletionEvents,
          planChangeEvents,
          missionAssignments,
          missionEvents,
          activeSession: useRemoteSession ? {
            lessonId: remote.activeSession!.activityId,
            stepIndex: remote.activeSession!.stepIndex,
            startedAt: remote.activeSession!.startedAt,
            answers: remote.activeSession!.answers
          } : current.activeSession
        });
      }
      // Depois de uma importação, o servidor limita o XP antigo; só volta a
      // pedir se houver lições concluídas aqui que o servidor não tem.
      const alreadyImported = Boolean((await readSyncMetadata(owner)).legacyImportedAt);
      setMigrationRequired(
        hasMeaningfulLocalProgress(local)
        && (merged.localOnlyCount > 0 || (!alreadyImported && local.xp > remote.totalXp))
      );
      const nextMetadata = await updateSyncMetadata(owner, (latest) => ({
        ...latest,
        status: "synced",
        lastError: undefined
      }));
      if (ownerRef.current === owner) {
        setMetadata(nextMetadata);
        setSyncStatus("synced");
      }
    } catch (error) {
      const status: SyncConnectionState = error instanceof SyncAuthError
        ? "auth-required"
        : navigator.onLine ? "error" : "offline";
      const next = await updateSyncMetadata(owner, (latest) => ({
        ...latest,
        status,
        lastError: error instanceof Error ? error.message : "Falha na sincronização."
      })).catch(() => undefined);
      if (ownerRef.current === owner) {
        if (next) setMetadata(next);
        setSyncStatus(status);
      }
    } finally {
      syncingRef.current = false;
      if (rerunRef.current) {
        rerunRef.current = false;
        window.setTimeout(() => void syncNowRef.current(), 0);
      }
    }
  }, [applyRemoteState, config, metadataReady, ready, refreshSession, session]);
  const syncNowRef = useRef(syncNow);
  useEffect(() => { syncNowRef.current = syncNow; }, [syncNow]);

  useEffect(() => {
    if (!session || !metadataReady || !ready) {
      setSyncStatus("local-only");
      return;
    }
    const timer = window.setTimeout(() => void syncNow(), 350);
    const onOnline = () => void syncNow();
    const onVisible = () => {
      if (document.visibilityState === "visible") void syncNow();
    };
    window.addEventListener("online", onOnline);
    document.addEventListener("visibilitychange", onVisible);
    return () => {
      window.clearTimeout(timer);
      window.removeEventListener("online", onOnline);
      document.removeEventListener("visibilitychange", onVisible);
    };
  }, [metadata.pendingEvents.length, metadataReady, ready, session, syncNow]);

  const importLocalProgress = useCallback(async () => {
    const local = projection(stateRef.current);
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
    await updateSyncMetadata(ownerRef.current, (latest) => ({
      ...latest,
      legacyImportedAt: new Date().toISOString()
    }));
    setMigrationRequired(false);
  }, [queueEvent]);

  return { syncStatus, migrationRequired, syncNow, importLocalProgress, recordAction };
}
