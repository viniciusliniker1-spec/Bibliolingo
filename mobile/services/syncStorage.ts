import AsyncStorage from "@react-native-async-storage/async-storage";
import {
  appendUniqueEvents,
  claimGuestEvents,
  GUEST_OWNER_KEY,
  stampOwner,
  userIdFromOwnerKey
} from "../../src/sync/ownership";
import { createOperationQueue } from "../../src/sync/queue";
import type { DeadLetterEvent, SyncEvent } from "../../src/sync/types";

/** Chave da versão antiga: uma única fila para qualquer pessoa no aparelho. */
const LEGACY_METADATA_KEY = "@bibliolingo/sync-metadata/v1";
const DEVICE_KEY = "@bibliolingo/device-id/v1";

export interface MobileSyncMetadata {
  pendingEvents: SyncEvent[];
  deadLetterEvents?: DeadLetterEvent[];
  lastServerSequence: number;
  lastSyncedAt?: string;
  /** Quando o progresso local já foi enviado como importação; evita pedir de novo. */
  legacyImportedAt?: string;
}

const initial: MobileSyncMetadata = { pendingEvents: [], lastServerSequence: 0 };

function metadataKey(ownerKey: string) {
  return `@bibliolingo/sync-metadata/v2/${ownerKey}`;
}

/** Toda leitura e escrita da fila é serializada: nada é sobrescrito com cópia velha. */
const runSerialized = createOperationQueue();
const deletedOwners = new Set<string>();

function parse(raw: string | null): MobileSyncMetadata | undefined {
  if (!raw) return undefined;
  try {
    const value = JSON.parse(raw) as Partial<MobileSyncMetadata>;
    return {
      ...initial,
      ...value,
      pendingEvents: Array.isArray(value.pendingEvents) ? value.pendingEvents : []
    };
  } catch {
    return undefined;
  }
}

async function loadUnlocked(ownerKey: string): Promise<MobileSyncMetadata> {
  if (deletedOwners.has(ownerKey)) return { ...initial, pendingEvents: [] };
  const stored = parse(await AsyncStorage.getItem(metadataKey(ownerKey)));
  const legacy = parse(await AsyncStorage.getItem(LEGACY_METADATA_KEY));
  if (!legacy) return stored ?? { ...initial, pendingEvents: [] };
  // Migração: a fila antiga pertence a quem usa o aparelho ao abrir a versão nova.
  const userId = userIdFromOwnerKey(ownerKey);
  const base = stored ?? { ...legacy, pendingEvents: [] };
  const adopted: MobileSyncMetadata = {
    ...base,
    pendingEvents: appendUniqueEvents(
      base.pendingEvents,
      userId ? stampOwner(legacy.pendingEvents, userId) : legacy.pendingEvents
    )
  };
  await AsyncStorage.setItem(metadataKey(ownerKey), JSON.stringify(adopted));
  await AsyncStorage.removeItem(LEGACY_METADATA_KEY);
  return adopted;
}

export function readMobileSyncMetadata(ownerKey: string): Promise<MobileSyncMetadata> {
  return runSerialized(() => loadUnlocked(ownerKey));
}

export function updateMobileSyncMetadata(
  ownerKey: string,
  mutator: (current: MobileSyncMetadata) => MobileSyncMetadata
): Promise<MobileSyncMetadata> {
  return runSerialized(async () => {
    const next = mutator(await loadUnlocked(ownerKey));
    if (!deletedOwners.has(ownerKey)) await AsyncStorage.setItem(metadataKey(ownerKey), JSON.stringify(next));
    return next;
  });
}

/** Convidado -> conta: a fila do convidado passa para a conta e fica vazia. */
export function claimGuestMobileSyncQueue(userId: string): Promise<void> {
  return runSerialized(async () => {
    const guest = await loadUnlocked(GUEST_OWNER_KEY);
    const ownerKey = `user:${userId}`;
    const target = await loadUnlocked(ownerKey);
    await AsyncStorage.setItem(metadataKey(ownerKey), JSON.stringify({
      ...target,
      pendingEvents: appendUniqueEvents(target.pendingEvents, claimGuestEvents(guest.pendingEvents, userId))
    }));
    await AsyncStorage.setItem(metadataKey(GUEST_OWNER_KEY), JSON.stringify({ ...guest, pendingEvents: [] }));
  });
}

/** Exclusão de conta: apaga a fila local dessa conta. */
export function deleteMobileSyncMetadata(ownerKey: string): Promise<void> {
  deletedOwners.add(ownerKey);
  return runSerialized(async () => {
    await AsyncStorage.removeItem(metadataKey(ownerKey));
  });
}

export async function getMobileDeviceId() {
  const existing = await AsyncStorage.getItem(DEVICE_KEY);
  if (existing) return existing;
  const next = globalThis.crypto?.randomUUID?.()
    ?? "xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx".replace(/[xy]/g, (token) => {
      const random = Math.floor(Math.random() * 16);
      return (token === "x" ? random : (random & 0x3) | 0x8).toString(16);
    });
  await AsyncStorage.setItem(DEVICE_KEY, next);
  return next;
}
