import test from 'node:test';
import assert from 'node:assert/strict';
import { listTasks } from '../../../services/tasks.ts';
import { handleEmptyDueDateField } from './handleEmptyDueDateField.ts';
import type { EmptyDueDateFieldIn } from './models.ts';

test('page opening shows an empty due date and changes no data', async () => {
  const input: EmptyDueDateFieldIn = { event: 'start', data: {} };
  const out = await handleEmptyDueDateField(input);
  assert.equal(out.next, 'stay');
  assert.equal(out.shows.dueDate, null);
  assert.equal(typeof out.shows.message, 'string');
});

test('page opening reports the number of tasks read from the service', async () => {
  const input: EmptyDueDateFieldIn = { event: 'start', data: {} };
  const tasks = await listTasks({});
  const out = await handleEmptyDueDateField(input);
  assert.equal(out.shows.message, `${tasks.length} tasks in the list`);
});
