import test from 'node:test'
import assert from 'node:assert/strict'
import { toViewModel } from './viewModels.ts'
import type {
  EditFormShowingCurrentTaskTextOut,
  EditedTextEnteredUnsavedOut,
  EmptyTextBlockedWithTextRequiredMessageOut,
  SavedTaskShowingNewTextOut,
  EditCancelledOriginalTextKeptOut,
} from './controllers/models.ts'

test('edit form showing current task text holds the task id and saved text', () => {
  const out: EditFormShowingCurrentTaskTextOut = {
    next: 'editTextTyped',
    shows: { taskId: 'task-1', text: 'Buy groceries for the week' },
  };
  assert.deepEqual(toViewModel({ state: 'EditFormShowingCurrentTaskText', out }), {
    state: 'EditFormShowingCurrentTaskText',
    taskId: 'task-1',
    text: 'Buy groceries for the week',
    message: null,
    showsMessage: false,
  });
});

test('edit form showing current task text with out null gives empty defaults', () => {
  assert.deepEqual(toViewModel({ state: 'EditFormShowingCurrentTaskText', out: null }), {
    state: 'EditFormShowingCurrentTaskText',
    taskId: '',
    text: '',
    message: null,
    showsMessage: false,
  });
});

test('edited text entered unsaved holds the task id and typed text', () => {
  const out: EditedTextEnteredUnsavedOut = {
    next: 'editTextSaved',
    shows: { taskId: 'task-1', text: 'Buy oat milk', typedText: 'Buy oat milk' },
  };
  assert.deepEqual(toViewModel({ state: 'EditedTextEnteredUnsaved', out }), {
    state: 'EditedTextEnteredUnsaved',
    taskId: 'task-1',
    text: 'Buy oat milk',
    message: null,
    showsMessage: false,
  });
});

test('edited text entered unsaved with out null gives empty defaults', () => {
  assert.deepEqual(toViewModel({ state: 'EditedTextEnteredUnsaved', out: null }), {
    state: 'EditedTextEnteredUnsaved',
    taskId: '',
    text: '',
    message: null,
    showsMessage: false,
  });
});

test('empty text blocked shows the empty draft and the text required message', () => {
  const out: EmptyTextBlockedWithTextRequiredMessageOut = {
    next: 'stay',
    shows: { taskId: 'task-1', text: '', message: 'Text is required' },
  };
  assert.deepEqual(toViewModel({ state: 'EmptyTextBlockedWithTextRequiredMessage', out }), {
    state: 'EmptyTextBlockedWithTextRequiredMessage',
    taskId: 'task-1',
    text: '',
    message: 'Text is required',
    showsMessage: true,
  });
});

test('empty text blocked with out null gives empty defaults', () => {
  assert.deepEqual(toViewModel({ state: 'EmptyTextBlockedWithTextRequiredMessage', out: null }), {
    state: 'EmptyTextBlockedWithTextRequiredMessage',
    taskId: '',
    text: '',
    message: null,
    showsMessage: false,
  });
});

test('saved task showing new text holds the task id and new text', () => {
  const out: SavedTaskShowingNewTextOut = {
    next: 'stay',
    shows: { taskId: 'task-1', text: 'Buy oat milk for the week' },
  };
  assert.deepEqual(toViewModel({ state: 'SavedTaskShowingNewText', out }), {
    state: 'SavedTaskShowingNewText',
    taskId: 'task-1',
    text: 'Buy oat milk for the week',
    message: null,
    showsMessage: false,
  });
});

test('saved task showing new text with out null gives empty defaults', () => {
  assert.deepEqual(toViewModel({ state: 'SavedTaskShowingNewText', out: null }), {
    state: 'SavedTaskShowingNewText',
    taskId: '',
    text: '',
    message: null,
    showsMessage: false,
  });
});

test('edit cancelled original text kept holds the task id and original text', () => {
  const out: EditCancelledOriginalTextKeptOut = {
    next: 'stay',
    shows: { taskId: 'task-7', text: 'Buy milk' },
  };
  assert.deepEqual(toViewModel({ state: 'EditCancelledOriginalTextKept', out }), {
    state: 'EditCancelledOriginalTextKept',
    taskId: 'task-7',
    text: 'Buy milk',
    message: null,
    showsMessage: false,
  });
});

test('edit cancelled original text kept with out null gives empty defaults', () => {
  assert.deepEqual(toViewModel({ state: 'EditCancelledOriginalTextKept', out: null }), {
    state: 'EditCancelledOriginalTextKept',
    taskId: '',
    text: '',
    message: null,
    showsMessage: false,
  });
});
