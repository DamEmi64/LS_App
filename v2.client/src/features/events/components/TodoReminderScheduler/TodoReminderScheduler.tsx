import { useEffect } from "react";
import { App as CapacitorApp } from "@capacitor/app";
import { LocalNotifications } from "@capacitor/local-notifications";
import { isNativeApp } from "@/shared/platform";
import { appStorage } from "@/shared/storage/appStorage";
import i18n from "@/shared/localization/i18n";

const reminderId = 2_000_000_001;
const reminderTimeKey = "todoReminderTime";
const defaultReminderTime = "18:00";

async function scheduleTodoReminder() {
  if (!isNativeApp) return;

  const [hour, minute] = (appStorage.get(reminderTimeKey) ?? defaultReminderTime)
    .split(":")
    .map(Number);
  if (!Number.isInteger(hour) || hour < 0 || hour > 23 || !Number.isInteger(minute) || minute < 0 || minute > 59) {
    return;
  }

  const permission = await LocalNotifications.checkPermissions();
  const granted = permission.display === "granted"
    ? permission
    : await LocalNotifications.requestPermissions();
  if (granted.display !== "granted") return;

  await LocalNotifications.cancel({ notifications: [{ id: reminderId }] });
  await LocalNotifications.schedule({
    notifications: [{
      id: reminderId,
      title: i18n.t("todoList.reminderTitle"),
      body: i18n.t("todoList.reminderBody"),
      schedule: { on: { hour, minute } },
      extra: { kind: "todo-reminder" },
    }],
  });
}

export default function TodoReminderScheduler() {
  useEffect(() => {
    if (!isNativeApp) return;

    const sync = () => {
      void scheduleTodoReminder().catch(error => console.error("Todo reminder scheduling failed.", error));
    };

    sync();
    const listener = CapacitorApp.addListener("appStateChange", ({ isActive }) => {
      if (isActive) sync();
    });
    const unsubscribeStorage = appStorage.subscribe(sync);

    return () => {
      unsubscribeStorage();
      void listener.then(handle => handle.remove());
    };
  }, []);

  return null;
}
