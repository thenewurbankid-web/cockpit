import type { Task } from "../services/tasks.ts";
import { applyTaskPatch } from "../atoms/applyTaskPatch.ts";
import { isTaskDone } from "../atoms/isTaskDone.ts";

export const checkTaskDoneAfterPatch = ({ task, done }: { task: Task; done: boolean }): boolean => {
  const patched = applyTaskPatch({ task, patch: { done } });
  return isTaskDone({ task: patched });
};
