import { assign, createActor, fromPromise, setup, toPromise } from "xstate";
import { TaskChange } from "../../../kinds/TaskChange.ts";
import { checkDueDateValid } from "../../../molecules/checkDueDateValid.ts";
import type { NewTask, Task, TaskFilter, TaskPatch } from "../../../services/tasks.ts";

export type EditTaskDueDateInput = { id: string; dueDate: string | null };
export type EditTaskDueDateServices = {
    listTasks: ({ filter }: { filter?: TaskFilter }) => Promise<Task[]>;
    getTask: ({ id }: { id: string }) => Promise<Task>;
    addTask: ({ task }: { task: NewTask }) => Promise<Task>;
    updateTask: ({ id, patch }: { id: string; patch: TaskPatch }) => Promise<Task>;
    deleteTask: ({ id }: { id: string }) => Promise<void>;
};
export type EditTaskDueDateContext = {
    id: string;
    dueDate: string | null;
    services: EditTaskDueDateServices;
    saved: Task | null;
};
export type EditTaskDueDateResult = Task;
export type EditTaskDueDateRunArgs = Parameters<TaskChange["run"]>[0];

export const checkDueDate = fromPromise(async ({ input }: { input: EditTaskDueDateContext }): Promise<null> => {
    if (!checkDueDateValid({ dueDate: input.dueDate })) {
        throw new Error("Invalid due date");
    }
    return null;
});
export const saveDueDate = fromPromise(async ({ input }: { input: EditTaskDueDateContext }): Promise<Task> => {
    return input.services.updateTask({ id: input.id, patch: { dueDate: input.dueDate } });
});
export const readTask = fromPromise(async ({ input }: { input: EditTaskDueDateContext }): Promise<Task> => {
    return input.services.getTask({ id: input.id });
});

export const editTaskDueDateMachine = setup({
    types: { input: {} as EditTaskDueDateContext, context: {} as EditTaskDueDateContext, output: {} as EditTaskDueDateResult },
    actors: { checkDueDate, saveDueDate, readTask },
}).createMachine({
    id: "editTaskDueDate",
    context: ({ input }) => input,
    initial: "checking",
    states: {
        checking: { invoke: { src: "checkDueDate", input: ({ context }) => context, onDone: { target: "saving" } } },
        saving: { invoke: { src: "saveDueDate", input: ({ context }) => context, onDone: { target: "reading" } } },
        reading: { invoke: { src: "readTask", input: ({ context }) => context, onDone: { target: "done", actions: assign({ saved: ({ event }) => event.output }) } } },
        done: { type: "final", output: ({ context }) => context.saved as EditTaskDueDateResult },
    },
});

export class EditTaskDueDate extends TaskChange {
    static kind = "EditTaskDueDate";
    declare taskServices: EditTaskDueDateServices;
    constructor(services: EditTaskDueDateServices) {
        super(services);
        this.taskServices = services;
    }
    async run(input?: EditTaskDueDateRunArgs): Promise<EditTaskDueDateResult> {
        const value = input as unknown as EditTaskDueDateInput;
        const actor = createActor(editTaskDueDateMachine, {
            input: { id: value.id, dueDate: value.dueDate, services: this.taskServices, saved: null },
        });
        actor.start();
        return toPromise(actor);
    }
}
