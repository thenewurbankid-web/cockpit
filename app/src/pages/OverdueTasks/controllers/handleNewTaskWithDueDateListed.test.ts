import test from 'node:test';
import assert from 'node:assert/strict';
import { handleNewTaskWithDueDateListed } from './handleNewTaskWithDueDateListed.ts';
import type { NewTaskWithDueDateListedIn, NewTaskWithDueDateListedOut, NewTaskShows } from './models.ts';
import type { Task } from '../../../services/tasks.ts';

const oldTask: Task = { id: '1', text: 'Call dentist', dueDate: '2026-11-20', priority: 'normal', done: false };
const newTask: Task = { id: '7', text: 'Pay rent', dueDate: '2026-11-29', priority: 'high', done: false };

test('shows the tasks, overdue count and new task it carries and stays', async () => {
  const shows: NewTaskShows = { tasks: [oldTask, newTask], overdueCount: 2, newTask };
  const input: NewTaskWithDueDateListedIn = { event: null as never, data: shows as never };
  const output: NewTaskWithDueDateListedOut = await handleNewTaskWithDueDateListed(input);
  assert.deepEqual(output, { next: 'stay', shows });
});

test('does not change the data it is given', async () => {
  const data: NewTaskShows = { tasks: [oldTask, newTask], overdueCount: 2, newTask };
  const copy: NewTaskShows = { tasks: [oldTask, newTask], overdueCount: 2, newTask };
  const input: NewTaskWithDueDateListedIn = { event: null as never, data: data as never };
  await handleNewTaskWithDueDateListed(input);
  assert.deepEqual(data, copy);
});
