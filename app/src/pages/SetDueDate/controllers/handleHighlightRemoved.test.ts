import test from 'node:test';
import assert from 'node:assert/strict';
import { handleHighlightRemoved } from './handleHighlightRemoved.ts';
import type { HighlightRemovedIn, HighlightRemovedOut } from './models.ts';

const runHighlightRemoved = async ({ input }: { input: HighlightRemovedIn }): Promise<HighlightRemovedOut> => {
  return handleHighlightRemoved(input);
};

test('highlight removed event picks stay', async () => {
  const input: HighlightRemovedIn = { event: 'highlightRemoved', data: {} };
  const out = await runHighlightRemoved({ input });
  assert.equal(out.next, 'stay');
});

test('highlight removed event shows the task with highlighted false', async () => {
  const input: HighlightRemovedIn = { event: 'highlightRemoved', data: {} };
  const out = await runHighlightRemoved({ input });
  assert.equal(out.shows.highlighted, false);
  assert.equal(typeof out.shows.taskId, 'string');
});

test('highlight removed output has only next and shows', async () => {
  const input: HighlightRemovedIn = { event: 'highlightRemoved', data: {} };
  const out = await runHighlightRemoved({ input });
  assert.deepEqual(Object.keys(out).sort(), ['next', 'shows']);
});
