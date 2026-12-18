import { useEffect, useState, type ComponentType } from "react";
import { Platform } from "react-native";

/**
 * Notification scheduling is intentionally kept away from startup and the
 * learner's first navigation. It remains available after the app is idle.
 */
export function DeferredMobileNotificationCoordinator() {
  const [Coordinator, setCoordinator] = useState<ComponentType | null>(null);

  useEffect(() => {
    // Lembretes locais não existem na web.
    if (Platform.OS === "web") return;
    let active = true;
    const timer = setTimeout(() => {
      void import("./MobileNotificationCoordinator")
        .then((module) => {
          if (active) setCoordinator(() => module.MobileNotificationCoordinator);
        })
        .catch(() => undefined);
    }, 8_000);
    return () => {
      active = false;
      clearTimeout(timer);
    };
  }, []);

  return Coordinator ? <Coordinator /> : null;
}
