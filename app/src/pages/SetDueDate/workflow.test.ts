import test from 'node:test';
import assert from 'node:assert/strict';
import { createActor } from 'xstate';
import { setDueDateWorkflow } from './workflow.ts';

test("task \"Add task with due date\" walks Empty due date field -> Due date picked -> Task saved with due date", () => {
  const walks: string[][] = [["EmptyDueDateField","DueDatePicked","TaskSavedWithDueDate"]];
  const arrows: Record<string, string> = {"EmptyDueDateField>DueDatePicked":"dueDatePicked","DueDatePicked>TaskSavedWithDueDate":"taskSavedWithDueDate","EmptyDueDateField>TaskSavedWithNoDate":"taskSavedWithNoDate","EmptyDueDateField>OverdueHighlightShown":"overdueHighlightShown","EmptyDueDateField>NoHighlightShown":"noHighlightShown"};
  for (const want of walks.length ? walks : [["EmptyDueDateField"]]) {
    const a = createActor(setDueDateWorkflow).start();
    assert.equal(a.getSnapshot().value, want[0]);
    for (let i = 1; i < want.length; i++) { if (want[i] === want[i - 1]) continue; const ev = arrows[`${want[i - 1]}>${want[i]}`]; a.send({ type: ev }); assert.equal(a.getSnapshot().value, want[i]); }
    a.stop();
  }
});
test("task \"Add task without due date\" walks Empty due date field -> Task saved with no date", () => {
  const walks: string[][] = [["EmptyDueDateField","TaskSavedWithNoDate"]];
  const arrows: Record<string, string> = {"EmptyDueDateField>DueDatePicked":"dueDatePicked","DueDatePicked>TaskSavedWithDueDate":"taskSavedWithDueDate","EmptyDueDateField>TaskSavedWithNoDate":"taskSavedWithNoDate","EmptyDueDateField>OverdueHighlightShown":"overdueHighlightShown","EmptyDueDateField>NoHighlightShown":"noHighlightShown"};
  for (const want of walks.length ? walks : [["EmptyDueDateField"]]) {
    const a = createActor(setDueDateWorkflow).start();
    assert.equal(a.getSnapshot().value, want[0]);
    for (let i = 1; i < want.length; i++) { if (want[i] === want[i - 1]) continue; const ev = arrows[`${want[i - 1]}>${want[i]}`]; a.send({ type: ev }); assert.equal(a.getSnapshot().value, want[i]); }
    a.stop();
  }
});
test("task \"Overdue open task is highlighted\" walks Empty due date field -> Overdue highlight shown", () => {
  const walks: string[][] = [["EmptyDueDateField","OverdueHighlightShown"]];
  const arrows: Record<string, string> = {"EmptyDueDateField>DueDatePicked":"dueDatePicked","DueDatePicked>TaskSavedWithDueDate":"taskSavedWithDueDate","EmptyDueDateField>TaskSavedWithNoDate":"taskSavedWithNoDate","EmptyDueDateField>OverdueHighlightShown":"overdueHighlightShown","EmptyDueDateField>NoHighlightShown":"noHighlightShown"};
  for (const want of walks.length ? walks : [["EmptyDueDateField"]]) {
    const a = createActor(setDueDateWorkflow).start();
    assert.equal(a.getSnapshot().value, want[0]);
    for (let i = 1; i < want.length; i++) { if (want[i] === want[i - 1]) continue; const ev = arrows[`${want[i - 1]}>${want[i]}`]; a.send({ type: ev }); assert.equal(a.getSnapshot().value, want[i]); }
    a.stop();
  }
});
test("task \"Done or undated task is not highlighted\" walks Empty due date field -> No highlight shown", () => {
  const walks: string[][] = [["EmptyDueDateField","NoHighlightShown"]];
  const arrows: Record<string, string> = {"EmptyDueDateField>DueDatePicked":"dueDatePicked","DueDatePicked>TaskSavedWithDueDate":"taskSavedWithDueDate","EmptyDueDateField>TaskSavedWithNoDate":"taskSavedWithNoDate","EmptyDueDateField>OverdueHighlightShown":"overdueHighlightShown","EmptyDueDateField>NoHighlightShown":"noHighlightShown"};
  for (const want of walks.length ? walks : [["EmptyDueDateField"]]) {
    const a = createActor(setDueDateWorkflow).start();
    assert.equal(a.getSnapshot().value, want[0]);
    for (let i = 1; i < want.length; i++) { if (want[i] === want[i - 1]) continue; const ev = arrows[`${want[i - 1]}>${want[i]}`]; a.send({ type: ev }); assert.equal(a.getSnapshot().value, want[i]); }
    a.stop();
  }
});
