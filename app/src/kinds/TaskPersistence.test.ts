import test from 'node:test';
import assert from 'node:assert/strict';
import { TaskPersistence } from './TaskPersistence.ts';
import type { TaskPersistenceInput, TaskPersistenceResult, TaskServices } from './TaskPersistence.ts';
import type { Task } from '../services/tasks.ts';

type Store = { tasks: Map<string, Task>; count: number };

const createStore = (): Store => ({ tasks: new Map(), count: 0 });

const createServices = ({ store }: { store: Store }): TaskServices => ({
    listTasks: async () => [...store.tasks.values()],
    addTask: async ({ task }) => {
        store.count += 1;
        const created: Task = { id: String(store.count), done: false, ...task };
        store.tasks.set(created.id, created);
        return created;
    },
    updateTask: async ({ id, patch }) => {
        const updated = { ...store.tasks.get(id)!, ...patch } as Task;
        store.tasks.set(id, updated);
        return updated;
    },
    deleteTask: async ({ id }) => {
        store.tasks.delete(id);
    },
});

class TaskPersistenceApp extends TaskPersistence {
    async run(input: TaskPersistenceInput): Promise<TaskPersistenceResult> {
        if (input.action === 'list') return this.services.listTasks({ filter: input.filter });
        if (input.action === 'add') return this.services.addTask({ task: input.task });
        if (input.action === 'update') return this.services.updateTask({ id: input.id, patch: input.patch });
        return this.services.deleteTask({ id: input.id });
    }
}

const openApp = ({ store }: { store: Store }): TaskPersistenceApp =>
    new TaskPersistenceApp({ services: createServices({ store }) });

test('Reopen app shows saved tasks', async () => {
    const store = createStore();
    const app = openApp({ store });
    await app.run({ action: 'add', task: { text: 'Buy milk', dueDate: null, priority: 'normal' } });
    await app.run({ action: 'add', task: { text: 'Pay rent', dueDate: '2026-12-01', priority: 'high' } });

    const reopened = openApp({ store });
    const tasks = (await reopened.run({ action: 'list' })) as Task[];

    assert.deepEqual(
        tasks.map(({ text, dueDate, priority, done }) => ({ text, dueDate, priority, done })),
        [
            { text: 'Buy milk', dueDate: null, priority: 'normal', done: false },
            { text: 'Pay rent', dueDate: '2026-12-01', priority: 'high', done: false },
        ],
    );
});

test('Done state and details survive reopen', async () => {
    const store = createStore();
    const app = openApp({ store });
    const added = (await app.run({
        action: 'add',
        task: { text: 'File taxes', dueDate: '2026-12-15', priority: 'high' },
    })) as Task;
    await app.run({ action: 'update', id: added.id, patch: { done: true } });

    const reopened = openApp({ store });
    const tasks = (await reopened.run({ action: 'list' })) as Task[];

    assert.deepEqual(
        tasks.map(({ text, dueDate, priority, done }) => ({ text, dueDate, priority, done })),
        [{ text: 'File taxes', dueDate: '2026-12-15', priority: 'high', done: true }],
    );
});

test('Edits and deletes survive reopen', async () => {
    const store = createStore();
    const app = openApp({ store });
    const first = (await app.run({
        action: 'add',
        task: { text: 'Buy milk', dueDate: null, priority: 'normal' },
    })) as Task;
    const second = (await app.run({
        action: 'add',
        task: { text: 'Old idea', dueDate: null, priority: 'low' },
    })) as Task;
    await app.run({ action: 'add', task: { text: 'Pay rent', dueDate: null, priority: 'normal' } });
    await app.run({
        action: 'update',
        id: first.id,
        patch: { text: 'Buy oat milk', dueDate: '2026-12-05' },
    });
    await app.run({ action: 'delete', id: second.id });

    const reopened = openApp({ store });
    const tasks = (await reopened.run({ action: 'list' })) as Task[];

    assert.deepEqual(
        tasks.map(({ text, dueDate }) => ({ text, dueDate })),
        [
            { text: 'Buy oat milk', dueDate: '2026-12-05' },
            { text: 'Pay rent', dueDate: null },
        ],
    );
});
