import { Box, TextField, Typography, useTheme } from "@mui/material";
import { useTranslation } from "react-i18next";
import { useAppStorage } from "@/shared/storage/useAppStorage";

const defaultReminderTime = "18:00";

export default function OtherSettings() {
  const { t } = useTranslation();
  const [reminderTime, setReminderTime] = useAppStorage("todoReminderTime", defaultReminderTime);
  return (
    <Box sx={{ display: "flex", flexDirection: "column", gap: 1.5 }}>
      <Typography variant="h6">{t("settings.todoReminder")}</Typography>
      <Typography variant="body2" color="text.secondary">{t("settings.todoReminderDescription")}</Typography>
      <TextField
        type="time"
        label={t("settings.reminderTime")}
        value={reminderTime}
        onChange={event => setReminderTime(event.target.value)}
        slotProps={{ inputLabel: { shrink: true } }}
        sx={{ maxWidth: 240 }}
      />
    </Box>
  );
}
