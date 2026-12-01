import { getTask, updateTask } from "../../../services/tasks.ts";
import type { NewDueDatePickedIn, NewDueDatePickedOut } from "./models.ts";

type NewDueDatePickedInput = NewDueDatePickedIn & { id?: string };

const saveDueDate = async ({ id, dueDate }: { id: string; dueDate: string | null }) =>
    updateTask({ id, patch: { dueDate } });

const readErrorMessage = ({ error }: { error: unknown }): string =>
    error instanceof Error ? error.message : "Edit refused";

const readCurrentDueDate = async ({ id }: { id: string | undefined }): Promise<string | null> => {
    if (id === undefined) return null;
    const task = await getTask({ id });
    return task.dueDate;
};

export async function handleNewDueDatePicked(input: NewDueDatePickedInput): Promise<NewDueDatePickedOut> {
    const { id } = input;
    try {
        if (id === undefined) throw new Error("Edit refused");
        const saved = await saveDueDate({ id, dueDate: input.data.dueDate });
        return { next: "dueDateSaved", shows: { dueDate: saved.dueDate, message: null } };
    } catch (error) {
        return {
            next: "stay",
            shows: {
                dueDate: await readCurrentDueDate({ id }),
                message: readErrorMessage({ error }),
            },
        };
    }
}
