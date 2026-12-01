import assert from 'node:assert/strict';
import type { EditedTextEnteredUnsavedIn, EditedTextEnteredUnsavedOut } from './models.ts';
import { handleEditedTextEnteredUnsaved } from './handleEditedTextEnteredUnsaved.ts';

const input: EditedTextEnteredUnsavedIn = {
  event: 'editTextTyped',
  data: { taskId: 't1', text: 'Buy milk', typedText: 'Buy oat milk' },
};

const expected: EditedTextEnteredUnsavedOut = {
  next: 'stay',
  shows: { taskId: 't1', text: 'Buy milk', typedText: 'Buy oat milk' },
};

const result = await handleEditedTextEnteredUnsaved(input);
assert.deepEqual(result, expected);
