import { describe, expect, it } from "vitest";
import { createSyncEvent } from "./engine";
import { HttpStatusError } from "./errors";
import { createOperationQueue, drainSyncQueue, SyncAuthError } from "./queue";
import type { SyncEvent, SyncMetadata } from "./types";

function memoryStore(initial: SyncMetadata) {
  let stored: SyncMetadata = structuredClone(initial);
  const run = createOperationQueue();
  return {
    read: () => run(async () => structuredClone(stored)),
    update: (mutator: (current: SyncMetadata) => SyncMetadata) => run(async () => {
      stored = mutator(structuredClone(stored));
      return structuredClone(stored);
    }),
    snapshot: () => stored
  };
}

function event(ownerId: string | undefined, activity: string): SyncEvent {
  return createSyncEvent({
    deviceId: "11111111-1111-4111-8111-111111111111",
    platform: "web",
    eventType: "lesson.completed",
    payload: { activity_id: activity, total: 4, correct: 4 },
    ownerId
  });
}

const base = (pendingEvents: SyncEvent[]): SyncMetadata => ({
  cursor: { lastServerSequence: 0 },
  pendingEvents,
  status: "syncing"
});

describe("drenagem da fila de sincronização", () => {
  it("não perde um evento enfileirado enquanto outro está sendo enviado", async () => {
    const first = event("user-a", "l01");
    const late = event("user-a", "l02");
    const store = memoryStore(base([first]));
    const sent: string[] = [];
    let release!: () => void;
    const inFlight = new Promise<void>((resolve) => { release = resolve; });

    const drain = drainSyncQueue({
      ownerId: "user-a",
      read: store.read,
      update: store.update,
      send: async (item) => {
        sent.push(item.eventId);
        if (item.eventId === first.eventId) await inFlight;
        return { server_sequence: sent.length };
      }
    });

    // Enquanto o primeiro envio está em andamento, outro evento entra na fila.
    await new Promise((resolve) => setTimeout(resolve, 0));
    await store.update((current) => ({ ...current, pendingEvents: [...current.pendingEvents, late] }));
    release();

    const result = await drain;
    expect(sent).toEqual([first.eventId, late.eventId]);
    expect(result.sent).toBe(2);
    expect(store.snapshot().pendingEvents).toEqual([]);
  });

  it("mantém o evento novo na fila se o envio dele falhar por rede", async () => {
    const first = event("user-a", "l01");
    const late = event("user-a", "l02");
    const store = memoryStore(base([first]));
    let calls = 0;
    await expect(drainSyncQueue({
      ownerId: "user-a",
      read: store.read,
      update: store.update,
      send: async () => {
        calls += 1;
        if (calls === 1) {
          await store.update((current) => ({ ...current, pendingEvents: [...current.pendingEvents, late] }));
          return { server_sequence: 1 };
        }
        throw new TypeError("Failed to fetch");
      }
    })).rejects.toThrow("Failed to fetch");
    expect(store.snapshot().pendingEvents.map((item) => item.eventId)).toEqual([late.eventId]);
    expect(store.snapshot().pendingEvents[0].attempts).toBe(1);
  });

  it("tira da fila um evento recusado pelo servidor e continua com os outros", async () => {
    const invalid = event("user-a", "l01");
    const valid = event("user-a", "l02");
    const store = memoryStore(base([invalid, valid]));
    const result = await drainSyncQueue({
      ownerId: "user-a",
      read: store.read,
      update: store.update,
      send: async (item) => {
        if (item.eventId === invalid.eventId) throw new HttpStatusError("invalid-completion-event", 400, "P0001");
        return { server_sequence: 2 };
      }
    });
    expect(result).toEqual({ sent: 1, rejected: 1 });
    expect(store.snapshot().pendingEvents).toEqual([]);
    expect(store.snapshot().deadLetterEvents?.map((item) => item.event.eventId)).toEqual([invalid.eventId]);
    expect(store.snapshot().deadLetterEvents?.[0].reason).toBe("invalid-completion-event");
  });

  it("renova o token quando o servidor recusa o acesso e tenta de novo", async () => {
    const item = event("user-a", "l01");
    const store = memoryStore(base([item]));
    let token = "expired";
    let refreshes = 0;
    const result = await drainSyncQueue({
      ownerId: "user-a",
      read: store.read,
      update: store.update,
      send: async () => {
        if (token === "expired") throw new HttpStatusError("JWT expired", 401, "PGRST301");
        return { server_sequence: 1 };
      },
      refreshAuth: async () => {
        refreshes += 1;
        token = "fresh";
        return true;
      }
    });
    expect(refreshes).toBe(1);
    expect(result.sent).toBe(1);
  });

  it("informa sessão expirada (e não 'sem internet') quando a renovação falha", async () => {
    const item = event("user-a", "l01");
    const store = memoryStore(base([item]));
    await expect(drainSyncQueue({
      ownerId: "user-a",
      read: store.read,
      update: store.update,
      send: async () => { throw new HttpStatusError("JWT expired", 401); },
      refreshAuth: async () => false
    })).rejects.toBeInstanceOf(SyncAuthError);
    expect(store.snapshot().pendingEvents).toHaveLength(1);
  });

  it("nunca envia eventos de outra conta ou de convidado com o token da sessão", async () => {
    const own = event("user-b", "l01");
    const foreign = event("user-a", "l02");
    const guest = event(undefined, "l03");
    const store = memoryStore(base([foreign, guest, own]));
    const sent: string[] = [];
    await drainSyncQueue({
      ownerId: "user-b",
      read: store.read,
      update: store.update,
      send: async (item) => { sent.push(item.eventId); return { server_sequence: 1 }; }
    });
    expect(sent).toEqual([own.eventId]);
    expect(store.snapshot().pendingEvents.map((item) => item.eventId)).toEqual([foreign.eventId, guest.eventId]);
  });
});
