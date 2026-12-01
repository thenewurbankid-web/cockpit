import { assign, createActor, fromPromise, setup, waitFor } from "xstate";
import { TaskChange } from "../../../kinds/TaskChange.ts";
import { addTask as addTaskToList, type Task } from "../../../services/tasks.ts";
import { normalizeDueDate } from "../../../atoms/normalizeDueDate.ts";
import { normalizeNewTask } from "../../../molecules/normalizeNewTask.ts";

export type SetOptionalDueDateOnTaskInput = { id?: string; text?: string; dueDate?: string | null; priority?: unknown };
export type SetOptionalDueDateOnTaskResult = Task;
export type SetOptionalDueDateOnTaskContext = { input: SetOptionalDueDateOnTaskInput; last: Task | undefined };

export const saveTaskWithDueDate = fromPromise(async ({ input }: { input: SetOptionalDueDateOnTaskInput }): Promise<Task> => {
    const dueDate = normalizeDueDate({ dueDate: input.dueDate });
    return addTaskToList({ task: normalizeNewTask({ text: input.text ?? "", dueDate, priority: input.priority }) });
});

export const setOptionalDueDateOnTaskMachine = setup({
    types: {
        input: {} as SetOptionalDueDateOnTaskInput,
        context: {} as SetOptionalDueDateOnTaskContext,
        output: {} as SetOptionalDueDateOnTaskResult,
    },
    actors: { saveTaskWithDueDate },
}).createMachine({
    id: "setOptionalDueDateOnTask",
    context: ({ input }) => ({ input, last: undefined }),
    output: ({ context }) => context.last as SetOptionalDueDateOnTaskResult,
    initial: "saving",
    states: {
        saving: {
            invoke: {
                src: "saveTaskWithDueDate",
                input: ({ context }) => context.input,
                onDone: {
                    target: "done",
                    actions: assign({ last: ({ event }) => event.output as Task }),
                },
            },
        },
        done: {
            type: "final",
        },
    },
});

export const runSetOptionalDueDateOnTask = async ({ input }: { input: SetOptionalDueDateOnTaskInput }): Promise<SetOptionalDueDateOnTaskResult> => {
    const actor = createActor(setOptionalDueDateOnTaskMachine, { input });
    actor.start();
    const snapshot = await waitFor(actor, (state) => state.status === "done");
    return snapshot.output as SetOptionalDueDateOnTaskResult;
};

export class SetOptionalDueDateOnTask extends TaskChange {
    static kind = "SetOptionalDueDateOnTask";
    async run(input: SetOptionalDueDateOnTaskInput): Promise<SetOptionalDueDateOnTaskResult> {
        return runSetOptionalDueDateOnTask({ input });
    }
}
