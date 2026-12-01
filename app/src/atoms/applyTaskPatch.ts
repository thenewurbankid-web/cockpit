import type { Task, TaskPatch } from "../services/tasks.ts";

const isDefinedEntry = ({ entry }: { entry: [string, unknown] }): boolean => entry[1] !== undefined;

const definedFields = ({ patch }: { patch: TaskPatch }): Partial<Task> =>
    Object.fromEntries(Object.entries(patch).filter((entry) => isDefinedEntry({ entry }))) as Partial<Task>;

export const applyTaskPatch = ({ task, patch }: { task: Task; patch: TaskPatch }): Task => ({
    ...task,
    ...definedFields({ patch }),
});
