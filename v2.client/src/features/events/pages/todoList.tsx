import { useCallback, useEffect, useState } from "react";
import { Box, Button, CircularProgress, Grid, Typography } from "@mui/material";
import AddIcon from "@mui/icons-material/Add";
import CheckCircleOutlineIcon from "@mui/icons-material/CheckCircleOutline";
import DoNotDisturbAltIcon from "@mui/icons-material/DoNotDisturbAlt";
import { useTranslation } from "react-i18next";

import { ColumnType, ExpandableTable, type Operations, type TableColumn, useModal } from "@/shared";
import { useAuth } from "@/features/auth/context/authProvider";
import { notify } from "@/shared/components/NotificationListener";
import YesNoWindow from "@/shared/components/YesNoWindow";
import type { TodoTask } from "../types";
import { createDailyTask, deleteDailyTask, loadDailyTasks, setDailyTaskDone, setDailyTaskRepeat, updateDailyTask } from "../services/dailyService";
import TodoTaskForm from "../components/TodoTaskForm";

const TodoListPage = () => {
  const { t } = useTranslation();
  const auth = useAuth();
  const modal = useModal();
  const [tasks, setTasks] = useState<TodoTask[]>([]);
  const [loading, setLoading] = useState(true);
  const [loadingTaskId, setLoadingTaskId] = useState<string | null>(null);

  const loadTasks = useCallback(async () => {
    setLoading(true);
    try {
      setTasks(await loadDailyTasks());
    } catch {
      notify("error", t("todoList.loadFailed"));
    } finally {
      setLoading(false);
    }
  }, [t]);

  useEffect(() => {
    void loadTasks();
  }, [loadTasks]);

  const updateTask = async (task: TodoTask, field: "done" | "repeat") => {
    const nextValue = !task[field];
    setLoadingTaskId(task.id);
    try {
      if (field === "done") {
        await setDailyTaskDone(task, nextValue);
      } else {
        await setDailyTaskRepeat(task, nextValue);
      }
      setTasks(current => current.map(item => item.id === task.id ? { ...item, [field]: nextValue } : item));
    } catch {
      notify("error", t("todoList.updateFailed"));
    } finally {
      setLoadingTaskId(null);
    }
  };

  const openTaskForm = (task?: TodoTask) => {
    modal.showModal(
      <TodoTaskForm
        task={task}
        onCancel={modal.hideModal}
        onSave={async values => {
          if (task) {
            await updateDailyTask({ ...task, ...values });
          } else {
            await createDailyTask(values, auth.user.userId);
          }
          modal.hideModal();
          await loadTasks();
        }}
      />,
    );
  };

  const confirmDelete = (task: TodoTask) => {
    const removeTask = async () => {
      try {
        await deleteDailyTask(task.id);
        await loadTasks();
      } catch {
        notify("error", t("todoList.deleteFailed"));
      }
    };

    modal.showModal(
      <YesNoWindow
        message="entity.del_info"
        open
        onClose={modal.hideModal}
        noMethod={modal.hideModal}
        yesMethod={() => void removeTask()}
      />,
    );
  };

  const operations: Operations<TodoTask>[] = [
    { name: "opt.edit", method: task => openTaskForm(task) },
    { name: "opt.delete", method: confirmDelete },
  ];

  const columns: TableColumn<TodoTask>[] = [
    { field: "title", header: "todoList.task", type: ColumnType.String },
    {
      field: "repeat",
      header: "todoList.repeat",
      type: ColumnType.Boolean,
      render: task => (
        <Button
          size="small"
          aria-label={t(task.repeat ? "todoList.disableRepeat" : "todoList.enableRepeat")}
          title={t(task.repeat ? "todoList.disableRepeat" : "todoList.enableRepeat")}
          disabled={loadingTaskId === task.id}
          onClick={() => void updateTask(task, "repeat")}
        >
          {loadingTaskId === task.id ? <CircularProgress size={18} /> : task.repeat
            ? <CheckCircleOutlineIcon color="success" />
            : <DoNotDisturbAltIcon color="error" />}
        </Button>
      ),
    },
    {
      field: "done",
      header: "todoList.done",
      type: ColumnType.Boolean,
      render: task => (
        <Button
          size="small"
          aria-label={t(task.done ? "todoList.markNotDone" : "todoList.markDone")}
          title={t(task.done ? "todoList.markNotDone" : "todoList.markDone")}
          disabled={loadingTaskId === task.id}
          onClick={() => void updateTask(task, "done")}
        >
          {loadingTaskId === task.id ? <CircularProgress size={18} /> : task.done
            ? <CheckCircleOutlineIcon color="success" />
            : <DoNotDisturbAltIcon color="error" />}
        </Button>
      ),
    },
  ];

  return (
    <Grid container sx={{ width: "100%", m: "auto", p: 2 }}>
      <Grid size={12} sx={{ mb: 2, textAlign: "center" }}>
        <Typography variant="h4" component="h1" fontWeight="bold">{t("todoList.title")}</Typography>
        <Button variant="contained" startIcon={<AddIcon />} onClick={() => openTaskForm()} sx={{ mt: 2 }}>
          {t("opt.add")}
        </Button>
      </Grid>
      <Grid size={12}>
        {loading ? (
          <Box sx={{ display: "flex", justifyContent: "center", py: 4 }}><CircularProgress /></Box>
        ) : (
          <ExpandableTable
            rows={tasks}
            columns={columns}
            getRowId={task => task.id}
            operations={operations}
          />
        )}
      </Grid>
    </Grid>
  );
};

export default TodoListPage;
