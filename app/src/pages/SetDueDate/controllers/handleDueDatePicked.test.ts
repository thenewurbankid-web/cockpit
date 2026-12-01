import { test } from 'node:test';
import assert from 'node:assert/strict';
import type { DueDatePickedIn, DueDatePickedOut } from './models.ts';
import { handleDueDatePicked } from './handleDueDatePicked.ts';

test('a picked date moves to taskSavedWithDueDate and is shown', async () => {
  const input: DueDatePickedIn = { event: 'dueDatePicked', data: { dueDate: null, message: '', pickedDate: '2026-12-05' } };
  const out: DueDatePickedOut = await handleDueDatePicked(input);
  assert.equal(out.next, 'taskSavedWithDueDate');
  assert.deepEqual(out.shows, { dueDate: '2026-12-05', message: '' });
});

test('an empty picked date stays on the page', async () => {
  const input: DueDatePickedIn = { event: 'dueDatePicked', data: { dueDate: null, message: 'pick a date', pickedDate: '' } };
  const out: DueDatePickedOut = await handleDueDatePicked(input);
  assert.equal(out.next, 'stay');
  assert.deepEqual(out.shows, { dueDate: '', message: 'pick a date' });
});

test('a missing picked date stays on the page', async () => {
  const input: DueDatePickedIn = { event: 'dueDatePicked', data: { dueDate: null, message: 'pick a date' } };
  const out: DueDatePickedOut = await handleDueDatePicked(input);
  assert.equal(out.next, 'stay');
  assert.deepEqual(out.shows, { dueDate: '', message: 'pick a date' });
});
