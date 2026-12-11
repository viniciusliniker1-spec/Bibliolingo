import AsyncStorage from "@react-native-async-storage/async-storage";
import { createInitialProgress } from "../domain/progress";
import type { ActiveLessonSession, MobileProgress } from "../types/progress";

const STORAGE_KEY = "@bibliolingo/mobile-progress/v1";

function isStringArray(value: unknown): value is string[] {
  return Array.isArray(value) && value.every((item) => typeof item === "string");
}

function normalizeActiveLesson(value: unknown): ActiveLessonSession | undefined {
  if (!value || typeof value !== "object") return undefined;
  const session = value as Partial<ActiveLessonSession>;
  if (
    typeof session.activityId !== "string"
    || typeof session.stepIndex !== "number"
    || typeof session.correct !== "number"
    || typeof session.incorrect !== "number"
    || !isStringArray(session.answeredQuestionIds)
    || typeof session.startedAt !== "string"
  ) {
    return undefined;
  }
  const answers = session.answers && typeof session.answers === "object"
    ? Object.fromEntries(
      Object.entries(session.answers).filter((entry): entry is [string, boolean] => typeof entry[1] === "boolean")
    )
    : {};
  return { ...session, answers } as ActiveLessonSession;
}

export function normalizeProgress(value: unknown): MobileProgress {
  const fallback = createInitialProgress();
  if (!value || typeof value !== "object") return fallback;
  const candidate = value as Partial<MobileProgress>;
  if (
    candidate.schemaVersion !== 1 ||
    typeof candidate.xp !== "number" ||
    typeof candidate.streak !== "number" ||
    typeof candidate.bestStreak !== "number" ||
    !isStringArray(candidate.completedLessonIds) ||
    !isStringArray(candidate.completedCheckpointIds) ||
    !isStringArray(candidate.perfectLessonIds) ||
    !isStringArray(candidate.incorrectQuestionIds)
  ) {
    return fallback;
  }
  return {
    ...fallback,
    ...candidate,
    activeLesson: normalizeActiveLesson(candidate.activeLesson)
  };
}

/** Chave da versão antiga: um único progresso para qualquer pessoa no aparelho. */
const LEGACY_STORAGE_KEY = STORAGE_KEY;
const deletedOwners = new Set<string>();

function ownerStorageKey(ownerKey: string) {
  return `@bibliolingo/mobile-progress/v2/${ownerKey}`;
}

/**
 * Progresso local de um dono (conta ou convidado), carimbado com o dono.
 * Na primeira abertura depois da atualização, o registro antigo é adotado por
 * quem estiver usando o aparelho.
 */
export async function loadOwnerProgress(ownerKey: string): Promise<MobileProgress | undefined> {
  if (deletedOwners.has(ownerKey)) return undefined;
  try {
    const raw = await AsyncStorage.getItem(ownerStorageKey(ownerKey));
    if (raw) {
      const record = JSON.parse(raw) as { ownerKey?: string; progress?: unknown };
      return record.ownerKey === ownerKey ? normalizeProgress(record.progress) : undefined;
    }
    const legacy = await AsyncStorage.getItem(LEGACY_STORAGE_KEY);
    if (!legacy) return undefined;
    const adopted = normalizeProgress(JSON.parse(legacy));
    await AsyncStorage.setItem(ownerStorageKey(ownerKey), JSON.stringify({ ownerKey, progress: adopted }));
    await AsyncStorage.removeItem(LEGACY_STORAGE_KEY);
    return adopted;
  } catch {
    return undefined;
  }
}

export async function saveOwnerProgress(progress: MobileProgress, ownerKey: string): Promise<void> {
  if (deletedOwners.has(ownerKey)) return;
  await AsyncStorage.setItem(ownerStorageKey(ownerKey), JSON.stringify({ ownerKey, progress }));
}

/** Exclusão de conta: apaga o progresso local dessa conta. */
export async function deleteOwnerProgress(ownerKey: string): Promise<void> {
  deletedOwners.add(ownerKey);
  await AsyncStorage.removeItem(ownerStorageKey(ownerKey));
}
