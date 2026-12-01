import type { Task } from "../services/tasks.ts";

export const isTaskInView = ({ task, view }: { task: Task; view: "open" | "done" | "all" }): boolean => {
  if (view === "all") return true;
  if (view === "done") return task.done;
  return !task.done;
};
