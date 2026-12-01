import test from 'node:test';
import assert from 'node:assert/strict';
import { createActor } from 'xstate';
import { editTaskTextWorkflow } from './workflow.ts';

test("task \"Edit task text and save\" walks Edit form showing current task text -> Edited text entered, unsaved -> Saved task showing new text", () => {
  const walks: string[][] = [["EditFormShowingCurrentTaskText","EditedTextEnteredUnsaved","SavedTaskShowingNewText"]];
  const arrows: Record<string, string> = {"EditFormShowingCurrentTaskText>EditedTextEnteredUnsaved":"editTextTyped","EditedTextEnteredUnsaved>SavedTaskShowingNewText":"editTextSaved","EditFormShowingCurrentTaskText>EmptyTextBlockedWithTextRequiredMessage":"emptyTextSubmitted","EditedTextEnteredUnsaved>EditCancelledOriginalTextKept":"editTextCancelled","EditFormShowingCurrentTaskText>SavedTaskShowingNewText":"editTextSavedDirectly"};
  for (const want of walks.length ? walks : [["EditFormShowingCurrentTaskText"]]) {
    const a = createActor(editTaskTextWorkflow).start();
    assert.equal(a.getSnapshot().value, want[0]);
    for (let i = 1; i < want.length; i++) { if (want[i] === want[i - 1]) continue; const ev = arrows[`${want[i - 1]}>${want[i]}`]; a.send({ type: ev }); assert.equal(a.getSnapshot().value, want[i]); }
    a.stop();
  }
});
test("task \"Reject empty task text\" walks Edit form showing current task text -> Empty text blocked with text required message", () => {
  const walks: string[][] = [["EditFormShowingCurrentTaskText","EmptyTextBlockedWithTextRequiredMessage"]];
  const arrows: Record<string, string> = {"EditFormShowingCurrentTaskText>EditedTextEnteredUnsaved":"editTextTyped","EditedTextEnteredUnsaved>SavedTaskShowingNewText":"editTextSaved","EditFormShowingCurrentTaskText>EmptyTextBlockedWithTextRequiredMessage":"emptyTextSubmitted","EditedTextEnteredUnsaved>EditCancelledOriginalTextKept":"editTextCancelled","EditFormShowingCurrentTaskText>SavedTaskShowingNewText":"editTextSavedDirectly"};
  for (const want of walks.length ? walks : [["EditFormShowingCurrentTaskText"]]) {
    const a = createActor(editTaskTextWorkflow).start();
    assert.equal(a.getSnapshot().value, want[0]);
    for (let i = 1; i < want.length; i++) { if (want[i] === want[i - 1]) continue; const ev = arrows[`${want[i - 1]}>${want[i]}`]; a.send({ type: ev }); assert.equal(a.getSnapshot().value, want[i]); }
    a.stop();
  }
});
test("task \"Cancel text edit\" walks Edit form showing current task text -> Edited text entered, unsaved -> Edit cancelled, original text kept", () => {
  const walks: string[][] = [["EditFormShowingCurrentTaskText","EditedTextEnteredUnsaved","EditCancelledOriginalTextKept"]];
  const arrows: Record<string, string> = {"EditFormShowingCurrentTaskText>EditedTextEnteredUnsaved":"editTextTyped","EditedTextEnteredUnsaved>SavedTaskShowingNewText":"editTextSaved","EditFormShowingCurrentTaskText>EmptyTextBlockedWithTextRequiredMessage":"emptyTextSubmitted","EditedTextEnteredUnsaved>EditCancelledOriginalTextKept":"editTextCancelled","EditFormShowingCurrentTaskText>SavedTaskShowingNewText":"editTextSavedDirectly"};
  for (const want of walks.length ? walks : [["EditFormShowingCurrentTaskText"]]) {
    const a = createActor(editTaskTextWorkflow).start();
    assert.equal(a.getSnapshot().value, want[0]);
    for (let i = 1; i < want.length; i++) { if (want[i] === want[i - 1]) continue; const ev = arrows[`${want[i - 1]}>${want[i]}`]; a.send({ type: ev }); assert.equal(a.getSnapshot().value, want[i]); }
    a.stop();
  }
});
test("task \"Edits and deletes survive reopen\" walks Edit form showing current task text -> Saved task showing new text", () => {
  const walks: string[][] = [["EditFormShowingCurrentTaskText","SavedTaskShowingNewText"]];
  const arrows: Record<string, string> = {"EditFormShowingCurrentTaskText>EditedTextEnteredUnsaved":"editTextTyped","EditedTextEnteredUnsaved>SavedTaskShowingNewText":"editTextSaved","EditFormShowingCurrentTaskText>EmptyTextBlockedWithTextRequiredMessage":"emptyTextSubmitted","EditedTextEnteredUnsaved>EditCancelledOriginalTextKept":"editTextCancelled","EditFormShowingCurrentTaskText>SavedTaskShowingNewText":"editTextSavedDirectly"};
  for (const want of walks.length ? walks : [["EditFormShowingCurrentTaskText"]]) {
    const a = createActor(editTaskTextWorkflow).start();
    assert.equal(a.getSnapshot().value, want[0]);
    for (let i = 1; i < want.length; i++) { if (want[i] === want[i - 1]) continue; const ev = arrows[`${want[i - 1]}>${want[i]}`]; a.send({ type: ev }); assert.equal(a.getSnapshot().value, want[i]); }
    a.stop();
  }
});
