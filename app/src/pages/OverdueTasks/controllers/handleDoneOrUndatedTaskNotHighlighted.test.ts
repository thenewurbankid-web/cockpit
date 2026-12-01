import test from 'node:test';
import assert from 'node:assert/strict';
import type { Task } from '../../../services/tasks.ts';
import { handleDoneOrUndatedTaskNotHighlighted } from './handleDoneOrUndatedTaskNotHighlighted.ts';
import type { DoneOrUndatedTaskNotHighlightedIn, DoneOrUndatedTaskNotHighlightedOut } from './models.ts';

test('Given a task is done or has no due date, When I view the task list, Then the task is not highlighted', async () => {
  const plainTask: Task = { id: '2', text: 'Buy milk', dueDate: null, priority: 'normal', done: false };
  const doneTask: Task = { id: '3', text: 'Pay rent', dueDate: '2020-01-01', priority: 'high', done: true };
  const tasks: Task[] = [doneTask, plainTask];
  const input: DoneOrUndatedTaskNotHighlightedIn = {
    event: 'doneOrUndatedTaskFound',
    data: { tasks, overdueCount: 0, plainTask },
  };
  const expected: DoneOrUndatedTaskNotHighlightedOut = {
    next: 'stay',
    shows: { tasks, overdueCount: 0, highlightedTaskId: null },
  };
  const output = await handleDoneOrUndatedTaskNotHighlighted(input);
  assert.deepEqual(output, expected);
});
