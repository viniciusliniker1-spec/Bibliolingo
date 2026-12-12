import type { AuthConfiguration, AuthSession } from "../auth/supabaseAuth";
import { HttpStatusError } from "./errors";
import type { RemoteProgressProjection, SyncEvent } from "./types";
import type { PersonalGoal, PlanChangeEvent, PlanCompletionEvent, PlanEnrollment } from "../domain/studyPlans";
import type { MissionAssignment, MissionEvent } from "../domain/missions";

interface StatsRow {
  total_xp: number;
  current_streak: number;
  longest_streak: number;
  last_study_date?: string;
}

interface ProgressRow {
  activity_id: string;
  activity_type: "lesson" | "checkpoint";
  status: "completed" | "failed" | "in_progress";
}

interface AchievementRow {
  achievement_id: string;
}

interface AnswerRow {
  question_id: string;
  is_correct: boolean;
  answered_at: string;
}

interface ReviewRow {
  concept_id: string;
  question_id: string;
  memory_state: "learning" | "review" | "relearning";
  stability_days: number;
  difficulty_score: number;
  retrievability: number;
  repetitions: number;
  lapses: number;
  attempts: number;
  scheduled_days: number;
  due_at: string;
  last_reviewed_at: string;
  last_result: boolean;
}

interface ReviewHistoryRow {
  event_id: string;
  concept_id: string;
  question_id: string;
  is_correct: boolean;
  difficulty: "easy" | "medium" | "hard";
  activity_mode: "lesson" | "checkpoint" | "review" | "formation" | "deepen" | "greek";
  reviewed_at: string;
}

interface AdaptivePreferenceRow {
  ignored_recommendation_ids: string[];
  recent_recommendation_ids: string[];
}

interface MissionEventRow { event_kind: "assignment" | "lifecycle"; payload: MissionAssignment | MissionEvent; }

interface StudyPlanEventRow {
  event_kind: "goal" | "enrollment" | "completion" | "change";
  payload: PersonalGoal | PlanEnrollment | PlanCompletionEvent | PlanChangeEvent;
}

interface ActiveRow {
  activity_id: string;
  step_index: number;
  started_at: string;
  answers: Record<string, boolean>;
}

async function json<T>(response: Response): Promise<T> {
  const data = await response.json().catch(() => undefined) as T | { message?: string; code?: string } | undefined;
  if (!response.ok) {
    const failure = data as { message?: string; code?: string } | undefined;
    throw new HttpStatusError(failure?.message ?? "Falha na sincronização.", response.status, failure?.code);
  }
  return data as T;
}

async function optionalJson<T>(response: Response, fallback: T): Promise<T> {
  if (response.status === 404) return fallback;
  return json<T>(response);
}

function headers(config: AuthConfiguration, session: AuthSession) {
  return {
    apikey: config.publishableKey,
    Authorization: `Bearer ${session.access_token}`,
    "Content-Type": "application/json"
  };
}

export async function submitEvent(
  config: AuthConfiguration,
  session: AuthSession,
  event: SyncEvent
) {
  const adaptive = event.eventType === "adaptive.preferences_updated";
  const planning = event.eventType === "study_plan.event";
  const mission = event.eventType === "mission.event";
  const rows = await json<Array<{ server_sequence: number; accepted: boolean; total_xp: number; lumi_balance?: number; lumi_credited?: number }>>(
    await fetch(`${config.url}/rest/v1/rpc/${mission ? "submit_mission_event" : planning ? "submit_study_plan_event" : adaptive ? "submit_adaptive_preference_event" : "submit_sync_event_with_lumi"}`, {
      method: "POST",
      headers: headers(config, session),
      body: JSON.stringify((adaptive || planning || mission) ? {
        p_event_id: event.eventId,
        p_device_id: event.deviceId,
        p_platform: event.platform,
        p_payload: event.payload
      } : {
        p_event_id: event.eventId,
        p_device_id: event.deviceId,
        p_platform: event.platform,
        p_event_type: event.eventType,
        p_payload: event.payload,
        p_local_date: event.localDate ?? null,
        p_timezone: event.timezone ?? null
      })
    })
  );
  if (!rows[0]) throw new Error("O servidor não confirmou o evento.");
  if (Number(rows[0].lumi_credited ?? 0) > 0) window.dispatchEvent(new Event("bibliolingo:lumi-changed"));
  return rows[0];
}

export async function fetchRemoteProgress(
  config: AuthConfiguration,
  session: AuthSession
): Promise<RemoteProgressProjection> {
  const common = { headers: headers(config, session) };
  const user = encodeURIComponent(session.user.id);
  const [stats, progress, achievements, active, answers, reviews, reviewHistory, adaptivePreferences, planEvents, missionEvents] = await Promise.all([
    json<StatsRow[]>(await fetch(
      `${config.url}/rest/v1/user_stats?user_id=eq.${user}&select=total_xp,current_streak,longest_streak,last_study_date`,
      common
    )),
    json<ProgressRow[]>(await fetch(
      `${config.url}/rest/v1/lesson_progress?user_id=eq.${user}&status=eq.completed&select=activity_id,activity_type,status`,
      common
    )),
    json<AchievementRow[]>(await fetch(
      `${config.url}/rest/v1/user_achievements?user_id=eq.${user}&select=achievement_id`,
      common
    )),
    json<ActiveRow[]>(await fetch(
      `${config.url}/rest/v1/active_progress?user_id=eq.${user}&select=activity_id,step_index,started_at,answers&order=updated_at.desc&limit=1`,
      common
    )),
    json<AnswerRow[]>(await fetch(
      `${config.url}/rest/v1/answer_history?user_id=eq.${user}&select=question_id,is_correct,answered_at&order=answered_at.asc&limit=500`,
      common
    )),
    json<ReviewRow[]>(await fetch(
      `${config.url}/rest/v1/concept_review_state?user_id=eq.${user}&select=concept_id,question_id,memory_state,stability_days,difficulty_score,retrievability,repetitions,lapses,attempts,scheduled_days,due_at,last_reviewed_at,last_result`,
      common
    )),
    json<ReviewHistoryRow[]>(await fetch(
      `${config.url}/rest/v1/review_history?user_id=eq.${user}&select=event_id,concept_id,question_id,is_correct,difficulty,activity_mode,reviewed_at&order=reviewed_at.asc&limit=1000`,
      common
    )),
    optionalJson<AdaptivePreferenceRow[]>(await fetch(
      `${config.url}/rest/v1/adaptive_preferences?user_id=eq.${user}&select=ignored_recommendation_ids,recent_recommendation_ids&limit=1`,
      common
    ), []),
    optionalJson<StudyPlanEventRow[]>(await fetch(
      `${config.url}/rest/v1/study_plan_events?user_id=eq.${user}&select=event_kind,payload&order=server_sequence.asc&limit=5000`, common
    ), []),
    optionalJson<MissionEventRow[]>(await fetch(
      `${config.url}/rest/v1/mission_events?user_id=eq.${user}&select=event_kind,payload&order=server_sequence.asc&limit=5000`, common
    ), [])
  ]);
  const current = stats[0];
  return {
    totalXp: Number(current?.total_xp ?? 0),
    currentStreak: Number(current?.current_streak ?? 0),
    longestStreak: Number(current?.longest_streak ?? 0),
    lastStudyDate: current?.last_study_date,
    completedLessonIds: progress.filter((item) => item.activity_type === "lesson").map((item) => item.activity_id),
    completedCheckpointIds: progress.filter((item) => item.activity_type === "checkpoint").map((item) => item.activity_id),
    earnedAchievementIds: achievements.map((item) => item.achievement_id),
    answerHistory: answers.map((item) => ({
      questionId: item.question_id,
      correct: item.is_correct,
      answeredAt: item.answered_at
    })),
    reviewItems: reviews.map((item) => ({
      conceptId: item.concept_id,
      questionId: item.question_id,
      dueDate: item.due_at.slice(0, 10),
      intervalIndex: Math.max(0, Math.round(Math.log2(Math.max(1, item.scheduled_days)))),
      lapses: item.lapses,
      lastResult: item.last_result ? "correct" : "incorrect",
      lastReviewedAt: item.last_reviewed_at,
      state: item.memory_state,
      stabilityDays: Number(item.stability_days),
      difficultyScore: Number(item.difficulty_score),
      retrievability: Number(item.retrievability),
      repetitions: item.repetitions,
      attempts: item.attempts,
      scheduledDays: item.scheduled_days
    })),
    adaptiveAttempts: reviewHistory.map((item) => ({
      id: item.event_id,
      questionId: item.question_id,
      lessonId: "synced-review",
      conceptId: item.concept_id,
      correct: item.is_correct,
      difficulty: item.difficulty,
      answeredAt: item.reviewed_at,
      mode: item.activity_mode
    })),
    ignoredRecommendationIds: adaptivePreferences[0]?.ignored_recommendation_ids ?? [],
    recentRecommendationIds: adaptivePreferences[0]?.recent_recommendation_ids ?? [],
    personalGoals: planEvents.filter((item) => item.event_kind === "goal").map((item) => item.payload as PersonalGoal),
    planEnrollments: planEvents.filter((item) => item.event_kind === "enrollment").map((item) => item.payload as PlanEnrollment),
    planCompletionEvents: planEvents.filter((item) => item.event_kind === "completion").map((item) => item.payload as PlanCompletionEvent),
    planChangeEvents: planEvents.filter((item) => item.event_kind === "change").map((item) => item.payload as PlanChangeEvent),
    missionAssignments: missionEvents.filter((item) => item.event_kind === "assignment").map((item) => item.payload as MissionAssignment),
    missionEvents: missionEvents.filter((item) => item.event_kind === "lifecycle").map((item) => item.payload as MissionEvent),
    activeSession: active[0] ? {
      activityId: active[0].activity_id,
      stepIndex: active[0].step_index,
      startedAt: active[0].started_at,
      answers: active[0].answers ?? {}
    } : undefined
  };
}
