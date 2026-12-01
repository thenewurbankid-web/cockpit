import test from 'node:test';
import assert from 'node:assert/strict';
import { handleNewTaskWithoutDueDateListed } from './handleNewTaskWithoutDueDateListed.ts';
import type { NewTaskShows, NewTaskWithoutDueDateListedIn, NewTaskWithoutDueDateListedOut } from './models.ts';
import type { Task } from '../../../services/tasks.ts';

test('New task without due date listed stays and shows the data it carries', async () => {
  const newTask: Task = { id: '4', text: 'Pay rent', dueDate: null, priority: 'normal', done: false };
  const tasks: Task[] = [newTask];
  const shows: NewTaskShows = { tasks, overdueCount: 0, newTask };
  const input = { event: 'start', data: shows } as unknown as NewTaskWithoutDueDateListedIn;
  const output: NewTaskWithoutDueDateListedOut = await handleNewTaskWithoutDueDateListed(input);
  assert.equal(output.next, 'stay');
  assert.deepEqual(output.shows, shows);
});
