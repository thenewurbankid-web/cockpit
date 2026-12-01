import { KeepTasksWhenTheAppIsClosedAndReopened } from "./KeepTasksWhenTheAppIsClosedAndReopened.ts";
import type { KeepTasksWhenTheAppIsClosedAndReopenedInput } from "./KeepTasksWhenTheAppIsClosedAndReopened.ts";
import type { NewTask, Task } from "../../../services/tasks.ts";
import type { TaskServices } from "../../../kinds/TaskPersistence.ts";

function check(condition: boolean, message: string): void {
    if (!condition) throw new Error(message);
}

const sample: Task = { id: "1", text: "buy milk", dueDate: null, priority: "normal", done: false };

const services: TaskServices = {
    listTasks: async () => [sample],
    addTask: async ({ task }: { task: NewTask }) => ({ id: "2", text: task.text, dueDate: task.dueDate, priority: task.priority, done: false }),
    updateTask: async ({ id }: { id: string }) => ({ ...sample, id }),
    deleteTask: async () => {},
};

const app = new KeepTasksWhenTheAppIsClosedAndReopened({ services });

const listInput: KeepTasksWhenTheAppIsClosedAndReopenedInput = { action: "list" };
const listed = await app.run(listInput);
check(Array.isArray(listed) && listed.length === 1, "list should return saved tasks");

const addInput: KeepTasksWhenTheAppIsClosedAndReopenedInput = { action: "add", task: { text: "walk dog", dueDate: null, priority: "normal" } };
const added = (await app.run(addInput)) as Task;
check(added.text === "walk dog", "add should return the saved task");

const updateInput: KeepTasksWhenTheAppIsClosedAndReopenedInput = { action: "update", id: "1", patch: { text: "buy oat milk" } };
const updated = (await app.run(updateInput)) as Task;
check(updated.id === "1", "update should return the edited task");

const deleteInput: KeepTasksWhenTheAppIsClosedAndReopenedInput = { action: "delete", id: "1" };
const deleted = await app.run(deleteInput);
check(deleted === undefined, "delete should return nothing");
