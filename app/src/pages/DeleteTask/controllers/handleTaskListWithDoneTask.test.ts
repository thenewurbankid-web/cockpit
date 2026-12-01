import { test } from 'node:test';
import assert from 'node:assert/strict';
import { handleTaskListWithDoneTask } from './handleTaskListWithDoneTask.ts';
import type { TaskListWithDoneTaskIn, TaskListWithDoneTaskOut } from './models.ts';

const doneTask = { id: 't1', text: 'Buy milk', dueDate: null, priority: 'normal' as const, done: true };
const openTask = { id: 't2', text: 'Walk dog', dueDate: null, priority: 'normal' as const, done: false };

test('a tick with a done task in the list moves to doneTaskDeleted', async () => {
  const input: TaskListWithDoneTaskIn = { event: 'taskTicked', data: { tasks: [doneTask, openTask] } };
  const out: TaskListWithDoneTaskOut = await handleTaskListWithDoneTask(input);
  assert.equal(out.next, 'doneTaskDeleted');
  assert.deepEqual(out.shows.tasks, [doneTask, openTask]);
});

test('a tick with only open tasks stays', async () => {
  const input: TaskListWithDoneTaskIn = { event: 'taskTicked', data: { tasks: [openTask] } };
  const out: TaskListWithDoneTaskOut = await handleTaskListWithDoneTask(input);
  assert.equal(out.next, 'stay');
  assert.deepEqual(out.shows.tasks, [openTask]);
});
