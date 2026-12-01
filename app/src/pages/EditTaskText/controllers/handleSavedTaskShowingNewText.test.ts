import { test } from 'node:test';
import assert from 'node:assert/strict';
import type { SavedTaskShowingNewTextIn, SavedTaskShowingNewTextOut } from './models.ts';
import { handleSavedTaskShowingNewText } from './handleSavedTaskShowingNewText.ts';
import { addTask } from '../../../services/tasks.ts';

const makeTask = async ({ text }: { text: string }) => addTask({ task: { text, dueDate: null, priority: 'normal' } });

test('editTextSavedDirectly shows the new text', async () => {
  const made = await makeTask({ text: 'Old text' });
  const input: SavedTaskShowingNewTextIn = { event: 'editTextSavedDirectly', data: { taskId: made.id, text: 'Buy milk' } };
  const out: SavedTaskShowingNewTextOut = await handleSavedTaskShowingNewText(input);
  assert.deepEqual(out, { next: 'stay', shows: { taskId: made.id, text: 'Buy milk' } });
});

test('editTextSaved with typedText shows the saved text', async () => {
  const made = await makeTask({ text: 'Old text' });
  const input: SavedTaskShowingNewTextIn = { event: 'editTextSaved', data: { taskId: made.id, text: 'Call mum', typedText: 'Call mum' } };
  const out: SavedTaskShowingNewTextOut = await handleSavedTaskShowingNewText(input);
  assert.deepEqual(out, { next: 'stay', shows: { taskId: made.id, text: 'Call mum' } });
});
