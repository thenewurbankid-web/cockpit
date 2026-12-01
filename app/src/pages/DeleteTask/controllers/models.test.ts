import test from 'node:test';
import assert from 'node:assert/strict';
import { pageStateNames } from './models.ts';
import type {
    TaskListWithOpenTaskOut,
    TaskListWithDoneTaskOut,
    OpenTaskRemovedFromListOut,
    DoneTaskRemovedFromListOut,
} from './models.ts';

const sampleTask = ({ id, text }: { id: string; text: string }) => ({
    id,
    text,
    dueDate: null,
    priority: 'normal' as const,
    done: false,
});

const sampleDoneTask = ({ id, text }: { id: string; text: string }) => ({
    ...sampleTask({ id, text }),
    done: true,
});

test('pageStateNames lists every page state', () => {
    assert.deepEqual(pageStateNames, [
        'TaskListWithOpenTask',
        'TaskListWithDoneTask',
        'OpenTaskRemovedFromList',
        'DoneTaskRemovedFromList',
    ]);
});

test('TaskListWithOpenTask sample Out type-checks', () => {
    const out: TaskListWithOpenTaskOut = {
        next: 'openTaskDeleted',
        shows: { tasks: [sampleTask({ id: 't1', text: 'Delete an open task' })] },
    };
    assert.equal(out.next, 'openTaskDeleted');
    assert.equal(out.shows.tasks.length, 1);
});

test('TaskListWithDoneTask sample Out type-checks', () => {
    const out: TaskListWithDoneTaskOut = {
        next: 'doneTaskDeleted',
        shows: { tasks: [sampleDoneTask({ id: 't2', text: 'Delete a done task' })] },
    };
    assert.equal(out.next, 'doneTaskDeleted');
    assert.equal(out.shows.tasks[0].done, true);
});

test('OpenTaskRemovedFromList sample Out type-checks', () => {
    const out: OpenTaskRemovedFromListOut = {
        next: 'stay',
        shows: { removedTaskId: 't1', tasks: [] },
    };
    assert.equal(out.next, 'stay');
    assert.equal(out.shows.removedTaskId, 't1');
});

test('DoneTaskRemovedFromList sample Out type-checks', () => {
    const out: DoneTaskRemovedFromListOut = {
        next: 'stay',
        shows: { removedTaskId: 't2', tasks: [] },
    };
    assert.equal(out.next, 'stay');
    assert.equal(out.shows.removedTaskId, 't2');
});
