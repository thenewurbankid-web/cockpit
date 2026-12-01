import test from 'node:test';
import assert from 'node:assert/strict';
import { createActor } from 'xstate';
import { completeTasksWorkflow } from './workflow.ts';

test("task \"Tick open task in all view\" walks All view listing tasks -> Open task ticked done in All view", () => {
  const walks: string[][] = [["AllViewListingTasks","OpenTaskTickedDoneInAllView"]];
  const arrows: Record<string, string> = {"AllViewListingTasks>OpenTaskTickedDoneInAllView":"taskTickedDone","AllViewListingTasks>OpenViewListingOpenTasks":"openViewChosen","OpenViewListingOpenTasks>OpenTaskTickedDoneRemovedFromOpenList":"openTaskTickedDone","AllViewListingTasks>AllViewWithADoneTask":"doneTaskShownInAll","AllViewWithADoneTask>DoneTaskUntickedBackToOpenInAllView":"doneTaskUntickedInAll","AllViewListingTasks>DoneViewListingDoneTasks":"doneViewChosen","DoneViewListingDoneTasks>DoneTaskUntickedRemovedFromDoneList":"doneTaskUntickedInDone"};
  for (const want of walks.length ? walks : [["AllViewListingTasks"]]) {
    const a = createActor(completeTasksWorkflow).start();
    assert.equal(a.getSnapshot().value, want[0]);
    for (let i = 1; i < want.length; i++) { if (want[i] === want[i - 1]) continue; const ev = arrows[`${want[i - 1]}>${want[i]}`]; a.send({ type: ev }); assert.equal(a.getSnapshot().value, want[i]); }
    a.stop();
  }
});
test("task \"Tick open task in open view\" walks All view listing tasks -> Open view listing open tasks -> Open task ticked done removed from Open list", () => {
  const walks: string[][] = [["AllViewListingTasks","OpenViewListingOpenTasks","OpenTaskTickedDoneRemovedFromOpenList"]];
  const arrows: Record<string, string> = {"AllViewListingTasks>OpenTaskTickedDoneInAllView":"taskTickedDone","AllViewListingTasks>OpenViewListingOpenTasks":"openViewChosen","OpenViewListingOpenTasks>OpenTaskTickedDoneRemovedFromOpenList":"openTaskTickedDone","AllViewListingTasks>AllViewWithADoneTask":"doneTaskShownInAll","AllViewWithADoneTask>DoneTaskUntickedBackToOpenInAllView":"doneTaskUntickedInAll","AllViewListingTasks>DoneViewListingDoneTasks":"doneViewChosen","DoneViewListingDoneTasks>DoneTaskUntickedRemovedFromDoneList":"doneTaskUntickedInDone"};
  for (const want of walks.length ? walks : [["AllViewListingTasks"]]) {
    const a = createActor(completeTasksWorkflow).start();
    assert.equal(a.getSnapshot().value, want[0]);
    for (let i = 1; i < want.length; i++) { if (want[i] === want[i - 1]) continue; const ev = arrows[`${want[i - 1]}>${want[i]}`]; a.send({ type: ev }); assert.equal(a.getSnapshot().value, want[i]); }
    a.stop();
  }
});
test("task \"Untick a done task in All view\" walks All view listing tasks -> All view with a done task -> Done task unticked back to open in All view", () => {
  const walks: string[][] = [["AllViewListingTasks","AllViewWithADoneTask","DoneTaskUntickedBackToOpenInAllView"]];
  const arrows: Record<string, string> = {"AllViewListingTasks>OpenTaskTickedDoneInAllView":"taskTickedDone","AllViewListingTasks>OpenViewListingOpenTasks":"openViewChosen","OpenViewListingOpenTasks>OpenTaskTickedDoneRemovedFromOpenList":"openTaskTickedDone","AllViewListingTasks>AllViewWithADoneTask":"doneTaskShownInAll","AllViewWithADoneTask>DoneTaskUntickedBackToOpenInAllView":"doneTaskUntickedInAll","AllViewListingTasks>DoneViewListingDoneTasks":"doneViewChosen","DoneViewListingDoneTasks>DoneTaskUntickedRemovedFromDoneList":"doneTaskUntickedInDone"};
  for (const want of walks.length ? walks : [["AllViewListingTasks"]]) {
    const a = createActor(completeTasksWorkflow).start();
    assert.equal(a.getSnapshot().value, want[0]);
    for (let i = 1; i < want.length; i++) { if (want[i] === want[i - 1]) continue; const ev = arrows[`${want[i - 1]}>${want[i]}`]; a.send({ type: ev }); assert.equal(a.getSnapshot().value, want[i]); }
    a.stop();
  }
});
test("task \"Untick a done task in Done view\" walks All view listing tasks -> Done view listing done tasks -> Done task unticked removed from Done list", () => {
  const walks: string[][] = [["AllViewListingTasks","DoneViewListingDoneTasks","DoneTaskUntickedRemovedFromDoneList"]];
  const arrows: Record<string, string> = {"AllViewListingTasks>OpenTaskTickedDoneInAllView":"taskTickedDone","AllViewListingTasks>OpenViewListingOpenTasks":"openViewChosen","OpenViewListingOpenTasks>OpenTaskTickedDoneRemovedFromOpenList":"openTaskTickedDone","AllViewListingTasks>AllViewWithADoneTask":"doneTaskShownInAll","AllViewWithADoneTask>DoneTaskUntickedBackToOpenInAllView":"doneTaskUntickedInAll","AllViewListingTasks>DoneViewListingDoneTasks":"doneViewChosen","DoneViewListingDoneTasks>DoneTaskUntickedRemovedFromDoneList":"doneTaskUntickedInDone"};
  for (const want of walks.length ? walks : [["AllViewListingTasks"]]) {
    const a = createActor(completeTasksWorkflow).start();
    assert.equal(a.getSnapshot().value, want[0]);
    for (let i = 1; i < want.length; i++) { if (want[i] === want[i - 1]) continue; const ev = arrows[`${want[i - 1]}>${want[i]}`]; a.send({ type: ev }); assert.equal(a.getSnapshot().value, want[i]); }
    a.stop();
  }
});
