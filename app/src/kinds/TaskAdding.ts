import type { NewTask, Task } from "../services/tasks.ts";

export type TaskAddingInput = {
    text: string;
    dueDate?: string | null;
    priority?: unknown;
};

export type TaskAddingDeps = {
    addTask: (args: { task: NewTask }) => Promise<Task>;
};

export abstract class TaskAdding {
    static kind = "TaskAdding";
    deps: TaskAddingDeps;

    constructor({ deps }: { deps: TaskAddingDeps }) {
        this.deps = deps;
    }

    abstract run(input: TaskAddingInput): Promise<Task>;
}
