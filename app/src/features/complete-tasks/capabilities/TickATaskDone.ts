import { assign, createActor, fromPromise, setup, toPromise } from "xstate";
import { TaskChange } from "../../../kinds/TaskChange.ts";
import { updateTask } from "../../../services/tasks.ts";

export type TickATaskDoneInput = { id: string };
export type TickATaskDoneResult = Awaited<ReturnType<typeof updateTask>>;
export type TickATaskDoneContext = { id: string; task: TickATaskDoneResult | null };

export const tickTask = fromPromise(async ({ input }: { input: TickATaskDoneContext }): Promise<TickATaskDoneResult> => {
    return updateTask({ id: input.id, patch: { done: true } });
});

export const tickATaskDoneMachine = setup({
    types: { input: {} as TickATaskDoneInput, context: {} as TickATaskDoneContext, output: {} as TickATaskDoneResult },
    actors: { tickTask },
}).createMachine({
    id: "tickATaskDone",
    context: ({ input }) => ({ id: input.id, task: null }),
    initial: "tickTask",
    states: {
        tickTask: {
            invoke: {
                src: "tickTask",
                input: ({ context }) => context,
                onDone: { target: "done", actions: assign({ task: ({ event }) => event.output }) },
            },
        },
        done: { type: "final", output: ({ context }) => context.task as TickATaskDoneResult },
    },
});

export class TickATaskDone extends TaskChange {
    static kind = "TickATaskDone";
    async run(input: TickATaskDoneInput): Promise<TickATaskDoneResult> {
        const actor = createActor(tickATaskDoneMachine, { input });
        actor.start();
        return toPromise(actor);
    }
}
