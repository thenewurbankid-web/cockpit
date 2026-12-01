import { AddTaskWithAddButton } from "./AddTaskWithAddButton.ts";
import type { AddTaskWithAddButtonInput } from "./AddTaskWithAddButton.ts";
import type { NewTask, Task } from "../../../services/tasks.ts";

function makeFakeAddTask() {
    const added: NewTask[] = [];
    const addTask = async ({ task }: { task: NewTask }): Promise<Task> => {
        added.push(task);
        return { id: "1", text: task.text, dueDate: task.dueDate, priority: task.priority, done: false };
    };
    return { addTask, added };
}

async function addsTaskAndDefaultsPriorityToNormal(): Promise<void> {
    const fake = makeFakeAddTask();
    const capability = new AddTaskWithAddButton({ deps: { addTask: fake.addTask } });
    const input: AddTaskWithAddButtonInput = { text: "Buy milk" };
    const result = await capability.run(input);
    if (result.text !== "Buy milk") throw new Error("text not kept");
    if (result.priority !== "normal") throw new Error("priority not normal by default");
    if (fake.added.length !== 1) throw new Error("addTask not called once");
}

async function refusesBlankText(): Promise<void> {
    const fake = makeFakeAddTask();
    const capability = new AddTaskWithAddButton({ deps: { addTask: fake.addTask } });
    const input: AddTaskWithAddButtonInput = { text: "   " };
    let failed = false;
    try {
        await capability.run(input);
    } catch {
        failed = true;
    }
    if (!failed) throw new Error("blank text was added");
    if (fake.added.length !== 0) throw new Error("addTask called for blank text");
}

async function keepsChosenDueDateAndPriority(): Promise<void> {
    const fake = makeFakeAddTask();
    const capability = new AddTaskWithAddButton({ deps: { addTask: fake.addTask } });
    const input: AddTaskWithAddButtonInput = { text: "Pay rent", dueDate: "2026-12-05", priority: "high" };
    const result = await capability.run(input);
    if (result.dueDate !== "2026-12-05") throw new Error("due date not kept");
    if (result.priority !== "high") throw new Error("priority not kept");
}

await addsTaskAndDefaultsPriorityToNormal();
await refusesBlankText();
await keepsChosenDueDateAndPriority();
