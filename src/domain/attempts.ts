import type { QuestionAttempt } from "../types/progress";

/**
 * Limite do histórico local de respostas. Os leitores (domínio, maestria,
 * recomendações adaptativas, missões, metas, conquistas de sequência) olham
 * janelas recentes ou contam no máximo 100 acertos seguidos, então guardar as
 * 500 respostas mais recentes preserva o comportamento sem crescer para sempre.
 * A repetição espaçada vive em `reviewItems`, que não é afetado.
 */
export const MAX_STORED_ATTEMPTS = 500;

export function capAttempts(attempts: QuestionAttempt[], limit = MAX_STORED_ATTEMPTS): QuestionAttempt[] {
  if (attempts.length <= limit) return attempts;
  const ordered = attempts
    .map((attempt, index) => ({ attempt, index }))
    .sort((a, b) => a.attempt.answeredAt.localeCompare(b.attempt.answeredAt) || a.index - b.index)
    .map((item) => item.attempt);
  return ordered.slice(-limit);
}
