import { createActor, fromPromise, setup, toPromise } from "xstate";
import { TaskPersistence } from "../../../kinds/TaskPersistence.ts";
import type { TaskServices, TaskPersistenceInput, TaskPersistenceResult } from "../../../kinds/TaskPersistence.ts";

export type KeepTasksWhenTheAppIsClosedAndReopenedInput = TaskPersistenceInput;
export type KeepTasksWhenTheAppIsClosedAndReopenedResult = TaskPersistenceResult;
export type KeepTasksWhenTheAppIsClosedAndReopenedDeps = { services: TaskServices };
export type KeepTasksWhenTheAppIsClosedAndReopenedContext = { input: KeepTasksWhenTheAppIsClosedAndReopenedInput; deps: KeepTasksWhenTheAppIsClosedAndReopenedDeps };

export const performsPersistence = fromPromise(async ({ input }: { input: KeepTasksWhenTheAppIsClosedAndReopenedContext }): Promise<KeepTasksWhenTheAppIsClosedAndReopenedResult> => {
    const { services } = input.deps;
    const action = input.input;
    if (action.action === "list") return services.listTasks({ filter: action.filter });
    if (action.action === "add") return services.addTask({ task: action.task });
    if (action.action === "update") return services.updateTask({ id: action.id, patch: action.patch });
    await services.deleteTask({ id: action.id });
    return undefined;
});

export const keepTasksWhenTheAppIsClosedAndReopenedMachine = setup({
    types: { input: {} as KeepTasksWhenTheAppIsClosedAndReopenedContext, output: {} as KeepTasksWhenTheAppIsClosedAndReopenedResult },
    actors: { performsPersistence },
}).createMachine({
    id: "keepTasksWhenTheAppIsClosedAndReopened",
    initial: "performing",
    states: {
        performing: {
            invoke: {
                src: "performsPersistence",
                input: ({ context }) => context,
                onDone: { target: "done" },
            },
        },
        done: { type: "final" },
    },
});

export class KeepTasksWhenTheAppIsClosedAndReopened extends TaskPersistence {
    services: TaskServices;
    constructor(arg: { services: TaskServices }) {
        super(arg);
        this.services = arg.services;
    }
    async run(input: KeepTasksWhenTheAppIsClosedAndReopenedInput): Promise<KeepTasksWhenTheAppIsClosedAndReopenedResult> {
        const actor = createActor(keepTasksWhenTheAppIsClosedAndReopenedMachine, { input: { input, deps: { services: this.services } } });
        const finished = toPromise(actor);
        actor.start();
        const output = await finished;
        return output;
    }
}
