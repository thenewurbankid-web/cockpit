import assert from 'node:assert/strict';
import { test } from 'node:test';
import type { EmptyTaskTextBoxIn, EmptyTaskTextBoxOut } from './models.ts';
import { handleEmptyTaskTextBox } from './handleEmptyTaskTextBox.ts';

test('start shows an empty normal-priority draft and stays', async () => {
  const input: EmptyTaskTextBoxIn = { event: 'start', data: {} };
  const out: EmptyTaskTextBoxOut = await handleEmptyTaskTextBox(input);
  assert.equal(out.next, 'stay');
  assert.deepEqual(out.shows, { text: '', dueDate: null, priority: 'normal' });
});
