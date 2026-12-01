import assert from 'node:assert/strict';
import { test } from 'node:test';
import { handleNoHighlightShown } from './handleNoHighlightShown.ts';
import type { NoHighlightShownIn } from './models.ts';

test('handleNoHighlightShown keeps the due date and shows no highlight', async () => {
  const input: NoHighlightShownIn = {
    event: 'noHighlightShown',
    data: { dueDate: null, message: 'No overdue tasks' },
  };
  const out = await handleNoHighlightShown(input);
  assert.equal(out.next, 'stay');
  assert.equal(out.shows.highlighted, false);
  assert.equal(out.shows.dueDate, null);
  assert.equal(typeof out.shows.taskId, 'string');
});

test('handleNoHighlightShown passes a picked due date through unchanged', async () => {
  const input: NoHighlightShownIn = {
    event: 'noHighlightShown',
    data: { dueDate: '2026-12-15', message: 'Due date set' },
  };
  const out = await handleNoHighlightShown(input);
  assert.equal(out.shows.dueDate, '2026-12-15');
  assert.equal(out.shows.highlighted, false);
});
