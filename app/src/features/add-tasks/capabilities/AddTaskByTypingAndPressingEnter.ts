// made by code from the linked IR of "Add task by typing and pressing Enter"; HOLE lines were filled by Claude, each tied to requirement words
import { assign, createActor, fromPromise, setup, toPromise } from "xstate";
import { TaskAdding } from "../../../kinds/TaskAdding.ts";
import { addTask as addTaskToService } from "../../../services/tasks.ts";
import { normalizeNewTask } from "../../../molecules/normalizeNewTask.ts";
import { checkTaskTextBlank } from "../../../molecules/checkTaskTextBlank.ts";

export type AddTaskByTypingAndPressingEnterInput = Parameters<TaskAdding["run"]>[0];
export type AddTaskByTypingAndPressingEnterResult = Awaited<ReturnType<TaskAdding["run"]>>;
export type AddTaskByTypingAndPressingEnterDeps = { addTask: TaskAdding["deps"]["addTask"]; };
export type AddTaskByTypingAndPressingEnterContext = { input: AddTaskByTypingAndPressingEnterInput; deps: AddTaskByTypingAndPressingEnterDeps; results: Record<string, unknown>; last: unknown; taskText: string; tasktext: string };

export const addTaskStep = fromPromise(async ({ input: ctx }: { input: AddTaskByTypingAndPressingEnterContext }): Promise<unknown> => {
    if (checkTaskTextBlank({ text: ctx.input.text })) {
        throw new Error("Task text is required");
    }
    const task = normalizeNewTask({ text: ctx.input.text, dueDate: ctx.input.dueDate, priority: ctx.input.priority });
        return addTaskToService({ task });
});

export const addTaskByTypingAndPressingEnterMachine = setup({
    types: { input: {} as AddTaskByTypingAndPressingEnterContext, context: {} as AddTaskByTypingAndPressingEnterContext, output: {} as AddTaskByTypingAndPressingEnterResult },
    actors: { addTaskStep },
}).createMachine({
    id: "addTaskByTypingAndPressingEnter",
    context: ({ input }) => input,
    initial: "addTaskStep",
    output: ({ context }) => context.last as AddTaskByTypingAndPressingEnterResult,
    states: {
        addTaskStep: { invoke: { src: "addTaskStep", input: ({ context }) => context, onDone: { target: "done", actions: assign({ last: ({ event }) => event.output, results: ({ context, event }) => ({ ...context.results, addTaskStep: event.output }) }) } } },
        done: { type: "final" },
    },
});

export class AddTaskByTypingAndPressingEnter extends TaskAdding {
    static kind = "AddTaskByTypingAndPressingEnter";
    async run(input: AddTaskByTypingAndPressingEnterInput): Promise<AddTaskByTypingAndPressingEnterResult> {
        const actor = createActor(addTaskByTypingAndPressingEnterMachine, { input: { input, deps: { addTask: this.deps.addTask }, results: {}, last: undefined, taskText: "", tasktext: "\"\"" } });
        actor.start();
        return toPromise(actor);
    }
}
