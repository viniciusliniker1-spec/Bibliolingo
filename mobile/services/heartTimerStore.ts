import AsyncStorage from "@react-native-async-storage/async-storage";
import type { HeartTimer } from "../domain/hearts";

/**
 * Relógio dos corações: guardado só neste aparelho (não vai para a conta). Os corações em si continuam
 * no progresso; aqui fica apenas a âncora da contagem e quem quiser mostrar o tempo restante.
 */
const KEY = "@bibliolingo/heart-timer/v1";

let current: HeartTimer | undefined;
const listeners = new Set<() => void>();
const emit = () => listeners.forEach((listener) => listener());

export async function loadHeartTimer(): Promise<HeartTimer | undefined> {
  try {
    const parsed: unknown = JSON.parse((await AsyncStorage.getItem(KEY)) ?? "null");
    const startedAt = (parsed as { startedAt?: unknown } | null)?.startedAt;
    current = typeof startedAt === "number" && Number.isFinite(startedAt) ? { startedAt } : undefined;
  } catch {
    current = undefined;
  }
  return current;
}

export function getHeartTimer() {
  return current;
}

export function setHeartTimer(timer: HeartTimer | undefined) {
  if (timer?.startedAt === current?.startedAt) return;
  current = timer;
  void (timer ? AsyncStorage.setItem(KEY, JSON.stringify(timer)) : AsyncStorage.removeItem(KEY)).catch(() => undefined);
  emit();
}

export function subscribeHeartTimer(listener: () => void) {
  listeners.add(listener);
  return () => { listeners.delete(listener); };
}
