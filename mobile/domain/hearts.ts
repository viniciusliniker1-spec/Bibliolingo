/** Regras de corações: sem corações, a pessoa revisa (só o que errou) ou espera um coração voltar a cada 5 minutos. */

export interface HeartsProgress {
  hearts: number;
  settings: { heartsEnabled: boolean; maxHearts: number };
  attempts: readonly { questionId: string; mode: string; correct: boolean }[];
}

/** Percursos em que errar não custa corações também não são bloqueados. */
export const HEART_FREE_KINDS: ReadonlySet<string> = new Set(["formation"]);

export function isOutOfHearts(progress: HeartsProgress, kind = "bible") {
  return progress.settings.heartsEnabled && progress.hearts <= 0 && !HEART_FREE_KINDS.has(kind);
}

/** Um coração volta a cada 5 minutos quando a revisão não basta para enchê-los. */
export const HEART_REGEN_MS = 5 * 60 * 1000;

export function heartsToFull(progress: HeartsProgress) {
  return Math.max(0, progress.settings.maxHearts - progress.hearts);
}

/** Há revisões pendentes suficientes para encher os corações que faltam? Então o caminho é revisar, sem espera. */
export function hasEnoughReviews(pendingReviews: number, hearts: number, maxHearts: number) {
  return pendingReviews >= Math.max(1, maxHearts - hearts);
}

/** Âncora do relógio: quando começou a contagem do próximo coração (guardada só neste aparelho). */
export interface HeartTimer { startedAt: number }

export interface HeartTimerInput {
  hearts: number;
  maxHearts: number;
  enabled: boolean;
  pendingReviews: number;
  timer?: HeartTimer;
  now: number;
}

export interface HeartTimerResult {
  /** Corações a devolver agora. */
  gained: number;
  timer?: HeartTimer;
  /** Quanto falta para o próximo coração (ms), quando o relógio está contando. */
  nextInMs?: number;
}

/**
 * Relógio dos corações. Começa quando os corações zeram e só vale se não houver revisões suficientes para
 * enchê-los (senão o caminho é revisar). Depois de iniciado, devolve 1 coração a cada 5 minutos até encher.
 */
export function stepHeartTimer({ hearts, maxHearts, enabled, pendingReviews, timer, now }: HeartTimerInput): HeartTimerResult {
  if (!enabled || hearts >= maxHearts) return { gained: 0 };
  if (hasEnoughReviews(pendingReviews, hearts, maxHearts)) return { gained: 0 };
  // Abaixo do máximo a contagem corre, inclusive com 1 ou 2 corações.
  let current: HeartTimer = timer ?? { startedAt: now };
  // Relógio do aparelho voltou atrás: recomeça a contagem em vez de travar.
  if (current.startedAt > now) current = { startedAt: now };
  const gained = Math.min(maxHearts - hearts, Math.floor((now - current.startedAt) / HEART_REGEN_MS));
  if (hearts + gained >= maxHearts) return { gained };
  const next = { startedAt: current.startedAt + gained * HEART_REGEN_MS };
  return { gained, timer: next, nextInMs: Math.max(0, next.startedAt + HEART_REGEN_MS - now) };
}

export function formatCountdown(ms: number) {
  const total = Math.max(0, Math.ceil(ms / 1000));
  return `${Math.floor(total / 60)}:${String(total % 60).padStart(2, "0")}`;
}
