import type { NewTask } from "../services/tasks.ts";
import { normalizeTaskText } from "../atoms/normalizeTaskText.ts";
import { normalizeDueDate } from "../atoms/normalizeDueDate.ts";
import { pickPriorityOrNormal } from "../atoms/pickPriorityOrNormal.ts";

export const normalizeNewTask = ({
  text,
  dueDate,
  priority,
}: {
  text: string;
  dueDate?: string | null;
  priority?: unknown;
}): NewTask => ({
  text: normalizeTaskText({ text }),
  dueDate: normalizeDueDate({ dueDate }),
  priority: pickPriorityOrNormal({ priority }),
});
