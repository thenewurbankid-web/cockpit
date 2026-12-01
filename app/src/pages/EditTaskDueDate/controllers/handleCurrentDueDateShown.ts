import type { CurrentDueDateShownIn, CurrentDueDateShownOut, DueDateView } from "./models.ts";
import { getTask } from "../../../services/tasks.ts";

type CurrentDueDateShownInput = CurrentDueDateShownIn & { id?: string };

export async function handleCurrentDueDateShown(input: CurrentDueDateShownInput): Promise<CurrentDueDateShownOut> {
    const task = await loadTask({ id: input.id ?? "" });
    return {
        next: "stay",
        shows: buildShows({ dueDate: task.dueDate }),
    };
}

async function loadTask({ id }: { id: string }) {
    return getTask({ id });
}

function buildShows({ dueDate }: { dueDate: string | null }): DueDateView {
    return { dueDate, message: null };
}
