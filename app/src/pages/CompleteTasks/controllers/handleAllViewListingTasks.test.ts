import test from 'node:test';
import assert from 'node:assert/strict';
import type { AllViewListingTasksIn, AllViewListingTasksOut } from './models.ts';
import type { Task } from '../../../services/tasks.ts';
import { addTask, deleteTask, listTasks, updateTask } from '../../../services/tasks.ts';
import { handleAllViewListingTasks } from './handleAllViewListingTasks.ts';

async function createTask({ text }: { text: string }): Promise<Task> {
  return addTask({ task: { text, dueDate: null, priority: 'normal' } });
}

async function removeTask({ id }: { id: string }): Promise<void> {
  await deleteTask({ id });
}

function findTask({ tasks, id }: { tasks: Task[]; id: string }): Task | undefined {
  return tasks.find((task) => task.id === id);
}

test('Tick open task in all view', async () => {
  const task = await createTask({ text: 'tick open task in all view' });
  try {
    await updateTask({ id: task.id, patch: { done: true } });
    const input: AllViewListingTasksIn = { event: 'start', data: {} };
    const out: AllViewListingTasksOut = await handleAllViewListingTasks(input);
    assert.equal(out.next, 'stay');
    assert.equal(out.shows.view, 'all');
    assert.equal(findTask({ tasks: out.shows.tasks, id: task.id })?.done, true);
  } finally {
    await removeTask({ id: task.id });
  }
});

test('Tick open task in open view', async () => {
  const task = await createTask({ text: 'tick open task in open view' });
  try {
    await updateTask({ id: task.id, patch: { done: true } });
    const openTasks: Task[] = await listTasks({ filter: { done: false } });
    assert.equal(findTask({ tasks: openTasks, id: task.id }), undefined);
    const input: AllViewListingTasksIn = { event: 'start', data: {} };
    const out: AllViewListingTasksOut = await handleAllViewListingTasks(input);
    assert.equal(out.next, 'stay');
    assert.equal(findTask({ tasks: out.shows.tasks, id: task.id })?.done, true);
  } finally {
    await removeTask({ id: task.id });
  }
});

test('Untick a done task in All view', async () => {
  const task = await createTask({ text: 'untick done task in all view' });
  try {
    await updateTask({ id: task.id, patch: { done: true } });
    await updateTask({ id: task.id, patch: { done: false } });
    const input: AllViewListingTasksIn = { event: 'start', data: {} };
    const out: AllViewListingTasksOut = await handleAllViewListingTasks(input);
    assert.equal(out.next, 'stay');
    assert.equal(out.shows.view, 'all');
    assert.equal(findTask({ tasks: out.shows.tasks, id: task.id })?.done, false);
  } finally {
    await removeTask({ id: task.id });
  }
});

test('Untick a done task in Done view', async () => {
  const task = await createTask({ text: 'untick done task in done view' });
  try {
    await updateTask({ id: task.id, patch: { done: true } });
    const doneBefore: Task[] = await listTasks({ filter: { done: true } });
    assert.notEqual(findTask({ tasks: doneBefore, id: task.id }), undefined);
    await updateTask({ id: task.id, patch: { done: false } });
    const doneAfter: Task[] = await listTasks({ filter: { done: true } });
    assert.equal(findTask({ tasks: doneAfter, id: task.id }), undefined);
    const input: AllViewListingTasksIn = { event: 'start', data: {} };
    const out: AllViewListingTasksOut = await handleAllViewListingTasks(input);
    assert.equal(out.next, 'stay');
    assert.equal(findTask({ tasks: out.shows.tasks, id: task.id })?.done, false);
  } finally {
    await removeTask({ id: task.id });
  }
});
