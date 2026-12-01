import test from 'node:test';
import assert from 'node:assert/strict';
import { addTask, deleteTask, getTask, listTasks, updateTask } from '../../../services/tasks.ts';
import { TickATaskDone } from './TickATaskDone.ts';

const services = { addTask, deleteTask, getTask, listTasks, updateTask };

const seedOpenTask = async () => addTask({ task: { text: 'Tick me', dueDate: null, priority: 'normal' } });

const removeTask = async ({ id }: { id: string }) => {
    await deleteTask({ id }).catch(() => undefined);
};

test('Tick open task in all view: the task shows as done', async () => {
    const task = await seedOpenTask();
    try {
        const tickATaskDone = new TickATaskDone(services);
        await tickATaskDone.run({ id: task.id });
        const after = await getTask({ id: task.id });
        assert.equal(after.done, true);
    } finally {
        await removeTask({ id: task.id });
    }
});

test('Tick open task in open view: the task is removed from the Open list', async () => {
    const task = await seedOpenTask();
    try {
        const tickATaskDone = new TickATaskDone(services);
        await tickATaskDone.run({ id: task.id });
        const openTasks = await listTasks({ filter: { done: false } });
        assert.equal(openTasks.some((item) => item.id === task.id), false);
    } finally {
        await removeTask({ id: task.id });
    }
});
