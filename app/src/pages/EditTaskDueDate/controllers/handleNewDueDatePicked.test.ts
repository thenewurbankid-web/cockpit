import test from 'node:test';
import assert from 'node:assert/strict';
import { handleNewDueDatePicked } from './handleNewDueDatePicked.ts';
import { listTasks, getTask, updateTask } from '../../../services/tasks.ts';
import type { Task } from '../../../services/tasks.ts';

const pickNewDueDate = ({ current }: { current: string | null }): string =>
  current === '2030-06-15' ? '2030-06-16' : '2030-06-15';

const findTaskWithDueDate = async (): Promise<Task> => {
  const tasks = await listTasks({});
  const task = tasks.find((item) => item.dueDate !== null);
  assert.ok(task, 'central mock has a task with a due date');
  return task;
};

test('Change due date: picking a new due date and saving shows the new due date', async () => {
  const task = await findTaskWithDueDate();
  const newDueDate = pickNewDueDate({ current: task.dueDate });
  try {
    const out = await handleNewDueDatePicked({
      event: 'dueDatePicked',
      data: { dueDate: newDueDate },
      id: task.id,
    });
    const saved = await getTask({ id: task.id });
    assert.equal(out.next, 'dueDateSaved');
    assert.equal(saved.dueDate, newDueDate);
  } finally {
    await updateTask({ id: task.id, patch: { dueDate: task.dueDate } });
  }
});
