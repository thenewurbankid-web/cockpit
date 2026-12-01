import { test } from "node:test";
import assert from "node:assert/strict";
import type { Task } from "../../../services/tasks.ts";
import type { PageOpenedWithTasksListedIn } from "./models.ts";
import { handlePageOpenedWithTasksListed } from "./handlePageOpenedWithTasksListed.ts";

const sampleTasks: Task[] = [
  { id: "1", text: "Buy milk", dueDate: null, priority: "normal", done: false },
  { id: "2", text: "Pay rent", dueDate: "2026-11-01", priority: "high", done: true },
];

test("stays on the page and shows the listed tasks on start", async () => {
  const input: PageOpenedWithTasksListedIn = { event: "start", data: { tasks: sampleTasks } };
  const output = await handlePageOpenedWithTasksListed(input);
  assert.equal(output.next, "stay");
  assert.deepEqual(output.shows.tasks, sampleTasks);
});

test("shows an empty list when there are no tasks", async () => {
  const input: PageOpenedWithTasksListedIn = { event: "start", data: { tasks: [] } };
  const output = await handlePageOpenedWithTasksListed(input);
  assert.equal(output.next, "stay");
  assert.deepEqual(output.shows.tasks, []);
});
