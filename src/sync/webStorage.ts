import { openDB } from "idb";
import { appendUniqueEvents, claimGuestEvents, GUEST_OWNER_KEY, stampOwner, userIdFromOwnerKey } from "./ownership";
import { createOperationQueue } from "./queue";
import type { SyncMetadata } from "./types";

const DATABASE = "bibliolingo-sync";
const STORE = "metadata";
/** Chave da versão antiga: uma única fila para qualquer pessoa no aparelho. */
const LEGACY_METADATA_KEY = "current";
const DEVICE_KEY = "device";

const initial: SyncMetadata = {
  cursor: { lastServerSequence: 0 },
  pendingEvents: [],
  status: "local-only"
};

function metadataKey(ownerKey: string) {
  return `sync:${ownerKey}`;
}

async function database() {
  return openDB(DATABASE, 1, {
    upgrade(db) {
      if (!db.objectStoreNames.contains(STORE)) db.createObjectStore(STORE);
    }
  });
}

/**
 * Toda leitura/escrita da fila passa por esta fila de operações, então um
 * evento enfileirado enquanto outro é enviado nunca é sobrescrito.
 */
const runSerialized = createOperationQueue();
/** Contas excluídas nesta sessão: nenhuma escrita atrasada as recria. */
const deletedOwners = new Set<string>();

function normalize(value: SyncMetadata | undefined): SyncMetadata {
  if (!value) return { ...initial, pendingEvents: [] };
  return {
    ...initial,
    ...value,
    pendingEvents: Array.isArray(value.pendingEvents) ? value.pendingEvents : [],
    deadLetterEvents: Array.isArray(value.deadLetterEvents) ? value.deadLetterEvents : undefined
  };
}

async function loadUnlocked(ownerKey: string): Promise<SyncMetadata> {
  const db = await database();
  if (deletedOwners.has(ownerKey)) return normalize(undefined);
  const stored = await db.get(STORE, metadataKey(ownerKey)) as SyncMetadata | undefined;
  const legacy = await db.get(STORE, LEGACY_METADATA_KEY) as SyncMetadata | undefined;
  if (!legacy) return normalize(stored);
  // Migração: a fila antiga pertence a quem estava usando o aparelho quando a
  // versão nova abriu pela primeira vez (a conta ativa ou o convidado).
  const userId = userIdFromOwnerKey(ownerKey);
  const base = normalize(stored);
  const legacyEvents = normalize(legacy).pendingEvents;
  const adopted: SyncMetadata = {
    ...base,
    cursor: stored ? base.cursor : normalize(legacy).cursor,
    pendingEvents: appendUniqueEvents(
      base.pendingEvents,
      userId ? stampOwner(legacyEvents, userId) : legacyEvents
    )
  };
  const transaction = db.transaction(STORE, "readwrite");
  await transaction.store.put(adopted, metadataKey(ownerKey));
  await transaction.store.delete(LEGACY_METADATA_KEY);
  await transaction.done;
  return adopted;
}

export function readSyncMetadata(ownerKey: string): Promise<SyncMetadata> {
  return runSerialized(() => loadUnlocked(ownerKey));
}

export function updateSyncMetadata(
  ownerKey: string,
  mutator: (current: SyncMetadata) => SyncMetadata
): Promise<SyncMetadata> {
  return runSerialized(async () => {
    const next = mutator(await loadUnlocked(ownerKey));
    if (deletedOwners.has(ownerKey)) return next;
    await (await database()).put(STORE, next, metadataKey(ownerKey));
    return next;
  });
}

/**
 * Convidado -> primeira entrada: os eventos do convidado passam para a fila da
 * conta (com dono carimbado) e a fila do convidado fica vazia, para que outra
 * pessoa que entre depois não os envie de novo.
 */
export function claimGuestSyncQueue(userId: string): Promise<SyncMetadata> {
  return runSerialized(async () => {
    const guest = await loadUnlocked(GUEST_OWNER_KEY);
    const ownerKey = `user:${userId}`;
    const target = await loadUnlocked(ownerKey);
    const next: SyncMetadata = {
      ...target,
      pendingEvents: appendUniqueEvents(target.pendingEvents, claimGuestEvents(guest.pendingEvents, userId))
    };
    const db = await database();
    const transaction = db.transaction(STORE, "readwrite");
    await transaction.store.put(next, metadataKey(ownerKey));
    await transaction.store.put({ ...guest, pendingEvents: [] }, metadataKey(GUEST_OWNER_KEY));
    await transaction.done;
    return next;
  });
}

/** Exclusão de conta: apaga a fila local daquela conta. */
export function deleteSyncMetadata(ownerKey: string): Promise<void> {
  deletedOwners.add(ownerKey);
  return runSerialized(async () => {
    await (await database()).delete(STORE, metadataKey(ownerKey));
  });
}

export async function getWebDeviceId() {
  const db = await database();
  const existing = await db.get(STORE, DEVICE_KEY) as string | undefined;
  if (existing) return existing;
  const next = globalThis.crypto?.randomUUID?.()
    ?? "xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx".replace(/[xy]/g, (token) => {
      const random = Math.floor(Math.random() * 16);
      return (token === "x" ? random : (random & 0x3) | 0x8).toString(16);
    });
  await db.put(STORE, next, DEVICE_KEY);
  return next;
}
