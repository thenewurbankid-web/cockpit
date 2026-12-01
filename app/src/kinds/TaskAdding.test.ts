import test from 'node:test';
import assert from 'node:assert/strict';
import { TaskAdding } from './TaskAdding.ts';
import type { TaskAddingInput, TaskAddingDeps } from './TaskAdding.ts';
import type { Task, NewTask } from '../services/tasks.ts';
import { normalizeNewTask } from '../molecules/normalizeNewTask.ts';
import { checkTaskTextBlank } from '../molecules/checkTaskTextBlank.ts';

class ConcreteTaskAdding extends TaskAdding {
    async run(input: TaskAddingInput): Promise<Task> {
        if (checkTaskTextBlank({ text: input.text })) {
            throw new Error('Task text is blank');
        }
        const task: NewTask = normalizeNewTask({
            text: input.text,
            dueDate: input.dueDate,
            priority: input.priority,
        });
        return this.deps.addTask({ task });
    }
}

const makeDeps = ({ saved }: { saved: NewTask[] }): TaskAddingDeps => ({
    addTask: async ({ task }) => {
        saved.push(task);
        return { id: '1', done: false, ...task };
    },
});

test('Add task with Enter key: typed task appears as open', async () => {
    const saved: NewTask[] = [];
    const adding = new ConcreteTaskAdding({ deps: makeDeps({ saved }) });
    const result = await adding.run({ text: 'Buy milk' });
    assert.equal(result.text, 'Buy milk');
    assert.equal(result.done, false);
    assert.equal(saved.length, 1);
});

test('Add task with Add button: typed task is added as open', async () => {
    const saved: NewTask[] = [];
    const adding = new ConcreteTaskAdding({ deps: makeDeps({ saved }) });
    const result = await adding.run({ text: 'Walk dog', dueDate: null });
    assert.equal(result.text, 'Walk dog');
    assert.equal(result.done, false);
});

test('Add task by Enter uses normal priority when none chosen', async () => {
    const saved: NewTask[] = [];
    const adding = new ConcreteTaskAdding({ deps: makeDeps({ saved }) });
    await adding.run({ text: 'Read book' });
    assert.equal(saved[0].priority, 'normal');
});

test('Add task by Add button uses normal priority when none chosen', async () => {
    const saved: NewTask[] = [];
    const adding = new ConcreteTaskAdding({ deps: makeDeps({ saved }) });
    await adding.run({ text: 'Pay rent', dueDate: null, priority: undefined });
    assert.equal(saved[0].priority, 'normal');
});

test('Blank text is rejected and nothing is saved', async () => {
    const saved: NewTask[] = [];
    const adding = new ConcreteTaskAdding({ deps: makeDeps({ saved }) });
    await assert.rejects(() => adding.run({ text: '   ' }));
    assert.equal(saved.length, 0);
});
