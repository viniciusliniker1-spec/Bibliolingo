import { GAMIFICATION } from "../config/gamification";

export interface LevelProgress {
  level: number;
  currentLevelXp: number;
  nextLevelXp: number;
  xpIntoLevel: number;
  xpNeeded: number;
  ratio: number;
}

export function xpForLevel(level: number): number {
  const safeLevel = Math.max(1, Math.floor(level));
  return GAMIFICATION.levelCurveBase * Math.pow(safeLevel - 1, 2);
}

export function getLevelProgress(totalXp: number): LevelProgress {
  const xp = Math.max(0, Math.floor(totalXp));
  const level = Math.floor(Math.sqrt(xp / GAMIFICATION.levelCurveBase)) + 1;
  const currentLevelXp = xpForLevel(level);
  const nextLevelXp = xpForLevel(level + 1);
  const span = nextLevelXp - currentLevelXp;
  const xpIntoLevel = xp - currentLevelXp;
  return {
    level,
    currentLevelXp,
    nextLevelXp,
    xpIntoLevel,
    xpNeeded: span,
    ratio: span === 0 ? 1 : Math.min(1, xpIntoLevel / span)
  };
}

/**
 * XP de uma resposta: só respostas corretas valem XP (5 em lição/checkpoint,
 * 3 em revisão). Mesma regra aplicada pelo servidor.
 */
export function answerXp(correct: boolean, mode?: string): number {
  if (!correct) return 0;
  return mode === "review" ? GAMIFICATION.xp.reviewCorrect : GAMIFICATION.xp.exercise;
}

/**
 * Bônus de conclusão (lição, checkpoint e lição perfeita): só na primeira vez
 * em que a atividade é aprovada. Repetir uma atividade já aprovada rende
 * apenas o XP das respostas corretas.
 */
export function completionBonusXp(input: {
  checkpoint: boolean;
  passed: boolean;
  perfect: boolean;
  alreadyPassed: boolean;
}): number {
  if (!input.passed || input.alreadyPassed) return 0;
  if (input.checkpoint) return GAMIFICATION.xp.checkpoint;
  return GAMIFICATION.xp.lesson + (input.perfect ? GAMIFICATION.xp.perfectLesson : 0);
}

/** XP total de uma atividade aprovada: respostas corretas + bônus da primeira aprovação. */
export function calculateLessonXp(
  correctAnswers: number,
  perfect: boolean,
  checkpoint = false,
  options: { alreadyPassed?: boolean } = {}
): number {
  return correctAnswers * GAMIFICATION.xp.exercise + completionBonusXp({
    checkpoint,
    passed: true,
    perfect,
    alreadyPassed: Boolean(options.alreadyPassed)
  });
}
