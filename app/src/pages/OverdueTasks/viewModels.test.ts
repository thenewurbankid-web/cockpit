import test from "node:test";
import assert from "node:assert/strict";
import type { Task } from "../../services/tasks.ts";
import { toViewModel, type OverdueTasksViewModel } from "./viewModels.ts";

const pageTitle = "Overdue Tasks";

const task1: Task = { id: "task-1", text: "Buy groceries for the week", dueDate: "2026-12-01", priority: "normal", done: false };
const task2: Task = { id: "task-2", text: "Pay electricity bill", dueDate: "2026-11-28", priority: "high", done: false };
const task3: Task = { id: "task-3", text: "Book dentist appointment", dueDate: null, priority: "low", done: false };
const task4: Task = { id: "task-4", text: "Finish quarterly report draft", dueDate: "2026-11-25", priority: "high", done: true };
const task6: Task = { id: "task-6", text: "Renew library books", dueDate: "2026-12-15", priority: "low", done: false };

const assertEmptyDefaults = ({ state }: { state: OverdueTasksViewModel["state"] }) => {
  const vm = toViewModel({ state, out: null } as Parameters<typeof toViewModel>[0]);
  assert.equal(vm.state, state);
  assert.equal(vm.title, pageTitle);
  assert.equal(vm.isEmpty, true);
  assert.deepEqual(vm.rows, []);
};

test("OverdueListOnOpen shows the four open tasks from its mock", () => {
  const vm = toViewModel({
    state: "OverdueListOnOpen",
    out: {
      next: "overdueOpenTaskFound",
      shows: { tasks: [task1, task2, task3, task6], overdueCount: 4 },
    },
  });
  assert.equal(vm.state, "OverdueListOnOpen");
  assert.equal(vm.title, pageTitle);
  assert.equal(vm.isEmpty, false);
  assert.deepEqual(vm.rows.map((row) => row.id), ["task-1", "task-2", "task-3", "task-6"]);
  assert.deepEqual(vm.rows.map((row) => row.text), [
    "Buy groceries for the week",
    "Pay electricity bill",
    "Book dentist appointment",
    "Renew library books",
  ]);
  assert.deepEqual(vm.rows.map((row) => row.dueText), ["2026-12-01", "2026-11-28", "No due date", "2026-12-15"]);
  assert.deepEqual(vm.rows.map((row) => row.priority), ["normal", "high", "low", "low"]);
});

test("OverdueListOnOpen with out null gives empty defaults", () => {
  assertEmptyDefaults({ state: "OverdueListOnOpen" });
});

test("NewTaskWithDueDateListed shows the new task with its due date", () => {
  const vm = toViewModel({
    state: "NewTaskWithDueDateListed",
    out: { next: "stay", shows: { tasks: [task1], overdueCount: 0, newTask: task1 } },
  });
  assert.equal(vm.state, "NewTaskWithDueDateListed");
  assert.equal(vm.title, pageTitle);
  assert.equal(vm.isEmpty, false);
  assert.equal(vm.rows.length, 1);
  assert.equal(vm.rows[0].id, "task-1");
  assert.equal(vm.rows[0].text, "Buy groceries for the week");
  assert.equal(vm.rows[0].dueDateValue, "2026-12-01");
  assert.equal(vm.rows[0].dueText, "2026-12-01");
  assert.equal(vm.rows[0].priority, "normal");
  assert.equal(vm.rows[0].highlighted, false);
});

test("NewTaskWithDueDateListed with out null gives empty defaults", () => {
  assertEmptyDefaults({ state: "NewTaskWithDueDateListed" });
});

test("NewTaskWithoutDueDateListed shows the new task with No due date", () => {
  const vm = toViewModel({
    state: "NewTaskWithoutDueDateListed",
    out: { next: "stay", shows: { tasks: [task3], overdueCount: 0, newTask: task3 } },
  });
  assert.equal(vm.state, "NewTaskWithoutDueDateListed");
  assert.equal(vm.title, pageTitle);
  assert.equal(vm.isEmpty, false);
  assert.equal(vm.rows.length, 1);
  assert.equal(vm.rows[0].id, "task-3");
  assert.equal(vm.rows[0].text, "Book dentist appointment");
  assert.equal(vm.rows[0].dueDateValue, "");
  assert.equal(vm.rows[0].dueText, "No due date");
  assert.equal(vm.rows[0].priority, "low");
  assert.equal(vm.rows[0].highlighted, false);
});

test("NewTaskWithoutDueDateListed with out null gives empty defaults", () => {
  assertEmptyDefaults({ state: "NewTaskWithoutDueDateListed" });
});

test("OverdueOpenTaskHighlighted shows the overdue task highlighted", () => {
  const vm = toViewModel({
    state: "OverdueOpenTaskHighlighted",
    out: { next: "stay", shows: { tasks: [task2], overdueCount: 1, highlightedTaskId: "task-2" } },
  });
  assert.equal(vm.state, "OverdueOpenTaskHighlighted");
  assert.equal(vm.title, pageTitle);
  assert.equal(vm.isEmpty, false);
  assert.equal(vm.rows.length, 1);
  assert.equal(vm.rows[0].id, "task-2");
  assert.equal(vm.rows[0].text, "Pay electricity bill");
  assert.equal(vm.rows[0].dueDateValue, "2026-11-28");
  assert.equal(vm.rows[0].dueText, "2026-11-28");
  assert.equal(vm.rows[0].priority, "high");
  assert.equal(vm.rows[0].highlighted, true);
  assert.equal(vm.rows[0].highlightLabel, "Overdue");
});

test("OverdueOpenTaskHighlighted with out null gives empty defaults", () => {
  assertEmptyDefaults({ state: "OverdueOpenTaskHighlighted" });
});

test("DoneOrUndatedTaskNotHighlighted shows the done task not highlighted", () => {
  const vm = toViewModel({
    state: "DoneOrUndatedTaskNotHighlighted",
    out: { next: "stay", shows: { tasks: [task4], overdueCount: 0, highlightedTaskId: null } },
  });
  assert.equal(vm.state, "DoneOrUndatedTaskNotHighlighted");
  assert.equal(vm.title, pageTitle);
  assert.equal(vm.isEmpty, false);
  assert.equal(vm.rows.length, 1);
  assert.equal(vm.rows[0].id, "task-4");
  assert.equal(vm.rows[0].text, "Finish quarterly report draft");
  assert.equal(vm.rows[0].dueDateValue, "2026-11-25");
  assert.equal(vm.rows[0].dueText, "2026-11-25");
  assert.equal(vm.rows[0].priority, "high");
  assert.equal(vm.rows[0].highlighted, false);
});

test("DoneOrUndatedTaskNotHighlighted with out null gives empty defaults", () => {
  assertEmptyDefaults({ state: "DoneOrUndatedTaskNotHighlighted" });
});

test("HighlightRemovedAfterDueDateMoved shows the moved task not highlighted", () => {
  const movedTask: Task = { ...task2, dueDate: "2026-11-30" };
  const vm = toViewModel({
    state: "HighlightRemovedAfterDueDateMoved",
    out: { next: "stay", shows: { tasks: [movedTask], overdueCount: 0, highlightedTaskId: null } },
  });
  assert.equal(vm.state, "HighlightRemovedAfterDueDateMoved");
  assert.equal(vm.title, pageTitle);
  assert.equal(vm.isEmpty, false);
  assert.equal(vm.rows.length, 1);
  assert.equal(vm.rows[0].id, "task-2");
  assert.equal(vm.rows[0].text, "Pay electricity bill");
  assert.equal(vm.rows[0].dueDateValue, "2026-11-30");
  assert.equal(vm.rows[0].dueText, "2026-11-30");
  assert.equal(vm.rows[0].priority, "high");
  assert.equal(vm.rows[0].highlighted, false);
});

test("HighlightRemovedAfterDueDateMoved with out null gives empty defaults", () => {
  assertEmptyDefaults({ state: "HighlightRemovedAfterDueDateMoved" });
});
