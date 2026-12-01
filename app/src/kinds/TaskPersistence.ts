import type * as TaskService from "../services/tasks.ts";
import type { NewTask, Task, TaskFilter, TaskPatch } from "../services/tasks.ts";

export type TaskServices = {
    listTasks: typeof TaskService.listTasks;
    addTask: typeof TaskService.addTask;
    updateTask: typeof TaskService.updateTask;
    deleteTask: typeof TaskService.deleteTask;
};

export type TaskPersistenceInput =
    | { action: "list"; filter?: TaskFilter }
    | { action: "add"; task: NewTask }
    | { action: "update"; id: string; patch: TaskPatch }
    | { action: "delete"; id: string };

export type TaskPersistenceResult = Task | Task[] | void;

export abstract class TaskPersistence {
    static readonly kind = "TaskPersistence";
    readonly services: TaskServices;
    constructor({ services }: { services: TaskServices }) {
        this.services = services;
    }
    abstract run(input: TaskPersistenceInput): Promise<TaskPersistenceResult>;
}
