import { call } from "@/shared/components/apiClient";
import type { DailyTaskDto } from "@/shared/api/generated";
import type { TodoTask } from "../types";

export async function loadDailyTasks(): Promise<TodoTask[]> {
  const result = await call<{ data?: DailyTaskDto[] | null }>(
    api => api.dailyApi.get,
    { page: 0, pageSize: 500 },
  );

  return (result.data ?? [])
    .filter((task): task is DailyTaskDto & { id: string } => Boolean(task.id))
    .map(task => {
      const entity = task as DailyTaskDto & { task?: string };
      return {
        id: task.id,
        title: task.title ?? entity.task ?? "",
        repeat: task.repeat ?? false,
        done: task.done ?? false,
      };
    });
}

export function setDailyTaskDone(task: TodoTask, done: boolean) {
  return call(api => api.dailyApi.updateByIdMarkAsDone, {
    id: task.id
  });
}

export function createDailyTask(task: Pick<TodoTask, "title" | "repeat" | "done">, userId: string) {
  return call(api => api.dailyApi.create, { dailyTaskDto: { ...task, userId } });
}

export function updateDailyTask(task: TodoTask) {
  return call(api => api.dailyApi.updateById, {
    id: task.id,
    dailyTaskDto: { title: task.title, repeat: task.repeat, done: task.done, userId: task.id },
  });
}

export function deleteDailyTask(id: string) {
  return call(api => api.dailyApi.deleteById, { id });
}

export function setDailyTaskRepeat(task: TodoTask, repeat: boolean) {
  return repeat
    ? call(api => api.dailyApi.updateByIdRepeatTurnOn, { id: task.id })
    : call(api => api.dailyApi.updateByIdRepeatTurnOff, { id: task.id });
}
