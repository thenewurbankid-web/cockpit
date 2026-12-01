import test from 'node:test';
import assert from 'node:assert/strict';
import { createActor } from 'xstate';
import { filterTasksWorkflow } from './workflow.ts';

test("task \"View open tasks\" walks Page opened with tasks listed -> Open filter shows only open tasks", () => {
  const walks: string[][] = [["PageOpenedWithTasksListed","OpenFilterShowsOnlyOpenTasks"]];
  const arrows: Record<string, string> = {"PageOpenedWithTasksListed>OpenFilterShowsOnlyOpenTasks":"openFilterChosen","PageOpenedWithTasksListed>DoneFilterShowsOnlyDoneTasks":"doneFilterChosen","PageOpenedWithTasksListed>AllFilterShowsOpenAndDoneTasks":"allFilterChosen"};
  for (const want of walks.length ? walks : [["PageOpenedWithTasksListed"]]) {
    const a = createActor(filterTasksWorkflow).start();
    assert.equal(a.getSnapshot().value, want[0]);
    for (let i = 1; i < want.length; i++) { if (want[i] === want[i - 1]) continue; const ev = arrows[`${want[i - 1]}>${want[i]}`]; a.send({ type: ev }); assert.equal(a.getSnapshot().value, want[i]); }
    a.stop();
  }
});
test("task \"View done tasks\" walks Page opened with tasks listed -> Done filter shows only done tasks", () => {
  const walks: string[][] = [["PageOpenedWithTasksListed","DoneFilterShowsOnlyDoneTasks"]];
  const arrows: Record<string, string> = {"PageOpenedWithTasksListed>OpenFilterShowsOnlyOpenTasks":"openFilterChosen","PageOpenedWithTasksListed>DoneFilterShowsOnlyDoneTasks":"doneFilterChosen","PageOpenedWithTasksListed>AllFilterShowsOpenAndDoneTasks":"allFilterChosen"};
  for (const want of walks.length ? walks : [["PageOpenedWithTasksListed"]]) {
    const a = createActor(filterTasksWorkflow).start();
    assert.equal(a.getSnapshot().value, want[0]);
    for (let i = 1; i < want.length; i++) { if (want[i] === want[i - 1]) continue; const ev = arrows[`${want[i - 1]}>${want[i]}`]; a.send({ type: ev }); assert.equal(a.getSnapshot().value, want[i]); }
    a.stop();
  }
});
test("task \"View all tasks\" walks Page opened with tasks listed -> All filter shows open and done tasks", () => {
  const walks: string[][] = [["PageOpenedWithTasksListed","AllFilterShowsOpenAndDoneTasks"]];
  const arrows: Record<string, string> = {"PageOpenedWithTasksListed>OpenFilterShowsOnlyOpenTasks":"openFilterChosen","PageOpenedWithTasksListed>DoneFilterShowsOnlyDoneTasks":"doneFilterChosen","PageOpenedWithTasksListed>AllFilterShowsOpenAndDoneTasks":"allFilterChosen"};
  for (const want of walks.length ? walks : [["PageOpenedWithTasksListed"]]) {
    const a = createActor(filterTasksWorkflow).start();
    assert.equal(a.getSnapshot().value, want[0]);
    for (let i = 1; i < want.length; i++) { if (want[i] === want[i - 1]) continue; const ev = arrows[`${want[i - 1]}>${want[i]}`]; a.send({ type: ev }); assert.equal(a.getSnapshot().value, want[i]); }
    a.stop();
  }
});
test("task \"Reopen app shows saved tasks\" walks Page opened with tasks listed", () => {
  const walks: string[][] = [["PageOpenedWithTasksListed"]];
  const arrows: Record<string, string> = {"PageOpenedWithTasksListed>OpenFilterShowsOnlyOpenTasks":"openFilterChosen","PageOpenedWithTasksListed>DoneFilterShowsOnlyDoneTasks":"doneFilterChosen","PageOpenedWithTasksListed>AllFilterShowsOpenAndDoneTasks":"allFilterChosen"};
  for (const want of walks.length ? walks : [["PageOpenedWithTasksListed"]]) {
    const a = createActor(filterTasksWorkflow).start();
    assert.equal(a.getSnapshot().value, want[0]);
    for (let i = 1; i < want.length; i++) { if (want[i] === want[i - 1]) continue; const ev = arrows[`${want[i - 1]}>${want[i]}`]; a.send({ type: ev }); assert.equal(a.getSnapshot().value, want[i]); }
    a.stop();
  }
});
test("task \"Done state and details survive reopen\" walks Page opened with tasks listed", () => {
  const walks: string[][] = [["PageOpenedWithTasksListed"]];
  const arrows: Record<string, string> = {"PageOpenedWithTasksListed>OpenFilterShowsOnlyOpenTasks":"openFilterChosen","PageOpenedWithTasksListed>DoneFilterShowsOnlyDoneTasks":"doneFilterChosen","PageOpenedWithTasksListed>AllFilterShowsOpenAndDoneTasks":"allFilterChosen"};
  for (const want of walks.length ? walks : [["PageOpenedWithTasksListed"]]) {
    const a = createActor(filterTasksWorkflow).start();
    assert.equal(a.getSnapshot().value, want[0]);
    for (let i = 1; i < want.length; i++) { if (want[i] === want[i - 1]) continue; const ev = arrows[`${want[i - 1]}>${want[i]}`]; a.send({ type: ev }); assert.equal(a.getSnapshot().value, want[i]); }
    a.stop();
  }
});
test("task \"Edits and deletes survive reopen\" walks Page opened with tasks listed", () => {
  const walks: string[][] = [["PageOpenedWithTasksListed"]];
  const arrows: Record<string, string> = {"PageOpenedWithTasksListed>OpenFilterShowsOnlyOpenTasks":"openFilterChosen","PageOpenedWithTasksListed>DoneFilterShowsOnlyDoneTasks":"doneFilterChosen","PageOpenedWithTasksListed>AllFilterShowsOpenAndDoneTasks":"allFilterChosen"};
  for (const want of walks.length ? walks : [["PageOpenedWithTasksListed"]]) {
    const a = createActor(filterTasksWorkflow).start();
    assert.equal(a.getSnapshot().value, want[0]);
    for (let i = 1; i < want.length; i++) { if (want[i] === want[i - 1]) continue; const ev = arrows[`${want[i - 1]}>${want[i]}`]; a.send({ type: ev }); assert.equal(a.getSnapshot().value, want[i]); }
    a.stop();
  }
});
