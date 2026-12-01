import type { Task } from "../services/tasks.ts";

export const isTaskDone = ({ task }: { task: Task }): boolean => task.done;
