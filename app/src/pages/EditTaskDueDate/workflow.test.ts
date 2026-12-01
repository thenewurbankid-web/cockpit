import test from 'node:test';
import assert from 'node:assert/strict';
import { createActor } from 'xstate';
import { editTaskDueDateWorkflow } from './workflow.ts';

test("task \"Change due date\" walks Current due date shown -> New due date picked -> Edit saved with new due date", () => {
  const walks: string[][] = [["CurrentDueDateShown","NewDueDatePicked","EditSavedWithNewDueDate"]];
  const arrows: Record<string, string> = {"CurrentDueDateShown>NewDueDatePicked":"dueDatePicked","NewDueDatePicked>EditSavedWithNewDueDate":"dueDateSaved","CurrentDueDateShown>DueDateClearedNoDueDate":"dueDateCleared","CurrentDueDateShown>InvalidDateRefusedOldDateKept":"invalidDueDateEntered"};
  for (const want of walks.length ? walks : [["CurrentDueDateShown"]]) {
    const a = createActor(editTaskDueDateWorkflow).start();
    assert.equal(a.getSnapshot().value, want[0]);
    for (let i = 1; i < want.length; i++) { if (want[i] === want[i - 1]) continue; const ev = arrows[`${want[i - 1]}>${want[i]}`]; a.send({ type: ev }); assert.equal(a.getSnapshot().value, want[i]); }
    a.stop();
  }
});
test("task \"Clear due date\" walks Current due date shown -> Due date cleared, no due date", () => {
  const walks: string[][] = [["CurrentDueDateShown","DueDateClearedNoDueDate"]];
  const arrows: Record<string, string> = {"CurrentDueDateShown>NewDueDatePicked":"dueDatePicked","NewDueDatePicked>EditSavedWithNewDueDate":"dueDateSaved","CurrentDueDateShown>DueDateClearedNoDueDate":"dueDateCleared","CurrentDueDateShown>InvalidDateRefusedOldDateKept":"invalidDueDateEntered"};
  for (const want of walks.length ? walks : [["CurrentDueDateShown"]]) {
    const a = createActor(editTaskDueDateWorkflow).start();
    assert.equal(a.getSnapshot().value, want[0]);
    for (let i = 1; i < want.length; i++) { if (want[i] === want[i - 1]) continue; const ev = arrows[`${want[i - 1]}>${want[i]}`]; a.send({ type: ev }); assert.equal(a.getSnapshot().value, want[i]); }
    a.stop();
  }
});
test("task \"Reject invalid due date\" walks Current due date shown -> Invalid date refused, old date kept", () => {
  const walks: string[][] = [["CurrentDueDateShown","InvalidDateRefusedOldDateKept"]];
  const arrows: Record<string, string> = {"CurrentDueDateShown>NewDueDatePicked":"dueDatePicked","NewDueDatePicked>EditSavedWithNewDueDate":"dueDateSaved","CurrentDueDateShown>DueDateClearedNoDueDate":"dueDateCleared","CurrentDueDateShown>InvalidDateRefusedOldDateKept":"invalidDueDateEntered"};
  for (const want of walks.length ? walks : [["CurrentDueDateShown"]]) {
    const a = createActor(editTaskDueDateWorkflow).start();
    assert.equal(a.getSnapshot().value, want[0]);
    for (let i = 1; i < want.length; i++) { if (want[i] === want[i - 1]) continue; const ev = arrows[`${want[i - 1]}>${want[i]}`]; a.send({ type: ev }); assert.equal(a.getSnapshot().value, want[i]); }
    a.stop();
  }
});
