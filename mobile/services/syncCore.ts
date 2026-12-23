import type { SyncConnectionState, SyncEvent } from "../../src/sync/types";

const REWARDABLE_EVENT_TYPES = new Set<SyncEvent["eventType"]>([
  "lesson.completed",
  "checkpoint.completed",
  "achievement.unlocked"
]);

export function isRewardableSyncEvent(eventType: SyncEvent["eventType"]) {
  return REWARDABLE_EVENT_TYPES.has(eventType);
}

export function classifySyncFailure(error: unknown): SyncConnectionState {
  const message = error instanceof Error ? error.message : String(error ?? "");
  return error instanceof TypeError
    || /network request failed|failed to fetch|networkerror|internet|connection aborted/i.test(message)
    ? "offline"
    : "error";
}

export function syncFailureMessage(error: unknown) {
  if (classifySyncFailure(error) === "offline") {
    return "Sem conexão. O progresso permanece salvo neste aparelho e será sincronizado automaticamente.";
  }
  return error instanceof Error && error.message
    ? error.message
    : "O servidor recusou a sincronização. Seus dados locais foram preservados.";
}

/** Máximo de respostas soltas esperando envio; passou disso, as mais antigas saem (as conclusões nunca saem). */
export const MAX_PENDING_ANSWER_EVENTS = 1500;

/**
 * Mantém a fila de envio pequena. O servidor só precisa da última "sessão ativa" (cada evento já traz
 * todas as respostas até ali), então as anteriores são substituídas. Sem isso, quem ficava sem conseguir
 * sincronizar acumulava milhares de eventos: cada resposta lia e gravava a fila inteira e o app ficava lento.
 */
export function compactPendingEvents(events: SyncEvent[]): SyncEvent[] {
  let lastSession = -1;
  events.forEach((event, index) => { if (event.eventType === "active_session.updated") lastSession = index; });
  let kept = events.filter((event, index) => event.eventType !== "active_session.updated" || index === lastSession);
  let excess = kept.filter((event) => event.eventType === "answer.recorded").length - MAX_PENDING_ANSWER_EVENTS;
  if (excess > 0) {
    kept = kept.filter((event) => !(event.eventType === "answer.recorded" && excess-- > 0));
  }
  return kept;
}

/**
 * O progresso local só é enviado como "importação" uma vez por dia. Baús e devocional somam XP que o
 * servidor não conhece, então comparar só o XP faria o app importar de novo a cada sincronização, sem parar.
 */
export function needsLegacyImport(input: { localXp: number; remoteXp: number; localOnlyCount: number; importedOn?: string; today: string }) {
  if (input.importedOn === input.today) return false;
  return input.localXp > input.remoteXp || input.localOnlyCount > 0;
}
