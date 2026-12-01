import test from 'node:test';
import assert from 'node:assert/strict';
import { handleOpenTaskRemovedFromList } from './handleOpenTaskRemovedFromList.ts';
import type { OpenTaskRemovedFromListIn, OpenTaskRemovedFromListOut } from './models.ts';
import { addTask, listTasks, updateTask } from '../../../services/tasks.ts';
import type { NewTask, Task, TaskPatch } from '../../../services/tasks.ts';

const hasTaskId = ({ tasks, id }: { tasks: Task[]; id: string }): boolean =>
  tasks.some((task: Task) => task.id === id);

test('Given an open task is in my list, When I delete the task, Then the task is removed from my list', async () => {
  const newTask: NewTask = { text: 'Pay rent', dueDate: null, priority: 'normal' };
  const added: Task = await addTask({ task: newTask });
  const tasks: Task[] = await listTasks({});
  const input: OpenTaskRemovedFromListIn = {
    event: 'openTaskDeleted',
    data: { removedTaskId: added.id, tasks },
  };
  const output: OpenTaskRemovedFromListOut = await handleOpenTaskRemovedFromList(input);
  assert.equal(output.next, 'stay');
  assert.deepEqual(output.shows, input.data);
  const remaining: Task[] = await listTasks({});
  assert.equal(hasTaskId({ tasks: remaining, id: added.id }), false);
});

test('Given a done task is in my list, When I delete the task, Then the task is removed from my list', async () => {
  const newTask: NewTask = { text: 'Water plants', dueDate: null, priority: 'low' };
  const added: Task = await addTask({ task: newTask });
  const donePatch: TaskPatch = { done: true };
  await updateTask({ id: added.id, patch: donePatch });
  const tasks: Task[] = await listTasks({});
  const input: OpenTaskRemovedFromListIn = {
    event: 'openTaskDeleted',
    data: { removedTaskId: added.id, tasks },
  };
  const output: OpenTaskRemovedFromListOut = await handleOpenTaskRemovedFromList(input);
  assert.equal(output.next, 'stay');
  assert.deepEqual(output.shows, input.data);
  const remaining: Task[] = await listTasks({});
  assert.equal(hasTaskId({ tasks: remaining, id: added.id }), false);
});

test('Given I have deleted tasks in Task Tracker, When I close the app and reopen it, Then deleted tasks stay gone', async () => {
  const newTask: NewTask = { text: 'Call the dentist', dueDate: '2026-12-01', priority: 'high' };
  const added: Task = await addTask({ task: newTask });
  const tasks: Task[] = await listTasks({});
  const input: OpenTaskRemovedFromListIn = {
    event: 'openTaskDeleted',
    data: { removedTaskId: added.id, tasks },
  };
  await handleOpenTaskRemovedFromList(input);
  const openAfterReopen: Task[] = await listTasks({ filter: { done: false } });
  const doneAfterReopen: Task[] = await listTasks({ filter: { done: true } });
  assert.equal(hasTaskId({ tasks: openAfterReopen, id: added.id }), false);
  assert.equal(hasTaskId({ tasks: doneAfterReopen, id: added.id }), false);
});
