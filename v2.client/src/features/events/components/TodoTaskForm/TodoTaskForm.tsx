import { useState, type FormEvent } from "react";
import { Box, Button, FormControlLabel, Stack, Switch, TextField, Typography } from "@mui/material";
import { useTranslation } from "react-i18next";
import type { TodoTask } from "../../types";

export type TodoTaskValues = Pick<TodoTask, "title" | "repeat" | "done">;

type TodoTaskFormProps = {
  task?: TodoTask;
  onSave: (values: TodoTaskValues) => Promise<void>;
  onCancel: () => void;
};

export default function TodoTaskForm({ task, onSave, onCancel }: TodoTaskFormProps) {
  const { t } = useTranslation();
  const [title, setTitle] = useState(task?.title ?? "");
  const [repeat, setRepeat] = useState(task?.repeat ?? false);
  const [done, setDone] = useState(task?.done ?? false);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");

  const submit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!title.trim()) {
      setError(t("todoList.taskRequired"));
      return;
    }

    setSaving(true);
    setError("");
    try {
      await onSave({ title: title.trim(), repeat, done });
    } catch {
      setError(t("todoList.saveFailed"));
    } finally {
      setSaving(false);
    }
  };

  return (
    <Box component="form" onSubmit={submit} sx={{ width: { xs: "100%", sm: 520 }, maxWidth: "100%", color: "text.primary" }}>
      <Typography variant="h6" component="h2" sx={{ mb: 2, color: "text.primary" }}>
        {t(task ? "todoList.editTask" : "todoList.addTask")}
      </Typography>
      <Stack spacing={2}>
        <TextField
          autoFocus
          fullWidth
          required
          label={t("todoList.task")}
          value={title}
          onChange={event => setTitle(event.target.value)}
          color="secondary"
          sx={{
            "& .MuiInputLabel-root": { color: "text.secondary" },
            "& .MuiOutlinedInput-root": {
              color: "text.primary",
              "& fieldset": { borderColor: "divider" },
              "&:hover fieldset": { borderColor: "text.secondary" },
            },
          }}
        />
        <FormControlLabel
          sx={{ color: "text.primary" }}
          control={<Switch color="secondary" checked={repeat} onChange={event => setRepeat(event.target.checked)} />}
          label={t("todoList.repeat")}
        />
        <FormControlLabel
          sx={{ color: "text.primary" }}
          control={<Switch color="secondary" checked={done} onChange={event => setDone(event.target.checked)} />}
          label={t("todoList.done")}
        />
        {error && <Typography color="error" variant="body2">{error}</Typography>}
        <Stack direction="row" spacing={1} justifyContent="flex-end">
          <Button onClick={onCancel} disabled={saving}>{t("opt.cancel")}</Button>
          <Button type="submit" variant="contained" disabled={saving}>{t("opt.save")}</Button>
        </Stack>
      </Stack>
    </Box>
  );
}
