import {
  createContext,
  useContext,
  useEffect,
  useMemo,
  useReducer,
  useRef,
  useState,
  useCallback,
  type Dispatch,
  type ReactNode
} from "react";
import { GAMIFICATION } from "../config/gamification";
import { initialState } from "./initialState";
import { evaluateAchievements } from "../domain/achievements";
import { capAttempts } from "../domain/attempts";
import { answerXp, completionBonusXp } from "../domain/gamification";
import { registerReviewResult } from "../domain/review";
import { toLocalDateKey, updateStreak } from "../domain/streak";
import { useAuth } from "../auth/AuthContext";
import { replaceState, saveState } from "../storage/database";
import { ownerKeyFor } from "../sync/ownership";
import { useWebSync } from "../sync/useWebSync";
import { resolveOwnerState } from "./ownerState";
import type { SyncConnectionState } from "../sync/types";
import type { PersonalGoal, PlanChangeEvent, PlanCompletionEvent, PlanEnrollment } from "../domain/studyPlans";
import type { MissionAssignment, MissionEvent } from "../domain/missions";
import type {
  AppState,
  BibleAnnotation,
  BibleLocation,
  BibleStudyNote,
  JourneyStudyMode,
  KnowledgeLevel,
  StudyGoal
} from "../types/progress";

type Action =
  | { type: "ONBOARD"; goal: StudyGoal; dailyGoal: 50 | 100 | 150 | 200 }
  | { type: "SET_KNOWLEDGE_LEVEL"; level: KnowledgeLevel }
  | { type: "SET_PROFILE_PREFERENCES"; goal: StudyGoal; dailyGoal: 50 | 100 | 150 | 200 }
  | {
      type: "START_SESSION";
      lessonId: string;
      journeyMode?: JourneyStudyMode;
      journeyBookId?: string;
    }
  | { type: "SET_STEP"; stepIndex: number }
  | {
      type: "ANSWER";
      questionId: string;
      lessonId: string;
      conceptId: string;
      difficulty: "easy" | "medium" | "hard";
      correct: boolean;
      mode: "lesson" | "checkpoint" | "review" | "formation" | "deepen" | "greek";
    }
  | {
      type: "FINISH";
      lessonId: string;
      checkpoint: boolean;
      perfect: boolean;
      passed: boolean;
      durationSeconds: number;
      /** Nota mínima do checkpoint, enviada ao servidor para usar o mesmo critério. */
      passAccuracy?: number;
    }
  | { type: "PROMPT"; promptType: string }
  | { type: "MARK_GREEK_LEXEME"; lexemeId: string }
  | { type: "SET_BIBLE_LOCATION"; location: BibleLocation }
  | { type: "UPSERT_BIBLE_ANNOTATION"; annotation: BibleAnnotation }
  | { type: "UPSERT_BIBLE_STUDY_NOTE"; note: BibleStudyNote }
  | { type: "REMOVE_BIBLE_STUDY_NOTE"; noteId: string }
  | { type: "TOGGLE_SOUND"; enabled: boolean }
  | { type: "TOGGLE_HAPTICS"; enabled: boolean }
  | { type: "SET_DAILY_REMINDER"; enabled: boolean; time: string }
  | { type: "MARK_REMINDER_SENT"; date: string }
  | { type: "DISMISS_RECOMMENDATION"; recommendationId: string }
  | { type: "RECORD_RECOMMENDATION"; recommendationId: string }
  | { type: "UPSERT_PERSONAL_GOAL"; goal: PersonalGoal }
  | { type: "UPSERT_PLAN_ENROLLMENT"; enrollment: PlanEnrollment }
  | { type: "RECORD_PLAN_COMPLETION"; event: PlanCompletionEvent }
  | { type: "RECORD_PLAN_CHANGE"; event: PlanChangeEvent }
  | { type: "UPSERT_MISSION_ASSIGNMENT"; mission: MissionAssignment }
  | { type: "RECORD_MISSION_EVENT"; event: MissionEvent }
  | { type: "IMPORT"; state: AppState };

function touchStudy(state: AppState, xp: number, seconds = 0, lessons = 0): AppState {
  const now = new Date();
  const streak = updateStreak(state.lastStudyDate, state.streak, state.bestStreak, now);
  const date = toLocalDateKey(now);
  const activity = state.activity[date] ?? { date, xp: 0, seconds: 0, lessons: 0 };
  return {
    ...state,
    ...streak,
    xp: state.xp + xp,
    activity: {
      ...state.activity,
      [date]: {
        ...activity,
        xp: activity.xp + xp,
        seconds: activity.seconds + seconds,
        lessons: activity.lessons + lessons
      }
    }
  };
}

function finalize(state: AppState): AppState {
  const earned = new Set([...state.earnedAchievementIds, ...evaluateAchievements(state)]);
  return {
    ...state,
    earnedAchievementIds: [...earned],
    storageRevision: state.storageRevision + 1
  };
}

export function appReducer(state: AppState, action: Action): AppState {
  switch (action.type) {
    case "ONBOARD":
      return finalize({
        ...state,
        profile: {
          ...state.profile,
          onboarded: true,
          goal: action.goal,
          dailyGoal: action.dailyGoal
        }
      });

    case "SET_PROFILE_PREFERENCES":
      return finalize({
        ...state,
        profile: { ...state.profile, goal: action.goal, dailyGoal: action.dailyGoal }
      });

    case "SET_KNOWLEDGE_LEVEL":
      return finalize({
        ...state,
        profile: { ...state.profile, knowledgeLevel: action.level }
      });

    case "START_SESSION":
      if (
        state.activeSession?.lessonId === action.lessonId &&
        (state.activeSession.journeyMode ?? "canonical") ===
          (action.journeyMode ?? "canonical") &&
        state.activeSession.journeyBookId === action.journeyBookId
      ) {
        return state;
      }
      return finalize({
        ...state,
        activeSession: {
          lessonId: action.lessonId,
          journeyMode: action.journeyMode,
          journeyBookId: action.journeyBookId,
          stepIndex: 0,
          startedAt: new Date().toISOString(),
          answers: {}
        }
      });

    case "SET_STEP":
      if (!state.activeSession) return state;
      return finalize({
        ...state,
        activeSession: { ...state.activeSession, stepIndex: Math.max(0, action.stepIndex) }
      });

    case "ANSWER": {
      const alreadyAnswered =
        action.mode !== "review" && state.activeSession?.answers[action.questionId] !== undefined;
      if (alreadyAnswered) return state;

      const now = new Date();
      const currentReview = state.reviewItems.find((item) => item.conceptId === action.conceptId);
      const nextReview = registerReviewResult(currentReview, {
        questionId: action.questionId,
        conceptId: action.conceptId,
        correct: action.correct,
        difficulty: action.difficulty,
        mode: action.mode,
        now
      });
      const reviewItems = [
        ...state.reviewItems.filter((item) => item.conceptId !== action.conceptId),
        nextReview
      ];

      // Só resposta correta rende XP (mesma regra do servidor).
      const xp = answerXp(action.correct, action.mode);
      const session =
        action.mode === "review" || !state.activeSession
          ? state.activeSession
          : {
              ...state.activeSession,
              answers: { ...state.activeSession.answers, [action.questionId]: action.correct }
            };
      const heartsLost =
        !action.correct &&
        action.mode !== "review" &&
        action.mode !== "formation" &&
        state.settings.heartsEnabled
          ? 1
          : 0;
      const heartsRecovered =
        action.correct && action.mode === "review" ? GAMIFICATION.hearts.recoveredPerReview : 0;

      const greekSkills = action.mode === "greek" ? {
        ...state.greekSkills,
        [action.conceptId]: {
          correct: (state.greekSkills[action.conceptId]?.correct ?? 0) + (action.correct ? 1 : 0),
          incorrect: (state.greekSkills[action.conceptId]?.incorrect ?? 0) + (action.correct ? 0 : 1),
          lastPracticedAt: now.toISOString()
        }
      } : state.greekSkills;
      const next = touchStudy(
        {
          ...state,
          greekSkills,
          activeSession: session,
          hearts: Math.min(
            state.settings.maxHearts,
            Math.max(0, state.hearts - heartsLost + heartsRecovered)
          ),
          reviewItems,
          attempts: capAttempts([
            ...state.attempts,
            {
              id: action.questionId + "-" + now.getTime(),
              questionId: action.questionId,
              lessonId: action.lessonId,
              conceptId: action.conceptId,
              correct: action.correct,
              difficulty: action.difficulty,
              answeredAt: now.toISOString(),
              mode: action.mode
            }
          ])
        },
        xp
      );
      return finalize(next);
    }

    case "FINISH": {
      // Bônus de conclusão só na primeira aprovação; repetir não rende bônus.
      const bonus = completionBonusXp({
        checkpoint: action.checkpoint,
        passed: action.passed,
        perfect: action.perfect,
        alreadyPassed: action.checkpoint
          ? state.completedCheckpointIds.includes(action.lessonId)
          : state.completedLessonIds.includes(action.lessonId)
      });
      const completedLessonIds =
        !action.checkpoint && action.passed
          ? [...new Set([...state.completedLessonIds, action.lessonId])]
          : state.completedLessonIds;
      const completedCheckpointIds =
        action.checkpoint && action.passed
          ? [...new Set([...state.completedCheckpointIds, action.lessonId])]
          : state.completedCheckpointIds;
      const perfectLessonIds =
        !action.checkpoint && action.perfect
          ? [...new Set([...state.perfectLessonIds, action.lessonId])]
          : state.perfectLessonIds;
      return finalize(
        touchStudy(
          {
            ...state,
            completedLessonIds,
            completedCheckpointIds,
            perfectLessonIds,
            activeSession: undefined
          },
          bonus,
          action.durationSeconds,
          action.passed ? 1 : 0
        )
      );
    }

    case "MARK_GREEK_LEXEME":
      return finalize({
        ...state,
        learnedGreekLexemeIds: [...new Set([...state.learnedGreekLexemeIds, action.lexemeId])]
      });

    case "PROMPT":
      return finalize({
        ...state,
        promptsGenerated: {
          ...state.promptsGenerated,
          [action.promptType]: (state.promptsGenerated[action.promptType] ?? 0) + 1
        }
      });

    case "SET_BIBLE_LOCATION": {
      const current = state.bibleLocation;
      if (
        current?.translationId === action.location.translationId &&
        current.bookOsis === action.location.bookOsis &&
        current.chapter === action.location.chapter &&
        current.verse === action.location.verse
      ) {
        return state;
      }
      return finalize({ ...state, bibleLocation: action.location });
    }

    case "UPSERT_BIBLE_ANNOTATION": {
      const annotations = { ...state.bibleAnnotations };
      if (!action.annotation.bookmarked && !action.annotation.highlightColor && !action.annotation.note.trim()) {
        delete annotations[action.annotation.id];
      } else {
        annotations[action.annotation.id] = action.annotation;
      }
      return finalize({ ...state, bibleAnnotations: annotations });
    }

    case "UPSERT_BIBLE_STUDY_NOTE":
      return finalize({
        ...state,
        bibleStudyNotes: [
          ...state.bibleStudyNotes.filter((note) => note.id !== action.note.id),
          action.note
        ]
      });

    case "REMOVE_BIBLE_STUDY_NOTE":
      return finalize({
        ...state,
        bibleStudyNotes: state.bibleStudyNotes.filter((note) => note.id !== action.noteId)
      });

    case "TOGGLE_SOUND":
      return finalize({
        ...state,
        settings: { ...state.settings, soundEnabled: action.enabled }
      });

    case "TOGGLE_HAPTICS":
      return finalize({
        ...state,
        settings: { ...state.settings, hapticsEnabled: action.enabled }
      });

    case "SET_DAILY_REMINDER":
      return finalize({
        ...state,
        settings: {
          ...state.settings,
          dailyReminderEnabled: action.enabled,
          dailyReminderTime: action.time,
          lastReminderDate: action.enabled ? state.settings.lastReminderDate : undefined
        }
      });

    case "MARK_REMINDER_SENT":
      if (state.settings.lastReminderDate === action.date) return state;
      return finalize({
        ...state,
        settings: { ...state.settings, lastReminderDate: action.date }
      });

    case "DISMISS_RECOMMENDATION":
      if (state.ignoredRecommendationIds.includes(action.recommendationId)) return state;
      return finalize({
        ...state,
        ignoredRecommendationIds: [...state.ignoredRecommendationIds, action.recommendationId].slice(-100)
      });

    case "RECORD_RECOMMENDATION":
      return finalize({
        ...state,
        recentRecommendationIds: [
          ...state.recentRecommendationIds.filter((id) => id !== action.recommendationId),
          action.recommendationId
        ].slice(-20)
      });

    case "UPSERT_PERSONAL_GOAL":
      return finalize({
        ...state,
        personalGoals: [...state.personalGoals.filter((item) => item.id !== action.goal.id), action.goal]
      });

    case "UPSERT_PLAN_ENROLLMENT":
      return finalize({
        ...state,
        planEnrollments: [...state.planEnrollments.filter((item) => item.id !== action.enrollment.id), action.enrollment]
      });

    case "RECORD_PLAN_COMPLETION":
      if (state.planCompletionEvents.some((item) => item.id === action.event.id)) return state;
      return finalize({ ...state, planCompletionEvents: [...state.planCompletionEvents, action.event] });

    case "RECORD_PLAN_CHANGE":
      if (state.planChangeEvents.some((item) => item.id === action.event.id)) return state;
      return finalize({ ...state, planChangeEvents: [...state.planChangeEvents, action.event] });

    case "UPSERT_MISSION_ASSIGNMENT":
      if (state.missionAssignments.some((item) => item.id === action.mission.id)) return state;
      return finalize({ ...state, missionAssignments: [...state.missionAssignments, action.mission] });

    case "RECORD_MISSION_EVENT":
      if (state.missionEvents.some((item) => item.id === action.event.id)) return state;
      return finalize({ ...state, missionEvents: [...state.missionEvents, action.event] });

    case "IMPORT":
      return {
        ...action.state,
        attempts: capAttempts(action.state.attempts),
        storageRevision: action.state.storageRevision + 1
      };
  }
}

interface AppContextValue {
  state: AppState;
  dispatch: Dispatch<Action>;
  ready: boolean;
  storageError?: string;
  importProgress: (state: AppState) => Promise<void>;
  syncStatus: SyncConnectionState;
  migrationRequired: boolean;
  syncNow: () => Promise<void>;
  importLocalProgress: () => Promise<void>;
}

const AppContext = createContext<AppContextValue | undefined>(undefined);

export function AppProvider({ children }: { children: ReactNode }) {
  const { session } = useAuth();
  const ownerKey = ownerKeyFor(session?.user.id);
  const [state, rawDispatch] = useReducer(appReducer, initialState);
  const [ready, setReady] = useState(false);
  const [storageError, setStorageError] = useState<string>();
  /** Dono (conta ou convidado) do estado atualmente carregado. */
  const [stateOwnerKey, setStateOwnerKey] = useState<string>();
  const stateRef = useRef(state);
  const stateOwnerRef = useRef<string | undefined>(undefined);
  const pendingSave = useRef<{ ownerKey: string; state: AppState } | null>(null);

  useEffect(() => { stateRef.current = state; }, [state]);

  // Carrega o progresso do dono atual e troca de balde quando a conta muda:
  // convidado -> conta reivindica o progresso do convidado; troca de conta ou
  // saída carrega o balde do novo dono, sem herdar o progresso de outra pessoa.
  useEffect(() => {
    let active = true;
    const previousOwner = stateOwnerRef.current;
    const load = async (): Promise<AppState> => {
      const unsaved = pendingSave.current;
      if (unsaved) {
        pendingSave.current = null;
        await saveState(unsaved.state, unsaved.ownerKey).catch(() => undefined);
      }
      return resolveOwnerState({ previousOwner, nextOwner: ownerKey, current: stateRef.current });
    };
    if (previousOwner === ownerKey) return;
    load()
      .then((next) => {
        if (!active) return;
        stateOwnerRef.current = ownerKey;
        rawDispatch({ type: "IMPORT", state: next });
        setStateOwnerKey(ownerKey);
      })
      .catch(() => {
        if (!active) return;
        stateOwnerRef.current = ownerKey;
        setStateOwnerKey(ownerKey);
        setStorageError("O progresso está apenas nesta sessão. Exporte um backup antes de sair.");
      })
      .finally(() => {
        if (active) setReady(true);
      });
    return () => {
      active = false;
    };
  }, [ownerKey]);

  const ownerLoaded = ready && stateOwnerKey === ownerKey;

  useEffect(() => {
    if (!ownerLoaded || !stateOwnerKey) return;
    const persist = () => {
      const snapshot = pendingSave.current;
      if (!snapshot) return;
      pendingSave.current = null;
      saveState(snapshot.state, snapshot.ownerKey).catch(() =>
        setStorageError("Não foi possível salvar agora. Seu estudo continua aberto nesta sessão.")
      );
    };
    pendingSave.current = { ownerKey: stateOwnerKey, state };
    const timer = window.setTimeout(persist, 120);
    const flush = () => {
      window.clearTimeout(timer);
      persist();
    };
    const onVisibility = () => {
      if (document.visibilityState === "hidden") flush();
    };
    window.addEventListener("pagehide", flush);
    document.addEventListener("visibilitychange", onVisibility);
    return () => {
      window.clearTimeout(timer);
      window.removeEventListener("pagehide", flush);
      document.removeEventListener("visibilitychange", onVisibility);
    };
  }, [state, ownerLoaded, stateOwnerKey]);

  const applyRemoteState = useCallback((nextState: AppState) => {
    rawDispatch({ type: "IMPORT", state: nextState });
  }, []);
  const sync = useWebSync(state, ownerLoaded, applyRemoteState, stateOwnerKey ?? ownerKey);
  const dispatch = useCallback<Dispatch<Action>>((action) => {
    sync.recordAction(action);
    rawDispatch(action);
  }, [sync.recordAction]);

  const value = useMemo<AppContextValue>(
    () => ({
      state,
      dispatch,
      ready,
      storageError,
      syncStatus: sync.syncStatus,
      migrationRequired: sync.migrationRequired,
      syncNow: sync.syncNow,
      importLocalProgress: sync.importLocalProgress,
      importProgress: async (nextState) => {
        await replaceState(nextState, stateOwnerRef.current ?? ownerKey);
        rawDispatch({ type: "IMPORT", state: nextState });
      }
    }),
    [
      state,
      dispatch,
      ready,
      storageError,
      sync.syncStatus,
      sync.migrationRequired,
      sync.syncNow,
      sync.importLocalProgress,
      ownerKey
    ]
  );

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
}

export function useApp() {
  const context = useContext(AppContext);
  if (!context) throw new Error("useApp precisa estar dentro de AppProvider");
  return context;
}
