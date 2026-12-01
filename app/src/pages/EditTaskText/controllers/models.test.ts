import test from 'node:test';
import assert from 'node:assert/strict';
import { editTaskTextStates } from './models.ts';
import type {
    EditFormShowingCurrentTaskTextIn,
    EditFormShowingCurrentTaskTextOut,
    EditedTextEnteredUnsavedOut,
    EmptyTextBlockedWithTextRequiredMessageOut,
    SavedTaskShowingNewTextIn,
    SavedTaskShowingNewTextOut,
    EditCancelledOriginalTextKeptOut,
} from './models.ts';

test('state list holds every page state', () => {
    assert.deepEqual([...editTaskTextStates], [
        'EditFormShowingCurrentTaskText',
        'EditedTextEnteredUnsaved',
        'EmptyTextBlockedWithTextRequiredMessage',
        'SavedTaskShowingNewText',
        'EditCancelledOriginalTextKept',
    ]);
});

test('start input for the first state type-checks', () => {
    const start: EditFormShowingCurrentTaskTextIn = { event: 'start', data: {} };
    assert.equal(start.event, 'start');
    assert.deepEqual(start.data, {});
});

test('sample out of EditFormShowingCurrentTaskText type-checks', () => {
    const out: EditFormShowingCurrentTaskTextOut = {
        next: 'editTextTyped',
        shows: { taskId: 't1', text: 'Buy milk' },
    };
    assert.equal(out.next, 'editTextTyped');
    assert.equal(out.shows.text, 'Buy milk');
});

test('sample out of EditedTextEnteredUnsaved type-checks', () => {
    const out: EditedTextEnteredUnsavedOut = {
        next: 'editTextSaved',
        shows: { taskId: 't1', text: 'Buy milk', typedText: 'Buy oat milk' },
    };
    assert.equal(out.next, 'editTextSaved');
    assert.equal(out.shows.typedText, 'Buy oat milk');
});

test('sample out of EmptyTextBlockedWithTextRequiredMessage type-checks', () => {
    const out: EmptyTextBlockedWithTextRequiredMessageOut = {
        next: 'stay',
        shows: { taskId: 't1', text: 'Buy milk', message: 'Text is required' },
    };
    assert.equal(out.next, 'stay');
    assert.equal(out.shows.message, 'Text is required');
});

test('sample in and out of SavedTaskShowingNewText type-check', () => {
    const direct: SavedTaskShowingNewTextIn = {
        event: 'editTextSavedDirectly',
        data: { taskId: 't1', text: 'Buy milk', typedText: 'Buy oat milk' },
    };
    const saved: SavedTaskShowingNewTextIn = {
        event: 'editTextSaved',
        data: { taskId: 't1', text: 'Buy milk', typedText: 'Buy oat milk' },
    };
    const out: SavedTaskShowingNewTextOut = {
        next: 'stay',
        shows: { taskId: 't1', text: 'Buy oat milk' },
    };
    assert.equal(direct.event, 'editTextSavedDirectly');
    assert.equal(saved.event, 'editTextSaved');
    assert.equal(out.shows.text, 'Buy oat milk');
});

test('sample out of EditCancelledOriginalTextKept type-checks', () => {
    const out: EditCancelledOriginalTextKeptOut = {
        next: 'stay',
        shows: { taskId: 't1', text: 'Buy milk' },
    };
    assert.equal(out.next, 'stay');
    assert.equal(out.shows.text, 'Buy milk');
});
