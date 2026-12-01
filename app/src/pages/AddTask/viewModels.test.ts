import test from "node:test";
import assert from "node:assert/strict";
import { toViewModel } from "./viewModels.ts";
import type { EmptyTaskTextBoxOut, TaskTextTypedInBoxOut, NewOpenTaskInTaskListOut } from "./controllers/models.ts";

const draftNote = "Draft only: no id until the task is saved. Task text is typed in the box; the list is not shown in this state.";

test("EmptyTaskTextBox view model shows the page title and empty box text from its mock", () => {
  const out: EmptyTaskTextBoxOut = { next: "stay", shows: { text: "", dueDate: null, priority: "normal" } };
  const viewModel = toViewModel({ state: "EmptyTaskTextBox", out });
  assert.deepEqual(viewModel, { pageTitle: "Add Task", boxText: "" });
});

test("EmptyTaskTextBox view model with null out does not throw and gives empty defaults", () => {
  const viewModel = toViewModel({ state: "EmptyTaskTextBox", out: null });
  assert.deepEqual(viewModel, { pageTitle: "Add Task", boxText: "" });
});

test("TaskTextTypedInBox view model shows the typed text and the draft note from its mock", () => {
  const out: TaskTextTypedInBoxOut = {
    next: "stay",
    shows: { text: "Call the plumber about the kitchen sink", dueDate: null, priority: "normal" },
  };
  const viewModel = toViewModel({ state: "TaskTextTypedInBox", out });
  assert.deepEqual(viewModel, {
    boxText: "Call the plumber about the kitchen sink",
    draftNote,
  });
});

test("TaskTextTypedInBox view model with null out does not throw and gives empty defaults", () => {
  const viewModel = toViewModel({ state: "TaskTextTypedInBox", out: null });
  assert.deepEqual(viewModel, { boxText: "", draftNote });
});

test("NewOpenTaskInTaskList view model shows the open task row from its mock", () => {
  const out: NewOpenTaskInTaskListOut = {
    next: "stay",
    shows: {
      task: {
        id: "task-7",
        text: "Call the plumber",
        dueDate: null,
        priority: "normal",
        done: false,
      },
    },
  };
  const viewModel = toViewModel({ state: "NewOpenTaskInTaskList", out });
  assert.deepEqual(viewModel, {
    boxText: "",
    taskRows: [
      {
        id: "task-7",
        text: "Call the plumber",
        statusText: "Open",
        dueDateText: "No due date",
        priorityText: "Normal",
        done: false,
        checkboxLabel: "Mark Call the plumber as done",
      },
    ],
  });
});

test("NewOpenTaskInTaskList view model with null out does not throw and gives empty defaults", () => {
  const viewModel = toViewModel({ state: "NewOpenTaskInTaskList", out: null });
  assert.deepEqual(viewModel, { boxText: "", taskRows: [] });
});
