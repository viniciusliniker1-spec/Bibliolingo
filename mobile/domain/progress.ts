import { GAMIFICATION } from "../../src/config/gamification";
import { answerXp, completionBonusXp } from "../../src/domain/gamification";
import { updateStreak } from "../../src/domain/streak";
import { planOwnerTransition } from "../../src/sync/ownership";
import type { ActiveLessonSession, CompletionResult, MobileProgress } from "../types/progress";

export function createInitialProgress(): MobileProgress {
  return {
    schemaVersion: 1,
    xp: 0,
    streak: 0,
    bestStreak: 0,
    completedLessonIds: [],
    completedCheckpointIds: [],
    perfectLessonIds: [],
    incorrectQuestionIds: []
  };
}

function appendUnique(values: string[], value: string): string[] {
  return values.includes(value) ? values : [...values, value];
}

export function createLessonSession(activityId: string): ActiveLessonSession {
  return {
    activityId,
    stepIndex: 0,
    correct: 0,
    incorrect: 0,
    answeredQuestionIds: [],
    answers: {},
    startedAt: new Date().toISOString(),
    answerXpCredited: 0
  };
}

export function recordAnswer(
  session: ActiveLessonSession,
  questionId: string,
  correct: boolean
): ActiveLessonSession {
  if (session.answeredQuestionIds.includes(questionId)) return session;
  return {
    ...session,
    correct: session.correct + (correct ? 1 : 0),
    incorrect: session.incorrect + (correct ? 0 : 1),
    answeredQuestionIds: [...session.answeredQuestionIds, questionId],
    answers: { ...session.answers, [questionId]: correct }
  };
}

/**
 * Registra a resposta na sessão ativa. Só resposta correta rende XP (5), e a
 * mesma questão nunca conta duas vezes: `recorded` é false num toque repetido,
 * para que nenhum evento duplicado seja enviado.
 */
export function applyAnswer(
  current: MobileProgress,
  questionId: string,
  correct: boolean
): { progress: MobileProgress; recorded: boolean } {
  if (!current.activeLesson) return { progress: current, recorded: false };
  const answered = recordAnswer(current.activeLesson, questionId, correct);
  if (answered === current.activeLesson) return { progress: current, recorded: false };
  const gained = answerXp(correct);
  return {
    recorded: true,
    progress: {
      ...current,
      xp: current.xp + gained,
      activeLesson: { ...answered, answerXpCredited: (current.activeLesson.answerXpCredited ?? 0) + gained },
      incorrectQuestionIds: correct || current.incorrectQuestionIds.includes(questionId)
        ? current.incorrectQuestionIds
        : [...current.incorrectQuestionIds, questionId]
    }
  };
}

export function finishActivity(
  current: MobileProgress,
  activityId: string,
  total: number,
  correct: number,
  checkpoint: boolean,
  passAccuracy = 0.8,
  now = new Date()
): CompletionResult {
  const safeTotal = Math.max(1, total);
  const accuracy = correct / safeTotal;
  const perfect = correct === total;
  const passed = !checkpoint || accuracy >= passAccuracy;
  const alreadyPassed = checkpoint
    ? current.completedCheckpointIds.includes(activityId)
    : current.completedLessonIds.includes(activityId);
  // Respostas corretas valem XP; o bônus de conclusão só vem na primeira aprovação.
  const answersXp = correct * GAMIFICATION.xp.exercise;
  const bonus = completionBonusXp({ checkpoint, passed, perfect, alreadyPassed });
  const xpEarned = answersXp + bonus;
  const credited = current.activeLesson?.activityId === activityId
    ? Math.min(answersXp, current.activeLesson.answerXpCredited ?? 0)
    : 0;
  const streak = updateStreak(current.lastStudyDate, current.streak, current.bestStreak, now);

  return {
    xpEarned,
    accuracy,
    passed,
    progress: {
      ...current,
      xp: current.xp + (answersXp - credited) + bonus,
      streak: streak.streak,
      bestStreak: streak.bestStreak,
      lastStudyDate: streak.lastStudyDate,
      completedLessonIds: !checkpoint && passed
        ? appendUnique(current.completedLessonIds, activityId)
        : current.completedLessonIds,
      completedCheckpointIds: checkpoint && passed
        ? appendUnique(current.completedCheckpointIds, activityId)
        : current.completedCheckpointIds,
      perfectLessonIds: !checkpoint && perfect
        ? appendUnique(current.perfectLessonIds, activityId)
        : current.perfectLessonIds,
      activeLesson: undefined
    }
  };
}

const union = (a: string[], b: string[]) => [...new Set([...a, ...b])];

/**
 * Convidado -> conta: soma os ganhos feitos como convidado ao progresso da
 * conta e une as atividades concluídas. O balde do convidado só guarda ganhos
 * feitos desde a última entrada (é zerado a cada uma), então somar não conta
 * nada duas vezes, e o XP do convidado não some quando a conta tem mais XP.
 */
export function mergeGuestProgress(account: MobileProgress, guest: MobileProgress): MobileProgress {
  const lastStudyDate = [account.lastStudyDate, guest.lastStudyDate]
    .filter((value): value is string => Boolean(value))
    .sort()
    .at(-1);
  const guestIsMoreRecent = Boolean(guest.lastStudyDate && guest.lastStudyDate === lastStudyDate
    && guest.lastStudyDate !== account.lastStudyDate);
  return {
    ...account,
    xp: account.xp + guest.xp,
    streak: guestIsMoreRecent ? Math.max(guest.streak, account.streak) : account.streak,
    bestStreak: Math.max(account.bestStreak, guest.bestStreak),
    lastStudyDate,
    completedLessonIds: union(account.completedLessonIds, guest.completedLessonIds),
    completedCheckpointIds: union(account.completedCheckpointIds, guest.completedCheckpointIds),
    perfectLessonIds: union(account.perfectLessonIds, guest.perfectLessonIds),
    incorrectQuestionIds: union(account.incorrectQuestionIds, guest.incorrectQuestionIds),
    activeLesson: account.activeLesson ?? guest.activeLesson
  };
}

export interface OwnerProgressStorage {
  load: (ownerKey: string) => Promise<MobileProgress | undefined>;
  save: (progress: MobileProgress, ownerKey: string) => Promise<void>;
  /** Passa a fila do convidado para a conta (com dono) e zera a do convidado. */
  claimGuestQueue: (userId: string) => Promise<void>;
  guestOwnerKey: string;
}

/**
 * Decide qual progresso mostrar quando o dono muda: convidado -> conta mescla
 * o convidado na conta; troca de conta ou saída carrega só o balde do novo
 * dono, sem herdar o progresso de outra pessoa.
 */
export async function resolveOwnerProgress(
  input: { previousOwner?: string; nextOwner: string; current: MobileProgress },
  storage: OwnerProgressStorage
): Promise<MobileProgress> {
  const { previousOwner, nextOwner, current } = input;
  if (previousOwner === undefined) return (await storage.load(nextOwner)) ?? createInitialProgress();
  const transition = planOwnerTransition(previousOwner, nextOwner);
  if (transition.kind === "none") return current;
  if (transition.kind === "claim-guest") {
    await storage.claimGuestQueue(transition.userId);
    const account = await storage.load(nextOwner);
    const merged = account ? mergeGuestProgress(account, current) : current;
    await storage.save(merged, nextOwner);
    await storage.save(createInitialProgress(), storage.guestOwnerKey);
    return merged;
  }
  return (await storage.load(nextOwner)) ?? createInitialProgress();
}
