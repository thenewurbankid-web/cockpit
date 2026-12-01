import test from 'node:test';
import assert from 'node:assert/strict';
import { handleTaskListWithOpenTask } from './handleTaskListWithOpenTask.ts';
import type { TaskListWithOpenTaskIn, TaskListWithOpenTaskOut } from './models.ts';
import { addTask, deleteTask, updateTask } from '../../../services/tasks.ts';
import type { NewTask, Task } from '../../../services/tasks.ts';

const startInput: TaskListWithOpenTaskIn = { event: 'start', data: {} };

const addFixtureTask = async ({ text, done }: { text: string; done: boolean }): Promise<Task> => {
  const task: NewTask = { text, dueDate: null, priority: 'normal' };
  const added: Task = await addTask({ task });
  if (!done) {
    return added;
  }
  return updateTask({ id: added.id, patch: { done: true } });
};

const removeFixtureTask = async ({ id }: { id: string }): Promise<void> => {
  await deleteTask({ id }).catch(() => undefined);
};

const shownIds = async (): Promise<string[]> => {
  const out: TaskListWithOpenTaskOut = await handleTaskListWithOpenTask(startInput);
  return out.shows.tasks.map((shown) => shown.id);
};

test('Delete an open task: an open task in my list is removed from my list when I delete it', async () => {
  const task = await addFixtureTask({ text: 'Fixture open task to delete', done: false });
  try {
    const before: TaskListWithOpenTaskOut = await handleTaskListWithOpenTask(startInput);
    assert.equal(before.next, 'stay');
    assert.ok(before.shows.tasks.some((shown) => shown.id === task.id && shown.done === false));
    await deleteTask({ id: task.id });
    const ids = await shownIds();
    assert.equal(ids.includes(task.id), false);
  } finally {
    await removeFixtureTask({ id: task.id });
  }
});

test('Delete a done task: a done task in my list is removed from my list when I delete it', async () => {
  const task = await addFixtureTask({ text: 'Fixture done task to delete', done: true });
  try {
    const before: TaskListWithOpenTaskOut = await handleTaskListWithOpenTask(startInput);
    assert.equal(before.next, 'stay');
    assert.ok(before.shows.tasks.some((shown) => shown.id === task.id && shown.done === true));
    await deleteTask({ id: task.id });
    const ids = await shownIds();
    assert.equal(ids.includes(task.id), false);
  } finally {
    await removeFixtureTask({ id: task.id });
  }
});

test('Edits and deletes survive reopen: after reopening, edited text shows and deleted tasks stay gone', async () => {
  const deleted = await addFixtureTask({ text: 'Fixture task deleted before reopen', done: false });
  const edited = await addFixtureTask({ text: 'Fixture task edited before reopen', done: false });
  try {
    await deleteTask({ id: deleted.id });
    await updateTask({ id: edited.id, patch: { text: 'Fixture task edited text after reopen' } });
    const reopened: TaskListWithOpenTaskOut = await handleTaskListWithOpenTask(startInput);
    assert.equal(reopened.next, 'stay');
    const ids = reopened.shows.tasks.map((shown) => shown.id);
    assert.equal(ids.includes(deleted.id), false);
    const shownEdited = reopened.shows.tasks.find((shown) => shown.id === edited.id);
    assert.equal(shownEdited?.text, 'Fixture task edited text after reopen');
  } finally {
    await removeFixtureTask({ id: deleted.id });
    await removeFixtureTask({ id: edited.id });
  }
});
