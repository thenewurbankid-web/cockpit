import test from 'node:test';
import assert from 'node:assert/strict';
import { createActor } from 'xstate';
import { overdueTasksWorkflow } from './workflow.ts';

test("task \"Overdue open task is highlighted\" walks Overdue list on open -> Overdue open task highlighted", () => {
  const walks: string[][] = [["OverdueListOnOpen","OverdueOpenTaskHighlighted"]];
  const arrows: Record<string, string> = {"OverdueListOnOpen>OverdueOpenTaskHighlighted":"overdueOpenTaskFound","OverdueListOnOpen>DoneOrUndatedTaskNotHighlighted":"doneOrUndatedTaskFound","OverdueOpenTaskHighlighted>HighlightRemovedAfterDueDateMoved":"dueDateMoved"};
  for (const want of walks.length ? walks : [["OverdueListOnOpen"]]) {
    const a = createActor(overdueTasksWorkflow).start();
    assert.equal(a.getSnapshot().value, want[0]);
    for (let i = 1; i < want.length; i++) { if (want[i] === want[i - 1]) continue; const ev = arrows[`${want[i - 1]}>${want[i]}`]; a.send({ type: ev }); assert.equal(a.getSnapshot().value, want[i]); }
    a.stop();
  }
});
test("task \"Done or undated task is not highlighted\" walks Overdue list on open -> Done or undated task not highlighted", () => {
  const walks: string[][] = [["OverdueListOnOpen","DoneOrUndatedTaskNotHighlighted"]];
  const arrows: Record<string, string> = {"OverdueListOnOpen>OverdueOpenTaskHighlighted":"overdueOpenTaskFound","OverdueListOnOpen>DoneOrUndatedTaskNotHighlighted":"doneOrUndatedTaskFound","OverdueOpenTaskHighlighted>HighlightRemovedAfterDueDateMoved":"dueDateMoved"};
  for (const want of walks.length ? walks : [["OverdueListOnOpen"]]) {
    const a = createActor(overdueTasksWorkflow).start();
    assert.equal(a.getSnapshot().value, want[0]);
    for (let i = 1; i < want.length; i++) { if (want[i] === want[i - 1]) continue; const ev = arrows[`${want[i - 1]}>${want[i]}`]; a.send({ type: ev }); assert.equal(a.getSnapshot().value, want[i]); }
    a.stop();
  }
});
test("task \"Highlight clears when due date changes\" walks Overdue list on open -> Overdue open task highlighted -> Highlight removed after due date moved", () => {
  const walks: string[][] = [["OverdueListOnOpen","OverdueOpenTaskHighlighted","HighlightRemovedAfterDueDateMoved"]];
  const arrows: Record<string, string> = {"OverdueListOnOpen>OverdueOpenTaskHighlighted":"overdueOpenTaskFound","OverdueListOnOpen>DoneOrUndatedTaskNotHighlighted":"doneOrUndatedTaskFound","OverdueOpenTaskHighlighted>HighlightRemovedAfterDueDateMoved":"dueDateMoved"};
  for (const want of walks.length ? walks : [["OverdueListOnOpen"]]) {
    const a = createActor(overdueTasksWorkflow).start();
    assert.equal(a.getSnapshot().value, want[0]);
    for (let i = 1; i < want.length; i++) { if (want[i] === want[i - 1]) continue; const ev = arrows[`${want[i - 1]}>${want[i]}`]; a.send({ type: ev }); assert.equal(a.getSnapshot().value, want[i]); }
    a.stop();
  }
});
