import test from "node:test";
import assert from "node:assert/strict";
import * as tasks from "../../../services/tasks.ts";
import { SetOptionalDueDateOnTask } from "./SetOptionalDueDateOnTask.ts";

const DATE_PATTERN = /^\d{4}-\d{2}-\d{2}$/;

const runCapability = ({ services, input }: { services: typeof tasks; input: { text: string; dueDate: string | null } }) =>
  new SetOptionalDueDateOnTask(services).run(input);

const isListed = async ({ id }: { id: string }): Promise<boolean> => {
  const list = await tasks.listTasks({});
  return list.some((task) => task.id === id);
};

const removeTask = async ({ id }: { id?: string }): Promise<void> => {
  if (id) await tasks.deleteTask({ id });
};

test("Given I am on the Task Tracker list, When I type a task, pick a due date, and add it, Then The task appears with that due date", async () => {
  const result = await runCapability({ services: tasks, input: { text: "Pay rent", dueDate: "2026-12-05" } });
  try {
    assert.ok(result.dueDate);
    assert.match(result.dueDate, DATE_PATTERN);
    assert.equal(await isListed({ id: result.id }), true);
  } finally {
    await removeTask({ id: result?.id });
  }
});

test("Given I am on the Task Tracker list, When I type a task, leave the due date empty, and add it, Then The task appears with no due date", async () => {
  const result = await runCapability({ services: tasks, input: { text: "Buy milk", dueDate: null } });
  try {
    assert.equal(result.dueDate, null);
    assert.equal(await isListed({ id: result.id }), true);
  } finally {
    await removeTask({ id: result?.id });
  }
});
