import test from 'node:test';
import assert from 'node:assert/strict';
import { handleTaskSavedWithDueDate } from './handleTaskSavedWithDueDate.ts';
import type { TaskSavedWithDueDateIn, TaskSavedWithDueDateOut } from './models.ts';

test('Add task with due date: the task appears with that due date', async () => {
  const input: TaskSavedWithDueDateIn = {
    event: 'taskSavedWithDueDate',
    data: { dueDate: '2026-12-15', message: 'Task saved' },
  };
  const output: TaskSavedWithDueDateOut = await handleTaskSavedWithDueDate(input);
  assert.equal(output.next, 'stay');
  assert.equal(typeof output.shows.taskId, 'string');
  assert.equal(typeof output.shows.text, 'string');
  assert.equal(output.shows.dueDate, '2026-12-15');
  assert.equal(output.shows.message, 'Task saved');
  assert.ok(['low', 'normal', 'high'].includes(output.shows.priority));
});
