import AsyncStorage from "@react-native-async-storage/async-storage";
import { Platform } from "react-native";
import * as Notifications from "expo-notifications";
import { HEART_REGEN_MS, type HeartTimer } from "../domain/hearts";

const KEY = "@bibliolingo/heart-notification/v1";
const CHANNEL_ID = "study-reminders";

export async function cancelHeartFullNotification() {
  try {
    const id = await AsyncStorage.getItem(KEY);
    if (id) await Notifications.cancelScheduledNotificationAsync(id);
    await AsyncStorage.removeItem(KEY);
  } catch {
    // Sem agendamento anterior, nada a cancelar.
  }
}

/**
 * Agenda o aviso "corações encheram" no momento em que a contagem termina.
 * Só agenda se a contagem já estiver correndo (sem ela, as revisões bastam e não há data).
 */
export async function armHeartFullNotification(input: {
  hearts: number; maxHearts: number; heartsEnabled: boolean; timer: HeartTimer | undefined; now?: number;
}) {
  await cancelHeartFullNotification();
  const { hearts, maxHearts, heartsEnabled, timer } = input;
  if (!heartsEnabled || !timer || hearts >= maxHearts) return;
  const fullAt = timer.startedAt + (maxHearts - hearts) * HEART_REGEN_MS;
  if (fullAt <= (input.now ?? Date.now())) return;
  try {
    const permission = await Notifications.getPermissionsAsync();
    if (!permission.granted) return;
    if (Platform.OS === "android") {
      await Notifications.setNotificationChannelAsync(CHANNEL_ID, {
        name: "Lembrete de estudo",
        importance: Notifications.AndroidImportance.DEFAULT
      });
    }
    const id = await Notifications.scheduleNotificationAsync({
      content: {
        title: "Seus corações encheram",
        body: "Volte para estudar com a Lumi.",
        sound: false,
        color: "#21A675",
        data: { route: "/", category: "hearts", kind: "hearts-full" }
      },
      trigger: {
        type: Notifications.SchedulableTriggerInputTypes.DATE,
        date: new Date(fullAt),
        channelId: Platform.OS === "android" ? CHANNEL_ID : undefined
      }
    });
    await AsyncStorage.setItem(KEY, id);
  } catch {
    // Sem permissão ou sem agendamento, o app segue funcionando normalmente.
  }
}
