import test from "node:test";
import assert from "node:assert/strict";
import { toViewModel } from "./viewModels.ts";
import type {
    DueDatePickedOut,
    EmptyDueDateFieldOut,
    HighlightRemovedOut,
    NoHighlightShownOut,
    OverdueHighlightShownOut,
    TaskSavedWithDueDateOut,
    TaskSavedWithNoDateOut,
} from "./controllers/models.ts";

const emptyOut: EmptyDueDateFieldOut = { next: "stay", shows: { dueDate: null, message: "Pick a due date or leave it empty" } };
const pickedOut: DueDatePickedOut = { next: "taskSavedWithDueDate", shows: { dueDate: "2026-12-01", message: "Due date picked" } };
const savedWithDateOut: TaskSavedWithDueDateOut = { next: "stay", shows: { taskId: "task-1", text: "Buy groceries for the week", dueDate: "2026-12-01", priority: "normal", message: "Task saved" } };
const savedWithNoDateOut: TaskSavedWithNoDateOut = { next: "stay", shows: { taskId: "task-3", text: "Book dentist appointment", dueDate: null, priority: "low", message: "Task saved" } };
const overdueOut: OverdueHighlightShownOut = { next: "stay", shows: { taskId: "task-2", dueDate: "2026-11-28", highlighted: true } };
const noHighlightOut: NoHighlightShownOut = { next: "stay", shows: { taskId: "task-4", dueDate: "2026-11-25", highlighted: false } };
const highlightRemovedOut: HighlightRemovedOut = { next: "stay", shows: { taskId: "task-4", highlighted: false } };

test("empty due date field shows the empty field", () => {
    assert.doesNotThrow(() => toViewModel({ state: "emptyDueDateField", out: emptyOut }));
});

test("empty due date field with out null gives empty defaults", () => {
    assert.deepEqual(toViewModel({ state: "emptyDueDateField", out: null }), {
        fieldIsEmpty: false,
        taskRows: [],
    });
});

test("due date picked shows the picked date text", () => {
    assert.doesNotThrow(() => toViewModel({ state: "dueDatePicked", out: pickedOut }));
});

test("due date picked with out null gives empty defaults", () => {
    assert.deepEqual(toViewModel({ state: "dueDatePicked", out: null }), {
        fieldIsPicked: false,
        pickedDueDateText: "",
    });
});

test("task saved with due date shows the task row with its date", () => {
    assert.doesNotThrow(() => toViewModel({ state: "taskSavedWithDueDate", out: savedWithDateOut }));
});

test("task saved with due date with out null gives empty defaults", () => {
    assert.deepEqual(toViewModel({ state: "taskSavedWithDueDate", out: null }), {
        taskRows: [],
    });
});

test("task saved with no date shows the task row with No due date", () => {
    assert.doesNotThrow(() => toViewModel({ state: "taskSavedWithNoDate", out: savedWithNoDateOut }));
});

test("task saved with no date with out null gives empty defaults", () => {
    assert.deepEqual(toViewModel({ state: "taskSavedWithNoDate", out: null }), {
        taskRows: [],
    });
});

test("overdue highlight shown with out null gives empty defaults", () => {
    assert.deepEqual(toViewModel({ state: "overdueHighlightShown", out: null }), {
        highlighted: false,
        taskRows: [],
    });
});

test("overdue highlight shown does not throw for the overdue open task", () => {
    assert.doesNotThrow(() => toViewModel({ state: "overdueHighlightShown", out: overdueOut }));
});

test("no highlight shown does not throw for the done task", () => {
    assert.doesNotThrow(() => toViewModel({ state: "noHighlightShown", out: noHighlightOut }));
});

test("no highlight shown with out null gives empty defaults", () => {
    assert.deepEqual(toViewModel({ state: "noHighlightShown", out: null }), {
        highlighted: false,
        taskRows: [],
    });
});

test("highlight removed does not throw for the done task", () => {
    assert.doesNotThrow(() => toViewModel({ state: "highlightRemoved", out: highlightRemovedOut }));
});

test("highlight removed with out null gives empty defaults", () => {
    assert.deepEqual(toViewModel({ state: "highlightRemoved", out: null }), {
        highlighted: false,
        taskRows: [],
    });
});
