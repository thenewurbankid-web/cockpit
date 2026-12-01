import test from 'node:test';
import assert from 'node:assert/strict';
import { createActor } from 'xstate';
import { setPriorityWorkflow } from './workflow.ts';

test("task \"Default priority to normal\" walks Normal selected by default -> Picked priority shown on task", () => {
  const walks: string[][] = [["NormalSelectedByDefault","PickedPriorityShownOnTask"]];
  const arrows: Record<string, string> = {"NormalSelectedByDefault>PickedPriorityShownOnTask":"priorityLeftAtDefault","NormalSelectedByDefault>LowPriorityPicked":"lowPriorityPicked","LowPriorityPicked>HighPriorityPicked":"highPriorityPicked","HighPriorityPicked>PickedPriorityShownOnTask":"pickedPriorityShown","LowPriorityPicked>SavedPriorityRestoredAfterReopen":"priorityRestoredAfterReopen","NormalSelectedByDefault>SavedPriorityRestoredAfterReopen":"normalRestoredAfterReopen"};
  for (const want of walks.length ? walks : [["NormalSelectedByDefault"]]) {
    const a = createActor(setPriorityWorkflow).start();
    assert.equal(a.getSnapshot().value, want[0]);
    for (let i = 1; i < want.length; i++) { if (want[i] === want[i - 1]) continue; const ev = arrows[`${want[i - 1]}>${want[i]}`]; a.send({ type: ev }); assert.equal(a.getSnapshot().value, want[i]); }
    a.stop();
  }
});
test("task \"Choose priority low normal or high\" walks Normal selected by default -> Low priority picked -> High priority picked -> Picked priority shown on task", () => {
  const walks: string[][] = [["NormalSelectedByDefault","LowPriorityPicked","HighPriorityPicked","PickedPriorityShownOnTask"]];
  const arrows: Record<string, string> = {"NormalSelectedByDefault>PickedPriorityShownOnTask":"priorityLeftAtDefault","NormalSelectedByDefault>LowPriorityPicked":"lowPriorityPicked","LowPriorityPicked>HighPriorityPicked":"highPriorityPicked","HighPriorityPicked>PickedPriorityShownOnTask":"pickedPriorityShown","LowPriorityPicked>SavedPriorityRestoredAfterReopen":"priorityRestoredAfterReopen","NormalSelectedByDefault>SavedPriorityRestoredAfterReopen":"normalRestoredAfterReopen"};
  for (const want of walks.length ? walks : [["NormalSelectedByDefault"]]) {
    const a = createActor(setPriorityWorkflow).start();
    assert.equal(a.getSnapshot().value, want[0]);
    for (let i = 1; i < want.length; i++) { if (want[i] === want[i - 1]) continue; const ev = arrows[`${want[i - 1]}>${want[i]}`]; a.send({ type: ev }); assert.equal(a.getSnapshot().value, want[i]); }
    a.stop();
  }
});
test("task \"Priority kept after coming back\" walks Normal selected by default -> Low priority picked -> Saved priority restored after reopen", () => {
  const walks: string[][] = [["NormalSelectedByDefault","LowPriorityPicked","SavedPriorityRestoredAfterReopen"]];
  const arrows: Record<string, string> = {"NormalSelectedByDefault>PickedPriorityShownOnTask":"priorityLeftAtDefault","NormalSelectedByDefault>LowPriorityPicked":"lowPriorityPicked","LowPriorityPicked>HighPriorityPicked":"highPriorityPicked","HighPriorityPicked>PickedPriorityShownOnTask":"pickedPriorityShown","LowPriorityPicked>SavedPriorityRestoredAfterReopen":"priorityRestoredAfterReopen","NormalSelectedByDefault>SavedPriorityRestoredAfterReopen":"normalRestoredAfterReopen"};
  for (const want of walks.length ? walks : [["NormalSelectedByDefault"]]) {
    const a = createActor(setPriorityWorkflow).start();
    assert.equal(a.getSnapshot().value, want[0]);
    for (let i = 1; i < want.length; i++) { if (want[i] === want[i - 1]) continue; const ev = arrows[`${want[i - 1]}>${want[i]}`]; a.send({ type: ev }); assert.equal(a.getSnapshot().value, want[i]); }
    a.stop();
  }
});
test("task \"Add task by Enter uses normal priority\" walks Normal selected by default", () => {
  const walks: string[][] = [["NormalSelectedByDefault"]];
  const arrows: Record<string, string> = {"NormalSelectedByDefault>PickedPriorityShownOnTask":"priorityLeftAtDefault","NormalSelectedByDefault>LowPriorityPicked":"lowPriorityPicked","LowPriorityPicked>HighPriorityPicked":"highPriorityPicked","HighPriorityPicked>PickedPriorityShownOnTask":"pickedPriorityShown","LowPriorityPicked>SavedPriorityRestoredAfterReopen":"priorityRestoredAfterReopen","NormalSelectedByDefault>SavedPriorityRestoredAfterReopen":"normalRestoredAfterReopen"};
  for (const want of walks.length ? walks : [["NormalSelectedByDefault"]]) {
    const a = createActor(setPriorityWorkflow).start();
    assert.equal(a.getSnapshot().value, want[0]);
    for (let i = 1; i < want.length; i++) { if (want[i] === want[i - 1]) continue; const ev = arrows[`${want[i - 1]}>${want[i]}`]; a.send({ type: ev }); assert.equal(a.getSnapshot().value, want[i]); }
    a.stop();
  }
});
test("task \"Add task by Add button uses normal priority\" walks Normal selected by default", () => {
  const walks: string[][] = [["NormalSelectedByDefault"]];
  const arrows: Record<string, string> = {"NormalSelectedByDefault>PickedPriorityShownOnTask":"priorityLeftAtDefault","NormalSelectedByDefault>LowPriorityPicked":"lowPriorityPicked","LowPriorityPicked>HighPriorityPicked":"highPriorityPicked","HighPriorityPicked>PickedPriorityShownOnTask":"pickedPriorityShown","LowPriorityPicked>SavedPriorityRestoredAfterReopen":"priorityRestoredAfterReopen","NormalSelectedByDefault>SavedPriorityRestoredAfterReopen":"normalRestoredAfterReopen"};
  for (const want of walks.length ? walks : [["NormalSelectedByDefault"]]) {
    const a = createActor(setPriorityWorkflow).start();
    assert.equal(a.getSnapshot().value, want[0]);
    for (let i = 1; i < want.length; i++) { if (want[i] === want[i - 1]) continue; const ev = arrows[`${want[i - 1]}>${want[i]}`]; a.send({ type: ev }); assert.equal(a.getSnapshot().value, want[i]); }
    a.stop();
  }
});
test("task \"Done state and details survive reopen\" walks Normal selected by default -> Saved priority restored after reopen", () => {
  const walks: string[][] = [["NormalSelectedByDefault","SavedPriorityRestoredAfterReopen"]];
  const arrows: Record<string, string> = {"NormalSelectedByDefault>PickedPriorityShownOnTask":"priorityLeftAtDefault","NormalSelectedByDefault>LowPriorityPicked":"lowPriorityPicked","LowPriorityPicked>HighPriorityPicked":"highPriorityPicked","HighPriorityPicked>PickedPriorityShownOnTask":"pickedPriorityShown","LowPriorityPicked>SavedPriorityRestoredAfterReopen":"priorityRestoredAfterReopen","NormalSelectedByDefault>SavedPriorityRestoredAfterReopen":"normalRestoredAfterReopen"};
  for (const want of walks.length ? walks : [["NormalSelectedByDefault"]]) {
    const a = createActor(setPriorityWorkflow).start();
    assert.equal(a.getSnapshot().value, want[0]);
    for (let i = 1; i < want.length; i++) { if (want[i] === want[i - 1]) continue; const ev = arrows[`${want[i - 1]}>${want[i]}`]; a.send({ type: ev }); assert.equal(a.getSnapshot().value, want[i]); }
    a.stop();
  }
});
