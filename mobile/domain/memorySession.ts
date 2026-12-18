import { toLocalDateKey } from "../../src/domain/streak";
import { stableHash } from "./lessonPlan";

/** Quantos versículos entram numa sessão de revisão, e se a ordem é embaralhada. */
export const SESSION_LIMITS = [5, 10, 20, 50, "all"] as const;
export type SessionLimit = (typeof SESSION_LIMITS)[number];

export interface MemoryPrefs { limit: SessionLimit; shuffle: boolean }

/** O que o app sempre fez: 5 por vez, na ordem em que estão guardados. */
export const DEFAULT_MEMORY_PREFS: MemoryPrefs = { limit: 5, shuffle: false };

export function normalizeMemoryPrefs(raw: unknown): MemoryPrefs {
  const value = (raw && typeof raw === "object" ? raw : {}) as Partial<MemoryPrefs>;
  const limit = SESSION_LIMITS.find((item) => item === value.limit) ?? DEFAULT_MEMORY_PREFS.limit;
  return { limit, shuffle: value.shuffle === true };
}

/**
 * Monta a fila da sessão. Embaralhar evita decorar a posição dos versículos e, com limite, muda
 * quais entram. O embaralhamento é estável para a mesma `seed`, então não "pula" a cada renderização.
 */
export function buildSession<T extends { id: string }>(due: readonly T[], prefs: MemoryPrefs, seed: string): T[] {
  const ordered = prefs.shuffle ? [...due].sort((a, b) => stableHash(seed + a.id) - stableHash(seed + b.id)) : [...due];
  return prefs.limit === "all" ? ordered : ordered.slice(0, prefs.limit);
}

export interface ForecastDay { date: string; count: number }

function addDaysKey(dayKey: string, days: number) {
  const [year, month, day] = dayKey.split("-").map(Number);
  return toLocalDateKey(new Date(year, month - 1, day + days));
}

/**
 * Quantas revisões vencem em cada um dos próximos `days` dias, a partir de `today`.
 * O que já está atrasado conta em hoje; o que vence depois da janela não entra.
 */
export function reviewForecast(dueDates: readonly string[], today: string, days = 28): ForecastDay[] {
  const counts = new Map<string, number>();
  for (const due of dueDates) {
    const key = due <= today ? today : due;
    counts.set(key, (counts.get(key) ?? 0) + 1);
  }
  return Array.from({ length: days }, (_, offset) => {
    const date = addDaysKey(today, offset);
    return { date, count: counts.get(date) ?? 0 };
  });
}
