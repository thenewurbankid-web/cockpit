import { test } from 'node:test';
import assert from 'node:assert/strict';
import type { TaskTextTypedInBoxIn } from './models.ts';
import { handleTaskTextTypedInBox } from './handleTaskTextTypedInBox.ts';

test('typed draft is shown and the page stays', async () => {
  const input: TaskTextTypedInBoxIn = { event: 'taskTextTyped', data: { text: 'Buy milk', dueDate: '2026-12-05', priority: 'high' } };
  const out = await handleTaskTextTypedInBox(input);
  assert.deepEqual(out, { next: 'stay', shows: { text: 'Buy milk', dueDate: '2026-12-05', priority: 'high' } });
});

test('draft with no due date keeps null due date', async () => {
  const input: TaskTextTypedInBoxIn = { event: 'taskTextTyped', data: { text: 'Call Ana', dueDate: null, priority: 'normal' } };
  const out = await handleTaskTextTypedInBox(input);
  assert.deepEqual(out, { next: 'stay', shows: { text: 'Call Ana', dueDate: null, priority: 'normal' } });
});
