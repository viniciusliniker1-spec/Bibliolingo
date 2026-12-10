import { capAttempts } from "../domain/attempts";
import { mergeReviewItems } from "../domain/review";
import { loadState, saveState } from "../storage/database";
import { GUEST_OWNER_KEY, planOwnerTransition } from "../sync/ownership";
import { claimGuestSyncQueue } from "../sync/webStorage";
import type { AppState } from "../types/progress";
import { initialState } from "./initialState";

const union = (...lists: ReadonlyArray<readonly string[]>) => [...new Set(lists.flat())];

function unionById<T extends { id: string }>(primary: readonly T[], secondary: readonly T[], newer?: (a: T, b: T) => boolean): T[] {
  const byId = new Map(primary.map((item) => [item.id, item]));
  for (const item of secondary) {
    const existing = byId.get(item.id);
    if (!existing || (newer && newer(item, existing))) byId.set(item.id, item);
  }
  return [...byId.values()];
}

/**
 * Estado inicial para um dono que ainda não tem progresso neste aparelho.
 * Herda apenas preferências do aparelho (som, vibração, lembrete) e o fato de
 * o onboarding já ter sido visto; nada de progresso de outra pessoa.
 */
export function freshStateForOwner(device: AppState): AppState {
  return {
    ...initialState,
    settings: { ...device.settings },
    profile: { ...initialState.profile, onboarded: device.profile.onboarded },
    storageRevision: device.storageRevision + 1
  };
}

/**
 * Mescla o progresso feito como convidado na conta que acabou de entrar.
 * O balde do convidado só contém ganhos feitos depois da última reivindicação
 * (ele é zerado a cada entrada), então o XP é somado em vez de usar o maior.
 */
export function mergeGuestIntoAccount(account: AppState, guest: AppState): AppState {
  const activity = { ...account.activity };
  for (const [date, day] of Object.entries(guest.activity)) {
    const current = activity[date];
    activity[date] = current
      ? { date, xp: current.xp + day.xp, seconds: current.seconds + day.seconds, lessons: current.lessons + day.lessons }
      : day;
  }
  const greekSkills = { ...account.greekSkills };
  for (const [conceptId, skill] of Object.entries(guest.greekSkills)) {
    const current = greekSkills[conceptId];
    greekSkills[conceptId] = current
      ? {
          correct: current.correct + skill.correct,
          incorrect: current.incorrect + skill.incorrect,
          lastPracticedAt: [current.lastPracticedAt, skill.lastPracticedAt].sort().at(-1)!
        }
      : skill;
  }
  const bibleAnnotations = { ...account.bibleAnnotations };
  for (const [id, annotation] of Object.entries(guest.bibleAnnotations)) {
    const current = bibleAnnotations[id];
    if (!current || annotation.updatedAt > current.updatedAt) bibleAnnotations[id] = annotation;
  }
  const promptsGenerated = { ...account.promptsGenerated };
  for (const [type, count] of Object.entries(guest.promptsGenerated)) {
    promptsGenerated[type] = (promptsGenerated[type] ?? 0) + count;
  }
  const attemptsById = new Map(account.attempts.map((attempt) => [attempt.id, attempt]));
  for (const attempt of guest.attempts) attemptsById.set(attempt.id, attempt);
  const lastStudyDate = [account.lastStudyDate, guest.lastStudyDate]
    .filter((value): value is string => Boolean(value))
    .sort()
    .at(-1);
  const guestIsMoreRecent = Boolean(guest.lastStudyDate && guest.lastStudyDate === lastStudyDate
    && guest.lastStudyDate !== account.lastStudyDate);
  const newerByUpdatedAt = (a: { updatedAt: string }, b: { updatedAt: string }) => a.updatedAt > b.updatedAt;

  return {
    ...account,
    xp: account.xp + guest.xp,
    streak: guestIsMoreRecent ? Math.max(guest.streak, account.streak) : account.streak,
    bestStreak: Math.max(account.bestStreak, guest.bestStreak),
    lastStudyDate,
    completedLessonIds: union(account.completedLessonIds, guest.completedLessonIds),
    completedCheckpointIds: union(account.completedCheckpointIds, guest.completedCheckpointIds),
    perfectLessonIds: union(account.perfectLessonIds, guest.perfectLessonIds),
    earnedAchievementIds: union(account.earnedAchievementIds, guest.earnedAchievementIds),
    learnedGreekLexemeIds: union(account.learnedGreekLexemeIds, guest.learnedGreekLexemeIds),
    attempts: capAttempts([...attemptsById.values()].sort((a, b) => a.answeredAt.localeCompare(b.answeredAt))),
    reviewItems: mergeReviewItems(account.reviewItems, guest.reviewItems),
    activity,
    greekSkills,
    bibleAnnotations,
    promptsGenerated,
    bibleLocation: account.bibleLocation ?? guest.bibleLocation,
    activeSession: account.activeSession ?? guest.activeSession,
    ignoredRecommendationIds: union(account.ignoredRecommendationIds, guest.ignoredRecommendationIds).slice(-100),
    recentRecommendationIds: union(account.recentRecommendationIds, guest.recentRecommendationIds).slice(-20),
    personalGoals: unionById(account.personalGoals, guest.personalGoals, newerByUpdatedAt),
    planEnrollments: unionById(account.planEnrollments, guest.planEnrollments, newerByUpdatedAt),
    planCompletionEvents: unionById(account.planCompletionEvents, guest.planCompletionEvents),
    planChangeEvents: unionById(account.planChangeEvents, guest.planChangeEvents),
    missionAssignments: unionById(account.missionAssignments, guest.missionAssignments),
    missionEvents: unionById(account.missionEvents, guest.missionEvents),
    storageRevision: Math.max(account.storageRevision, guest.storageRevision) + 1
  };
}

/**
 * Resolve o estado a exibir quando o dono muda (entrada, saída ou troca de
 * conta) e persiste o necessário:
 * - primeira carga: o balde do dono atual;
 * - convidado -> conta: o progresso do convidado é mesclado na conta (ou vira
 *   o progresso dela), a fila do convidado passa para a conta e o balde do
 *   convidado é zerado;
 * - conta -> convidado ou conta -> outra conta: carrega o balde do novo dono
 *   (ou um estado novo), sem herdar nada da pessoa anterior.
 */
export async function resolveOwnerState(input: {
  previousOwner?: string;
  nextOwner: string;
  current: AppState;
}): Promise<AppState> {
  const { previousOwner, nextOwner, current } = input;
  if (previousOwner === undefined) return (await loadState(nextOwner)) ?? initialState;
  const transition = planOwnerTransition(previousOwner, nextOwner);
  if (transition.kind === "none") return current;
  if (transition.kind === "claim-guest") {
    await claimGuestSyncQueue(transition.userId);
    const account = await loadState(nextOwner);
    const merged = account ? mergeGuestIntoAccount(account, current) : current;
    await saveState(merged, nextOwner);
    await saveState(freshStateForOwner(current), GUEST_OWNER_KEY);
    return merged;
  }
  return (await loadState(nextOwner)) ?? freshStateForOwner(current);
}
