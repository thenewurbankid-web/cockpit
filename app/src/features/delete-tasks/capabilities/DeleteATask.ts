import { assign, createActor, fromPromise, setup, toPromise } from "xstate";
import { TaskChange } from "../../../kinds/TaskChange.ts";
import { deleteTask, getTask, updateTask } from "../../../services/tasks.ts";

export type DeleteATaskInput = { id: string };
export type DeleteATaskResult = { id: string; removed: boolean };
export type DeleteATaskDeps = {};
export type DeleteATaskContext = { input: DeleteATaskInput; deps: DeleteATaskDeps; results: Record<string, unknown>; last: unknown };
export type DeleteATaskServices = ConstructorParameters<typeof TaskChange>[0] & { getTask: typeof getTask; updateTask: typeof updateTask; deleteTask: typeof deleteTask };

const deleteTaskRun = fromPromise(async ({ input: ctx }: { input: DeleteATaskContext }): Promise<DeleteATaskResult> => {
    await deleteTask({ id: ctx.input.id });
    return { id: ctx.input.id, removed: true };
});

export const deleteATaskMachine = setup({
    types: { input: {} as DeleteATaskContext, context: {} as DeleteATaskContext, output: {} as DeleteATaskResult },
    actors: { deleteTask: deleteTaskRun },
}).createMachine({
    id: "deleteATask",
    context: ({ input }) => input,
    initial: "deleteTask",
    states: {
        deleteTask: { invoke: { src: "deleteTask", input: ({ context }) => context, onDone: { target: "done", actions: assign({ last: ({ event }) => event.output, results: ({ context, event }) => ({ ...context.results, deleteTask: event.output }) }) } } },
        done: { type: "final", output: ({ context }) => context.last as DeleteATaskResult },
    },
});

export class DeleteATask extends TaskChange {
    static kind = "DeleteATask";
    constructor(services: DeleteATaskServices) {
        super(services);
    }
    async run(input?: DeleteATaskInput): Promise<DeleteATaskResult> {
        if (!input) {
            throw new Error("DeleteATask needs an input with an id");
        }
        const actor = createActor(deleteATaskMachine, { input: { input, deps: {}, results: {}, last: undefined } });
        actor.start();
        const output = await toPromise(actor);
        return output;
    }
}
