import { normalizeDueDate } from "../atoms/normalizeDueDate.ts";
import { isValidDueDate } from "../atoms/isValidDueDate.ts";

export const checkDueDateValid = ({ dueDate }: { dueDate?: string | null }): boolean =>
    isValidDueDate({ dueDate: normalizeDueDate({ dueDate }) });
