import { openDB, type DBSchema, type IDBPDatabase } from "idb";
import { GUEST_OWNER_KEY } from "../sync/ownership";
import type { AppState } from "../types/progress";
import { migrateState } from "./migrations";

/**
 * Chave da versão antiga: um único progresso para qualquer pessoa que usasse
 * o aparelho. Hoje cada dono (conta ou convidado) tem o seu registro.
 */
const LEGACY_KEY = "current";

interface OwnedStateRecord {
  ownerKey: string;
  state: unknown;
}

interface BibliolingoDB extends DBSchema {
  appState: {
    key: string;
    value: unknown;
  };
}

let databasePromise: Promise<IDBPDatabase<BibliolingoDB>> | undefined;
/** Contas excluídas nesta sessão: um salvamento atrasado não recria os dados. */
const deletedOwners = new Set<string>();

function database() {
  if (!databasePromise) {
    databasePromise = openDB<BibliolingoDB>("bibliolingo", 1, {
      upgrade(db) {
        if (!db.objectStoreNames.contains("appState")) {
          db.createObjectStore("appState");
        }
      }
    });
  }
  return databasePromise;
}

function stateKey(ownerKey: string) {
  return `owner:${ownerKey}`;
}

function isOwnedRecord(value: unknown): value is OwnedStateRecord {
  return Boolean(value && typeof value === "object" && typeof (value as OwnedStateRecord).ownerKey === "string"
    && "state" in (value as object));
}

/**
 * Carrega o progresso local de um dono. Na primeira abertura depois da
 * atualização, o registro antigo é adotado por quem estiver usando o aparelho.
 */
export async function loadState(ownerKey = GUEST_OWNER_KEY): Promise<AppState | undefined> {
  if (deletedOwners.has(ownerKey)) return undefined;
  const db = await database();
  const stored = await db.get("appState", stateKey(ownerKey));
  if (isOwnedRecord(stored)) {
    return stored.ownerKey === ownerKey ? migrateState(stored.state) : undefined;
  }
  const legacy = await db.get("appState", LEGACY_KEY);
  if (legacy === undefined) return undefined;
  const migrated = migrateState(legacy);
  const transaction = db.transaction("appState", "readwrite");
  if (migrated) await transaction.store.put({ ownerKey, state: migrated } satisfies OwnedStateRecord, stateKey(ownerKey));
  await transaction.store.delete(LEGACY_KEY);
  await transaction.done;
  return migrated;
}

export async function hasStoredState(ownerKey: string): Promise<boolean> {
  if (deletedOwners.has(ownerKey)) return false;
  const db = await database();
  return isOwnedRecord(await db.get("appState", stateKey(ownerKey)));
}

export async function saveState(state: AppState, ownerKey = GUEST_OWNER_KEY): Promise<void> {
  if (deletedOwners.has(ownerKey)) return;
  const db = await database();
  const transaction = db.transaction("appState", "readwrite");
  await transaction.store.put({ ownerKey, state } satisfies OwnedStateRecord, stateKey(ownerKey));
  await transaction.done;
}

export async function replaceState(state: AppState, ownerKey = GUEST_OWNER_KEY): Promise<void> {
  await saveState(state, ownerKey);
}

/** Exclusão de conta: remove o progresso local dessa conta neste aparelho. */
export async function deleteState(ownerKey: string): Promise<void> {
  deletedOwners.add(ownerKey);
  const db = await database();
  await db.delete("appState", stateKey(ownerKey));
}
