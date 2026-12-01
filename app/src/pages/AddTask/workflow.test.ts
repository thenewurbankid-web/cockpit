import test from 'node:test';
import assert from 'node:assert/strict';
import { createActor } from 'xstate';
import { addTaskWorkflow } from './workflow.ts';

test("task \"Add task with Enter key\" walks Empty task text box -> Task text typed in box -> New open task in task list", () => {
  const walks: string[][] = [["EmptyTaskTextBox","TaskTextTypedInBox","NewOpenTaskInTaskList"]];
  const arrows: Record<string, string> = {"EmptyTaskTextBox>TaskTextTypedInBox":"taskTextTyped","TaskTextTypedInBox>NewOpenTaskInTaskList":"addTaskRequested","EmptyTaskTextBox>NewOpenTaskInTaskList":"taskAddedInOneStep"};
  for (const want of walks.length ? walks : [["EmptyTaskTextBox"]]) {
    const a = createActor(addTaskWorkflow).start();
    assert.equal(a.getSnapshot().value, want[0]);
    for (let i = 1; i < want.length; i++) { if (want[i] === want[i - 1]) continue; const ev = arrows[`${want[i - 1]}>${want[i]}`]; a.send({ type: ev }); assert.equal(a.getSnapshot().value, want[i]); }
    a.stop();
  }
});
test("task \"Add task with Add button\" walks Empty task text box -> Task text typed in box -> New open task in task list", () => {
  const walks: string[][] = [["EmptyTaskTextBox","TaskTextTypedInBox","NewOpenTaskInTaskList"]];
  const arrows: Record<string, string> = {"EmptyTaskTextBox>TaskTextTypedInBox":"taskTextTyped","TaskTextTypedInBox>NewOpenTaskInTaskList":"addTaskRequested","EmptyTaskTextBox>NewOpenTaskInTaskList":"taskAddedInOneStep"};
  for (const want of walks.length ? walks : [["EmptyTaskTextBox"]]) {
    const a = createActor(addTaskWorkflow).start();
    assert.equal(a.getSnapshot().value, want[0]);
    for (let i = 1; i < want.length; i++) { if (want[i] === want[i - 1]) continue; const ev = arrows[`${want[i - 1]}>${want[i]}`]; a.send({ type: ev }); assert.equal(a.getSnapshot().value, want[i]); }
    a.stop();
  }
});
test("task \"Add task by Enter uses normal priority\" walks Empty task text box -> Task text typed in box -> Empty task text box -> New open task in task list", () => {
  const walks: string[][] = [["EmptyTaskTextBox","TaskTextTypedInBox"],["EmptyTaskTextBox","NewOpenTaskInTaskList"]];
  const arrows: Record<string, string> = {"EmptyTaskTextBox>TaskTextTypedInBox":"taskTextTyped","TaskTextTypedInBox>NewOpenTaskInTaskList":"addTaskRequested","EmptyTaskTextBox>NewOpenTaskInTaskList":"taskAddedInOneStep"};
  for (const want of walks.length ? walks : [["EmptyTaskTextBox"]]) {
    const a = createActor(addTaskWorkflow).start();
    assert.equal(a.getSnapshot().value, want[0]);
    for (let i = 1; i < want.length; i++) { if (want[i] === want[i - 1]) continue; const ev = arrows[`${want[i - 1]}>${want[i]}`]; a.send({ type: ev }); assert.equal(a.getSnapshot().value, want[i]); }
    a.stop();
  }
});
test("task \"Add task by Add button uses normal priority\" walks Empty task text box -> Task text typed in box -> Empty task text box -> New open task in task list", () => {
  const walks: string[][] = [["EmptyTaskTextBox","TaskTextTypedInBox"],["EmptyTaskTextBox","NewOpenTaskInTaskList"]];
  const arrows: Record<string, string> = {"EmptyTaskTextBox>TaskTextTypedInBox":"taskTextTyped","TaskTextTypedInBox>NewOpenTaskInTaskList":"addTaskRequested","EmptyTaskTextBox>NewOpenTaskInTaskList":"taskAddedInOneStep"};
  for (const want of walks.length ? walks : [["EmptyTaskTextBox"]]) {
    const a = createActor(addTaskWorkflow).start();
    assert.equal(a.getSnapshot().value, want[0]);
    for (let i = 1; i < want.length; i++) { if (want[i] === want[i - 1]) continue; const ev = arrows[`${want[i - 1]}>${want[i]}`]; a.send({ type: ev }); assert.equal(a.getSnapshot().value, want[i]); }
    a.stop();
  }
});
