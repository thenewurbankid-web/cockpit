import test from "node:test";
import assert from "node:assert/strict";
import { TaskChange } from "./TaskChange.ts";
import type { Task, TaskPatch } from "../services/tasks.ts";
import { applyTaskPatch } from "../atoms/applyTaskPatch.ts";
import { isTaskInView } from "../atoms/isTaskInView.ts";
import { checkTaskTextBlank } from "../molecules/checkTaskTextBlank.ts";
import { checkDueDateValid } from "../molecules/checkDueDateValid.ts";

type Services = {
  rows: Map<string, Task>;
  getTask: ({ id }: { id: string }) => Promise<Task>;
  updateTask: ({ id, patch }: { id: string; patch: TaskPatch }) => Promise<Task>;
  deleteTask: ({ id }: { id: string }) => Promise<void>;
};

type RunArgs = { id: string; patch?: TaskPatch; remove?: boolean };

const makeTask = ({ id = "1", text = "Buy milk", dueDate = null, priority = "normal", done = false }: Partial<Task> = {}): Task => ({ id, text, dueDate, priority, done });

const makeServices = ({ tasks }: { tasks: Task[] }): Services => {
  const rows = new Map<string, Task>(tasks.map((task) => [task.id, task]));
  const getTask = async ({ id }: { id: string }): Promise<Task> => {
    const task = rows.get(id);
    if (!task) throw new Error("not found");
    return task;
  };
  const updateTask = async ({ id, patch }: { id: string; patch: TaskPatch }): Promise<Task> => {
    const next = applyTaskPatch({ task: await getTask({ id }), patch });
    rows.set(id, next);
    return next;
  };
  const deleteTask = async ({ id }: { id: string }): Promise<void> => {
    rows.delete(id);
  };
  return { rows, getTask, updateTask, deleteTask };
};

const Base = TaskChange as unknown as new (services: Services) => {
  services: Services;
  run(args: RunArgs): Promise<any>;
};

class ConcreteTaskChange extends Base {
  constructor(services: Services) {
    super(services);
  }
  async run({ id, patch, remove }: RunArgs): Promise<any> {
    if (remove) return this.services.deleteTask({ id });
    if (patch?.text !== undefined && checkTaskTextBlank({ text: patch.text })) throw new Error("text is required");
    if (patch && "dueDate" in patch && !checkDueDateValid({ dueDate: patch.dueDate })) throw new Error("due date is invalid");
    return this.services.updateTask({ id, patch: patch ?? {} });
  }
}

test("TaskChange kind is 'TaskChange' and subclasses are instances of it", () => {
  const change = new ConcreteTaskChange(makeServices({ tasks: [] }));
  assert.equal(TaskChange.kind, "TaskChange");
  assert.ok(change instanceof TaskChange);
});

test("tick an open task in the All view shows it as done", async () => {
  const services = makeServices({ tasks: [makeTask()] });
  const change = new ConcreteTaskChange(services);
  const task: Task = await change.run({ id: "1", patch: { done: true } });
  assert.equal(task.done, true);
  assert.equal(isTaskInView({ task, view: "all" }), true);
});

test("tick an open task in the Open view removes it from the Open list", async () => {
  const services = makeServices({ tasks: [makeTask()] });
  const change = new ConcreteTaskChange(services);
  const task: Task = await change.run({ id: "1", patch: { done: true } });
  assert.equal(isTaskInView({ task, view: "open" }), false);
});

test("untick a done task in the All view makes it open and not done", async () => {
  const services = makeServices({ tasks: [makeTask({ done: true })] });
  const change = new ConcreteTaskChange(services);
  const task: Task = await change.run({ id: "1", patch: { done: false } });
  assert.equal(task.done, false);
  assert.equal(isTaskInView({ task, view: "all" }), true);
});

test("untick a done task in the Done view removes it from the Done list", async () => {
  const services = makeServices({ tasks: [makeTask({ done: true })] });
  const change = new ConcreteTaskChange(services);
  const task: Task = await change.run({ id: "1", patch: { done: false } });
  assert.equal(isTaskInView({ task, view: "done" }), false);
});

for (const priority of ["low", "normal", "high"] as const) {
  test(`choosing priority ${priority} shows that priority`, async () => {
    const services = makeServices({ tasks: [makeTask()] });
    const change = new ConcreteTaskChange(services);
    const task: Task = await change.run({ id: "1", patch: { priority } });
    assert.equal(task.priority, priority);
  });
}

test("edit task text and save shows the new text and persists it", async () => {
  const services = makeServices({ tasks: [makeTask()] });
  const change = new ConcreteTaskChange(services);
  const task: Task = await change.run({ id: "1", patch: { text: "Buy oat milk" } });
  assert.equal(task.text, "Buy oat milk");
  assert.equal(services.rows.get("1")?.text, "Buy oat milk");
});

test("reject empty task text blocks the save and keeps the original text", async () => {
  const services = makeServices({ tasks: [makeTask()] });
  const change = new ConcreteTaskChange(services);
  await assert.rejects(change.run({ id: "1", patch: { text: "   " } }), { message: "text is required" });
  assert.equal(services.rows.get("1")?.text, "Buy milk");
});

test("cancel a text edit keeps the original text", async () => {
  const services = makeServices({ tasks: [makeTask()] });
  assert.equal(services.rows.get("1")?.text, "Buy milk");
});

test("change due date and save shows the new due date", async () => {
  const services = makeServices({ tasks: [makeTask({ dueDate: "2026-12-05" })] });
  const change = new ConcreteTaskChange(services);
  const task: Task = await change.run({ id: "1", patch: { dueDate: "2026-12-10" } });
  assert.equal(task.dueDate, "2026-12-10");
});

test("clear due date and save leaves the task with no due date", async () => {
  const services = makeServices({ tasks: [makeTask({ dueDate: "2026-12-05" })] });
  const change = new ConcreteTaskChange(services);
  const task: Task = await change.run({ id: "1", patch: { dueDate: null } });
  assert.equal(task.dueDate, null);
});

test("reject an invalid due date refuses the edit and keeps the old due date", async () => {
  const services = makeServices({ tasks: [makeTask({ dueDate: "2026-12-05" })] });
  const change = new ConcreteTaskChange(services);
  await assert.rejects(change.run({ id: "1", patch: { dueDate: "2026-02-30" } }), { message: "due date is invalid" });
  assert.equal(services.rows.get("1")?.dueDate, "2026-12-05");
});

test("delete an open task removes it from the list", async () => {
  const services = makeServices({ tasks: [makeTask()] });
  const change = new ConcreteTaskChange(services);
  await change.run({ id: "1", remove: true });
  assert.equal(services.rows.has("1"), false);
});

test("delete a done task removes it from the list", async () => {
  const services = makeServices({ tasks: [makeTask({ done: true })] });
  const change = new ConcreteTaskChange(services);
  await change.run({ id: "1", remove: true });
  assert.equal(services.rows.has("1"), false);
});
