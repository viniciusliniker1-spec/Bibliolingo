import type { QuestionAttempt, ReviewItem } from "../types/progress";
import type { PersonalGoal, PlanChangeEvent, PlanCompletionEvent, PlanEnrollment } from "../domain/studyPlans";
import type { MissionAssignment, MissionEvent } from "../domain/missions";

export type SyncPlatform = "web" | "android" | "ios";
export type SyncEventType =
  | "answer.recorded"
  | "lesson.completed"
  | "checkpoint.completed"
  | "achievement.unlocked"
  | "profile.updated"
  | "active_session.updated"
  | "adaptive.preferences_updated"
  | "study_plan.event"
  | "mission.event"
  | "legacy.imported";

export interface SyncEvent<TPayload extends Record<string, unknown> = Record<string, unknown>> {
  eventId: string;
  deviceId: string;
  platform: SyncPlatform;
  eventType: SyncEventType;
  payload: TPayload;
  createdAt: string;
  localDate?: string;
  timezone?: string;
  attempts: number;
  /**
   * Conta (user id) dona do evento. Ausente em eventos de convidado, que só
   * ganham dono quando o convidado entra numa conta neste aparelho.
   */
  ownerId?: string;
}

/** Evento recusado de forma definitiva pelo servidor, guardado fora da fila. */
export interface DeadLetterEvent {
  event: SyncEvent;
  reason: string;
  rejectedAt: string;
}

export interface SyncCursor {
  lastServerSequence: number;
  lastSyncedAt?: string;
}

export type SyncConnectionState =
  | "local-only"
  | "synced"
  | "syncing"
  | "offline"
  | "auth-required"
  | "error";

export interface SyncMetadata {
  cursor: SyncCursor;
  pendingEvents: SyncEvent[];
  deadLetterEvents?: DeadLetterEvent[];
  status: SyncConnectionState;
  lastError?: string;
  /** Quando o progresso local já foi enviado como importação; evita pedir de novo. */
  legacyImportedAt?: string;
}

export interface CommonProgressProjection {
  xp: number;
  streak: number;
  bestStreak: number;
  lastStudyDate?: string;
  completedLessonIds: string[];
  completedCheckpointIds: string[];
  perfectLessonIds: string[];
  earnedAchievementIds: string[];
  incorrectQuestionIds: string[];
}

export interface RemoteActiveSession {
  activityId: string;
  stepIndex: number;
  startedAt: string;
  answers: Record<string, boolean>;
}

export interface RemoteAnswerHistory {
  questionId: string;
  correct: boolean;
  answeredAt: string;
}

export interface RemoteProgressProjection {
  totalXp: number;
  currentStreak: number;
  longestStreak: number;
  lastStudyDate?: string;
  completedLessonIds: string[];
  completedCheckpointIds: string[];
  earnedAchievementIds: string[];
  answerHistory?: RemoteAnswerHistory[];
  reviewItems?: ReviewItem[];
  adaptiveAttempts?: QuestionAttempt[];
  ignoredRecommendationIds?: string[];
  recentRecommendationIds?: string[];
  personalGoals?: PersonalGoal[];
  planEnrollments?: PlanEnrollment[];
  planCompletionEvents?: PlanCompletionEvent[];
  planChangeEvents?: PlanChangeEvent[];
  missionAssignments?: MissionAssignment[];
  missionEvents?: MissionEvent[];
  activeSession?: RemoteActiveSession;
}

export interface MergeSummary {
  merged: CommonProgressProjection;
  changed: boolean;
  localOnlyCount: number;
  remoteOnlyCount: number;
}

export interface MigrationChoice {
  kind: "keep-local" | "use-remote" | "merge";
  confirmedAt: string;
}
