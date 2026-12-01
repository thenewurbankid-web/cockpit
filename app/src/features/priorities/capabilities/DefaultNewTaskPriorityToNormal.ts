// made by code from the linked IR of "Default new task priority to normal"; HOLE lines were filled by Claude, each tied to requirement words
import { assign, createActor, fromPromise, setup, toPromise } from "xstate";
import { TaskAdding } from "../../../kinds/TaskAdding.ts";
import { normalizeNewTask } from "../../../molecules/normalizeNewTask.ts";
import { addTask as saveTask } from "../../../services/tasks.ts";

export type DefaultNewTaskPriorityToNormalInput = Parameters<TaskAdding["run"]>[0];
export type DefaultNewTaskPriorityToNormalResult = Awaited<ReturnType<TaskAdding["run"]>>;
export type DefaultNewTaskPriorityToNormalDeps = { addTask: TaskAdding["deps"]["addTask"]; };
export type DefaultNewTaskPriorityToNormalContext = { input: DefaultNewTaskPriorityToNormalInput; deps: DefaultNewTaskPriorityToNormalDeps; results: Record<string, unknown>; last: unknown; priority: string };

export const addTaskStep = fromPromise(async ({ input: ctx }: { input: DefaultNewTaskPriorityToNormalContext }): Promise<unknown> => {
    const task = normalizeNewTask({ text: ctx.input.text, dueDate: ctx.input.dueDate, priority: ctx.input.priority ?? ctx.priority });
    return saveTask({ task });
});

export const defaultNewTaskPriorityToNormalMachine = setup({
    types: { input: {} as DefaultNewTaskPriorityToNormalContext, context: {} as DefaultNewTaskPriorityToNormalContext, output: {} as DefaultNewTaskPriorityToNormalResult },
    actors: { addTaskStep },
}).createMachine({
    id: "defaultNewTaskPriorityToNormal",
    context: ({ input }) => input,
    initial: "addTaskStep",
    output: ({ context }) => context.last as DefaultNewTaskPriorityToNormalResult,
    states: {
        addTaskStep: { invoke: { src: "addTaskStep", input: ({ context }) => context, onDone: { target: "done", actions: assign({ last: ({ event }) => event.output, results: ({ context, event }) => ({ ...context.results, addTaskStep: event.output }) }) } } },
        done: { type: "final" },
    },
});

export class DefaultNewTaskPriorityToNormal extends TaskAdding {
    static kind = "DefaultNewTaskPriorityToNormal";
    async run(input: DefaultNewTaskPriorityToNormalInput): Promise<DefaultNewTaskPriorityToNormalResult> {
        const actor = createActor(defaultNewTaskPriorityToNormalMachine, { input: { input, deps: { addTask: this.deps.addTask }, results: {}, last: undefined, priority: "normal" } });
        actor.start();
        return toPromise(actor);
    }
}
