import test from 'node:test';
import assert from 'node:assert/strict';
import { handleOverdueListOnOpen } from './handleOverdueListOnOpen.ts';
import type { OverdueListOnOpenIn, OverdueListOnOpenOut } from './models.ts';
import { addTask, deleteTask, updateTask } from '../../../services/tasks.ts';
import type { NewTask, Task, TaskPatch } from '../../../services/tasks.ts';

function todayText(): string {
  return new Date().toISOString().slice(0, 10);
}

async function openOnPage(): Promise<OverdueListOnOpenOut> {
  const input: OverdueListOnOpenIn = { event: 'start', data: {} };
  return handleOverdueListOnOpen(input);
}

test('Overdue open task is highlighted', async () => {
  const before: OverdueListOnOpenOut = await openOnPage();
  const overdue: NewTask = { text: 'Overdue test task', dueDate: '2000-01-01', priority: 'normal' };
  const added: Task = await addTask({ task: overdue });
  try {
    const after: OverdueListOnOpenOut = await openOnPage();
    assert.equal(after.shows.overdueCount, before.shows.overdueCount + 1);
    assert.equal(after.next, 'overdueOpenTaskFound');
    assert.ok(after.shows.tasks.some((task: Task) => task.id === added.id));
  } finally {
    await deleteTask({ id: added.id });
  }
});

test('Done or undated task is not highlighted', async () => {
  const before: OverdueListOnOpenOut = await openOnPage();
  const undated: NewTask = { text: 'Undated test task', dueDate: null, priority: 'normal' };
  const pastDone: NewTask = { text: 'Done past test task', dueDate: '2000-01-01', priority: 'normal' };
  const undatedTask: Task = await addTask({ task: undated });
  const doneTask: Task = await addTask({ task: pastDone });
  try {
    const patch: TaskPatch = { done: true };
    await updateTask({ id: doneTask.id, patch });
    const after: OverdueListOnOpenOut = await openOnPage();
    assert.equal(after.shows.overdueCount, before.shows.overdueCount);
    assert.ok(after.shows.tasks.some((task: Task) => task.id === undatedTask.id && task.dueDate === null));
    assert.ok(after.shows.tasks.some((task: Task) => task.id === doneTask.id && task.done));
    if (after.shows.overdueCount === 0) {
      assert.equal(after.next, 'doneOrUndatedTaskFound');
    }
  } finally {
    await deleteTask({ id: undatedTask.id });
    await deleteTask({ id: doneTask.id });
  }
});

test('Highlight clears when due date changes', async () => {
  const before: OverdueListOnOpenOut = await openOnPage();
  const overdue: NewTask = { text: 'Moved due date test task', dueDate: '2000-01-01', priority: 'normal' };
  const added: Task = await addTask({ task: overdue });
  try {
    const highlighted: OverdueListOnOpenOut = await openOnPage();
    assert.equal(highlighted.shows.overdueCount, before.shows.overdueCount + 1);
    const patch: TaskPatch = { dueDate: todayText() };
    await updateTask({ id: added.id, patch });
    const cleared: OverdueListOnOpenOut = await openOnPage();
    assert.equal(cleared.shows.overdueCount, before.shows.overdueCount);
    assert.ok(
      !cleared.shows.tasks.some(
        (task: Task) => task.id === added.id && task.dueDate !== null && task.dueDate < todayText(),
      ),
    );
  } finally {
    await deleteTask({ id: added.id });
  }
});
