import type { SyncEvent } from "./types";

/**
 * Cada conta tem seu próprio balde local de progresso e de fila. O convidado
 * (sem conta) usa o balde "guest". Ao entrar numa conta, o balde do convidado
 * é reivindicado por ela (mesclagem convidado -> primeira entrada) e zerado;
 * o progresso de outra conta nunca é carregado nem enviado.
 */
export const GUEST_OWNER_KEY = "guest";

export function ownerKeyFor(userId?: string | null): string {
  return userId ? `user:${userId}` : GUEST_OWNER_KEY;
}

export function userIdFromOwnerKey(ownerKey: string): string | undefined {
  return ownerKey.startsWith("user:") ? ownerKey.slice("user:".length) : undefined;
}

/** Eventos de convidado (sem dono) passam a pertencer à conta que entrou. */
export function claimGuestEvents(events: readonly SyncEvent[], userId: string): SyncEvent[] {
  return events
    .filter((event) => !event.ownerId)
    .map((event) => ({ ...event, ownerId: userId }));
}

/** Carimba eventos antigos (sem dono) que já estavam no balde de uma conta. */
export function stampOwner(events: readonly SyncEvent[], userId: string): SyncEvent[] {
  return events.map((event) => event.ownerId ? event : { ...event, ownerId: userId });
}

export function appendUniqueEvents(queue: readonly SyncEvent[], incoming: readonly SyncEvent[]): SyncEvent[] {
  const known = new Set(queue.map((event) => event.eventId));
  return [...queue, ...incoming.filter((event) => !known.has(event.eventId))];
}

export type OwnerTransition =
  | { kind: "none" }
  /** Convidado entrou numa conta: o progresso do convidado vai para ela. */
  | { kind: "claim-guest"; userId: string }
  /** Troca entre contas ou saída: carrega o balde do novo dono, sem herdar nada. */
  | { kind: "switch" };

export function planOwnerTransition(fromOwnerKey: string, toOwnerKey: string): OwnerTransition {
  if (fromOwnerKey === toOwnerKey) return { kind: "none" };
  const userId = userIdFromOwnerKey(toOwnerKey);
  if (fromOwnerKey === GUEST_OWNER_KEY && userId) return { kind: "claim-guest", userId };
  return { kind: "switch" };
}
