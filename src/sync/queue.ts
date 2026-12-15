import { markSyncAttempt } from "./engine";
import { classifySyncFailure } from "./errors";
import type { DeadLetterEvent, SyncEvent } from "./types";

/**
 * Serializa operações assíncronas (leitura + escrita) sobre o mesmo
 * armazenamento. Toda escrita na fila passa por aqui, então enfileirar um
 * evento enquanto outro está sendo enviado nunca usa uma cópia velha da fila.
 */
export function createOperationQueue() {
  let chain: Promise<unknown> = Promise.resolve();
  return function run<T>(operation: () => Promise<T>): Promise<T> {
    const next = chain.then(operation, operation);
    chain = next.catch(() => undefined);
    return next;
  };
}

export interface QueueShape {
  pendingEvents: SyncEvent[];
  deadLetterEvents?: DeadLetterEvent[];
}

export const MAX_DEAD_LETTER_EVENTS = 200;

export function belongsToOwner(event: SyncEvent, ownerId: string) {
  return event.ownerId === ownerId;
}

export function moveToDeadLetter<M extends QueueShape>(
  metadata: M,
  event: SyncEvent,
  reason: string,
  now = new Date()
): M {
  return {
    ...metadata,
    pendingEvents: metadata.pendingEvents.filter((item) => item.eventId !== event.eventId),
    deadLetterEvents: [
      ...(metadata.deadLetterEvents ?? []).filter((item) => item.event.eventId !== event.eventId),
      { event: { ...event, attempts: event.attempts + 1 }, reason, rejectedAt: now.toISOString() }
    ].slice(-MAX_DEAD_LETTER_EVENTS)
  };
}

export class SyncAuthError extends Error {
  constructor(message = "A sessão expirou. Entre novamente para sincronizar.") {
    super(message);
    this.name = "SyncAuthError";
  }
}

export interface SendConfirmation {
  server_sequence?: number | null;
}

export interface DrainOptions<M extends QueueShape> {
  /** Dono (user id) da sessão que está enviando. Só eventos dele saem. */
  ownerId: string;
  read: () => Promise<M>;
  update: (mutator: (current: M) => M) => Promise<M>;
  send: (event: SyncEvent) => Promise<SendConfirmation>;
  /** Atualiza cursor/metadata depois que o servidor confirmou o evento. */
  onSent?: (metadata: M, event: SyncEvent, confirmation: SendConfirmation) => M;
  /** Renova o token; devolve true se há um token novo para tentar de novo. */
  refreshAuth?: () => Promise<boolean>;
  now?: () => Date;
  maxEvents?: number;
}

export interface DrainResult {
  sent: number;
  rejected: number;
}

/**
 * Envia os eventos pendentes do dono, um por vez. Depois de cada envio a fila
 * é relida do armazenamento e só o evento confirmado sai dela, então eventos
 * enfileirados durante o envio sobrevivem e entram na mesma rodada.
 */
export async function drainSyncQueue<M extends QueueShape>(options: DrainOptions<M>): Promise<DrainResult> {
  const now = options.now ?? (() => new Date());
  const limit = options.maxEvents ?? 10_000;
  let sent = 0;
  let rejected = 0;
  let refreshedSinceLastSuccess = false;

  for (let iteration = 0; iteration < limit; iteration += 1) {
    const current = await options.read();
    const event = current.pendingEvents.find((item) => belongsToOwner(item, options.ownerId));
    if (!event) break;
    try {
      const confirmation = await options.send(event);
      await options.update((latest) => {
        const without = {
          ...latest,
          pendingEvents: latest.pendingEvents.filter((item) => item.eventId !== event.eventId)
        };
        return options.onSent ? options.onSent(without, event, confirmation) : without;
      });
      sent += 1;
      refreshedSinceLastSuccess = false;
    } catch (error) {
      const kind = classifySyncFailure(error);
      if (kind === "auth") {
        if (!refreshedSinceLastSuccess && options.refreshAuth && await options.refreshAuth()) {
          refreshedSinceLastSuccess = true;
          continue;
        }
        throw new SyncAuthError();
      }
      if (kind === "rejected") {
        const reason = error instanceof Error ? error.message : "Evento recusado pelo servidor.";
        await options.update((latest) => latest.pendingEvents.some((item) => item.eventId === event.eventId)
          ? moveToDeadLetter(latest, event, reason, now())
          : latest);
        rejected += 1;
        continue;
      }
      await options.update((latest) => ({
        ...latest,
        pendingEvents: markSyncAttempt(latest.pendingEvents, event.eventId)
      }));
      throw error;
    }
  }
  return { sent, rejected };
}
