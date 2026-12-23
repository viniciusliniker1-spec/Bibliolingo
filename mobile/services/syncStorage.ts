import { probeInfo, probeTime } from "./startupProbe";
import AsyncStorage from "@react-native-async-storage/async-storage";
import type { DeadLetterEvent, SyncEvent } from "../../src/sync/types";
import { scopedStorageKey, storageClaimKey } from "./accountScope";

const METADATA_KEY = "@bibliolingo/sync-metadata/v1";
const DEVICE_KEY = "@bibliolingo/device-id/v1";

export interface MobileSyncMetadata {
  pendingEvents: SyncEvent[];
  /** Eventos que o servidor recusou de vez: saem da fila para não travar os seguintes. */
  deadLetterEvents?: DeadLetterEvent[];
  lastServerSequence: number;
  lastSyncedAt?: string;
  /** Dia (local) em que o progresso local foi enviado como importação; evita repetir sem parar. */
  legacyImportedOn?: string;
}

const initial: MobileSyncMetadata = { pendingEvents: [], lastServerSequence: 0 };

async function readOwnedMetadata(userId?: string) {
  const key = scopedStorageKey(METADATA_KEY, userId);
  const owned = await AsyncStorage.getItem(key);
  if (owned || !userId) return owned;
  const claimedBy = await AsyncStorage.getItem(storageClaimKey(METADATA_KEY));
  if (claimedBy && claimedBy !== userId) return null;
  const legacy = await AsyncStorage.getItem(METADATA_KEY);
  if (!legacy) return null;
  await AsyncStorage.setItem(key, legacy);
  await AsyncStorage.setItem(storageClaimKey(METADATA_KEY), userId);
  return legacy;
}

export async function loadMobileSyncMetadata(userId?: string): Promise<MobileSyncMetadata> {
  try {
    const raw = await readOwnedMetadata(userId);
    probeInfo("fila KB", Math.round((raw?.length ?? 0) / 1024));
    return raw ? { ...initial, ...probeTime("ler fila", () => JSON.parse(raw)) } : { ...initial };
  } catch {
    return { ...initial };
  }
}

export async function saveMobileSyncMetadata(value: MobileSyncMetadata, userId?: string) {
  await AsyncStorage.setItem(scopedStorageKey(METADATA_KEY, userId), probeTime("gravar fila", () => JSON.stringify(value)));
}

/** Exclusão de conta: apaga a fila dessa conta neste aparelho. */
export async function deleteMobileSyncMetadata(userId: string) {
  await AsyncStorage.removeItem(scopedStorageKey(METADATA_KEY, userId));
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
