import { assign, createActor, fromPromise, setup, toPromise } from "xstate";
import { TaskChange } from "../../../kinds/TaskChange.ts";
import { listTasks, updateTask, type Task } from "../../../services/tasks.ts";
import { isTaskInView } from "../../../atoms/isTaskInView.ts";
import { checkTaskDoneAfterPatch } from "../../../molecules/checkTaskDoneAfterPatch.ts";

type View = "open" | "done" | "all";

export type UntickADoneTaskBackToOpenInput = { id?: string; view?: View };
export type UntickADoneTaskBackToOpenRemoval = { task: Task; view: View; inView: boolean };
export type UntickADoneTaskBackToOpenResult = UntickADoneTaskBackToOpenRemoval | undefined;
export type UntickADoneTaskBackToOpenContext = {
    input: UntickADoneTaskBackToOpenInput;
    task: Task | undefined;
    removal: UntickADoneTaskBackToOpenRemoval | undefined;
};

export const untickDoneTask = fromPromise(async ({ input }: { input: UntickADoneTaskBackToOpenInput }): Promise<Task> => {
    const doneTask = input.id ? { id: input.id } : (await listTasks({ filter: { done: true } }))[0];
    if (!doneTask) throw new Error("No done task to untick");
    const updated = await updateTask({ id: doneTask.id, patch: { done: false } });
    if (!checkTaskDoneAfterPatch({ task: updated, done: false })) {
        throw new Error("Task was not reopened");
    }
    return updated;
});

export const removestaskfromdonelist = fromPromise(
    async ({ input }: { input: { task: Task | undefined; view: View } }): Promise<UntickADoneTaskBackToOpenRemoval> => {
        if (!input.task) throw new Error("No task to remove from done list");
        return {
            task: input.task,
            view: input.view,
            inView: isTaskInView({ task: input.task, view: input.view }),
        };
    },
);

export const untickADoneTaskBackToOpenMachine = setup({
    types: {
        input: {} as UntickADoneTaskBackToOpenInput,
        context: {} as UntickADoneTaskBackToOpenContext,
        output: {} as UntickADoneTaskBackToOpenResult,
    },
    actors: { untickDoneTask, removestaskfromdonelist },
}).createMachine({
    id: "untickADoneTaskBackToOpen",
    context: ({ input }) => ({ input, task: undefined, removal: undefined }),
    initial: "untickingTask",
    states: {
        untickingTask: {
            invoke: {
                src: "untickDoneTask",
                input: ({ context }) => context.input,
                onDone: {
                    target: "removingFromDoneList",
                    actions: assign({ task: ({ event }) => event.output }),
                },
            },
        },
        removingFromDoneList: {
            invoke: {
                src: "removestaskfromdonelist",
                input: ({ context }) => ({ task: context.task, view: context.input.view ?? "all" }),
                onDone: {
                    target: "finished",
                    actions: assign({ removal: ({ event }) => event.output }),
                },
            },
        },
        finished: {
            type: "final",
            output: ({ context }) => context.removal,
        },
    },
});

export class UntickADoneTaskBackToOpen extends TaskChange {
    static kind = "UntickADoneTaskBackToOpen";

    run(input: UntickADoneTaskBackToOpenInput = {}): Promise<UntickADoneTaskBackToOpenResult> {
        const actor = createActor(untickADoneTaskBackToOpenMachine, { input });
        actor.start();
        return toPromise(actor);
    }
}
