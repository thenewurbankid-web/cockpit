import { assign, createActor, fromPromise, setup, toPromise } from "xstate";
import { TaskAdding } from "../../../kinds/TaskAdding.ts";
import type { TaskAddingInput } from "../../../kinds/TaskAdding.ts";
import { normalizeNewTask } from "../../../molecules/normalizeNewTask.ts";
import { checkTaskTextBlank } from "../../../molecules/checkTaskTextBlank.ts";
import type { NewTask, Task } from "../../../services/tasks.ts";

export type AddTaskWithAddButtonInput = TaskAddingInput;
export type AddTaskWithAddButtonResult = Task;
export type AddTaskWithAddButtonDeps = { addTask: (args: { task: NewTask }) => Promise<Task> };
export type AddTaskWithAddButtonContext = { input: AddTaskWithAddButtonInput; deps: AddTaskWithAddButtonDeps; results: Record<string, unknown>; last: unknown; taskList: string };

export const addsTaskToList = fromPromise(async ({ input: ctx }: { input: AddTaskWithAddButtonContext }): Promise<NewTask> => {
    const task = normalizeNewTask({ text: ctx.input.text, dueDate: ctx.input.dueDate, priority: ctx.input.priority });
    if (checkTaskTextBlank({ text: task.text })) throw new Error("text is required");
    return task;
});

export const addstasktolist = fromPromise(async ({ input: ctx }: { input: AddTaskWithAddButtonContext }): Promise<Task> => {
    return ctx.deps.addTask({ task: ctx.last as NewTask });
});

export const addTaskWithAddButtonMachine = setup({
    types: { input: {} as AddTaskWithAddButtonContext, context: {} as AddTaskWithAddButtonContext, output: {} as AddTaskWithAddButtonResult },
    actors: { addsTaskToList, addstasktolist },
}).createMachine({
    id: "addTaskWithAddButton",
    context: ({ input }) => input,
    initial: "addsTaskToList",
    output: ({ context }) => context.last as AddTaskWithAddButtonResult,
    states: {
        addsTaskToList: { invoke: { src: "addsTaskToList", input: ({ context }) => context, onDone: { target: "addstasktolist", actions: assign({ last: ({ event }) => event.output, results: ({ context, event }) => ({ ...context.results, addsTaskToList: event.output }) }) } } },
        addstasktolist: { invoke: { src: "addstasktolist", input: ({ context }) => context, onDone: { target: "done", actions: assign({ last: ({ event }) => event.output, results: ({ context, event }) => ({ ...context.results, addstasktolist: event.output }) }) } } },
        done: { type: "final" },
    },
});

export class AddTaskWithAddButton extends TaskAdding {
    static kind = "AddTaskWithAddButton";
    private readonly capabilityDeps: AddTaskWithAddButtonDeps;
    constructor(arg: { deps: AddTaskWithAddButtonDeps }) {
        super(arg);
        this.capabilityDeps = arg.deps;
    }
    async run(input: AddTaskWithAddButtonInput): Promise<AddTaskWithAddButtonResult> {
        const actor = createActor(addTaskWithAddButtonMachine, { input: { input, deps: this.capabilityDeps, results: {}, last: undefined, taskList: "[]" } });
        actor.start();
        return toPromise(actor);
    }
}
