import test from 'node:test';
import assert from 'node:assert/strict';
import { createActor } from 'xstate';
import { deleteTaskWorkflow } from './workflow.ts';

test("task \"Delete an open task\" walks Task list with open task -> Open task removed from list", () => {
  const walks: string[][] = [["TaskListWithOpenTask","OpenTaskRemovedFromList"]];
  const arrows: Record<string, string> = {"TaskListWithOpenTask>OpenTaskRemovedFromList":"openTaskDeleted","TaskListWithOpenTask>TaskListWithDoneTask":"taskTicked","TaskListWithDoneTask>DoneTaskRemovedFromList":"doneTaskDeleted"};
  for (const want of walks.length ? walks : [["TaskListWithOpenTask"]]) {
    const a = createActor(deleteTaskWorkflow).start();
    assert.equal(a.getSnapshot().value, want[0]);
    for (let i = 1; i < want.length; i++) { if (want[i] === want[i - 1]) continue; const ev = arrows[`${want[i - 1]}>${want[i]}`]; a.send({ type: ev }); assert.equal(a.getSnapshot().value, want[i]); }
    a.stop();
  }
});
test("task \"Delete a done task\" walks Task list with open task -> Task list with done task -> Done task removed from list", () => {
  const walks: string[][] = [["TaskListWithOpenTask","TaskListWithDoneTask","DoneTaskRemovedFromList"]];
  const arrows: Record<string, string> = {"TaskListWithOpenTask>OpenTaskRemovedFromList":"openTaskDeleted","TaskListWithOpenTask>TaskListWithDoneTask":"taskTicked","TaskListWithDoneTask>DoneTaskRemovedFromList":"doneTaskDeleted"};
  for (const want of walks.length ? walks : [["TaskListWithOpenTask"]]) {
    const a = createActor(deleteTaskWorkflow).start();
    assert.equal(a.getSnapshot().value, want[0]);
    for (let i = 1; i < want.length; i++) { if (want[i] === want[i - 1]) continue; const ev = arrows[`${want[i - 1]}>${want[i]}`]; a.send({ type: ev }); assert.equal(a.getSnapshot().value, want[i]); }
    a.stop();
  }
});
test("task \"Edits and deletes survive reopen\" walks Task list with open task -> Open task removed from list", () => {
  const walks: string[][] = [["TaskListWithOpenTask","OpenTaskRemovedFromList"]];
  const arrows: Record<string, string> = {"TaskListWithOpenTask>OpenTaskRemovedFromList":"openTaskDeleted","TaskListWithOpenTask>TaskListWithDoneTask":"taskTicked","TaskListWithDoneTask>DoneTaskRemovedFromList":"doneTaskDeleted"};
  for (const want of walks.length ? walks : [["TaskListWithOpenTask"]]) {
    const a = createActor(deleteTaskWorkflow).start();
    assert.equal(a.getSnapshot().value, want[0]);
    for (let i = 1; i < want.length; i++) { if (want[i] === want[i - 1]) continue; const ev = arrows[`${want[i - 1]}>${want[i]}`]; a.send({ type: ev }); assert.equal(a.getSnapshot().value, want[i]); }
    a.stop();
  }
});
