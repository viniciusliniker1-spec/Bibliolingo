import { useEffect, useState, useSyncExternalStore } from "react";
import { HEART_REGEN_MS } from "../domain/hearts";
import { getHeartTimer, subscribeHeartTimer } from "../services/heartTimerStore";

/** Tempo restante até o próximo coração (ms), atualizado a cada segundo; undefined se o relógio não está contando. */
export function useHeartTimer() {
  const timer = useSyncExternalStore(subscribeHeartTimer, getHeartTimer, getHeartTimer);
  const [now, setNow] = useState(() => Date.now());
  useEffect(() => {
    if (!timer) return;
    setNow(Date.now());
    const id = setInterval(() => setNow(Date.now()), 1000);
    return () => clearInterval(id);
  }, [timer]);
  return timer ? { nextInMs: Math.max(0, timer.startedAt + HEART_REGEN_MS - now) } : { nextInMs: undefined };
}
