import { useEffect, useRef, useSyncExternalStore } from "react";
import { AppState } from "react-native";
import { stepHeartTimer } from "../domain/hearts";
import { useMobileProgress } from "../providers/MobileProgressProvider";
import { armHeartFullNotification } from "../services/heartNotification";
import { getHeartTimer, loadHeartTimer, setHeartTimer, subscribeHeartTimer } from "../services/heartTimerStore";

/**
 * Devolve 1 coração a cada 5 minutos depois que os corações zeram, mas só quando não há revisões
 * suficientes para enchê-los. Corre uma vez só, na raiz do app; as telas só leem o relógio.
 */
export function HeartRegenCoordinator() {
  const { progress, hydrated, regenerateHearts } = useMobileProgress();
  const latest = useRef(progress);
  latest.current = progress;
  const loaded = useRef(false);
  const timer = useSyncExternalStore(subscribeHeartTimer, getHeartTimer, getHeartTimer);

  // Reagenda o aviso "corações encheram" sempre que a contagem ou os corações mudam.
  useEffect(() => {
    if (!hydrated) return;
    void armHeartFullNotification({
      hearts: progress.hearts, maxHearts: progress.settings.maxHearts, heartsEnabled: progress.settings.heartsEnabled, timer
    });
  }, [hydrated, progress.hearts, progress.settings.maxHearts, progress.settings.heartsEnabled, timer]);

  useEffect(() => {
    if (!hydrated) return;
    let active = true;
    const tick = () => {
      if (!active || !loaded.current) return;
      const state = latest.current;
      const result = stepHeartTimer({
        hearts: state.hearts,
        maxHearts: state.settings.maxHearts,
        enabled: state.settings.heartsEnabled,
        timer: getHeartTimer(),
        now: Date.now()
      });
      if (result.gained > 0) regenerateHearts(result.gained);
      setHeartTimer(result.timer);
    };
    void loadHeartTimer().then(() => { loaded.current = true; tick(); });
    const id = setInterval(tick, 1000);
    const sub = AppState.addEventListener("change", (status) => { if (status === "active") tick(); });
    return () => { active = false; clearInterval(id); sub.remove(); };
  }, [hydrated, regenerateHearts]);

  // Um erro ou uma revisão muda os corações: confere na hora, sem esperar o próximo segundo.
  useEffect(() => {
    if (!hydrated || !loaded.current) return;
    const state = progress;
    const result = stepHeartTimer({
      hearts: state.hearts,
      maxHearts: state.settings.maxHearts,
      enabled: state.settings.heartsEnabled,
      timer: getHeartTimer(),
      now: Date.now()
    });
    if (result.gained > 0) regenerateHearts(result.gained);
    setHeartTimer(result.timer);
  }, [hydrated, progress.hearts, progress.reviewItems, regenerateHearts]); // eslint-disable-line react-hooks/exhaustive-deps

  return null;
}
