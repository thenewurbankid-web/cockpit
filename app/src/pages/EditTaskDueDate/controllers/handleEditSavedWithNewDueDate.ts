import type { DueDateView, EditSavedWithNewDueDateIn, EditSavedWithNewDueDateOut } from "./models.ts";

function showSavedDueDate({ dueDate }: { dueDate: string | null }): DueDateView {
  return { dueDate, message: null };
}

function stayWithSavedDueDate({ dueDate }: { dueDate: string | null }): EditSavedWithNewDueDateOut {
  return { next: "stay", shows: showSavedDueDate({ dueDate }) };
}

export async function handleEditSavedWithNewDueDate(input: EditSavedWithNewDueDateIn): Promise<EditSavedWithNewDueDateOut> {
  return stayWithSavedDueDate({ dueDate: input.data.dueDate });
}
