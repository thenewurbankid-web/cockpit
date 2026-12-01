import test from 'node:test';
import assert from 'node:assert/strict';
import { addTaskStates } from './models.ts';
import type {
    EmptyTaskTextBoxIn,
    EmptyTaskTextBoxOut,
    TaskTextTypedInBoxIn,
    TaskTextTypedInBoxOut,
    NewOpenTaskInTaskListIn,
    NewOpenTaskInTaskListOut,
} from './models.ts';
import type { Task } from '../../../services/tasks.ts';

const draft: EmptyTaskTextBoxOut['shows'] = {
    text: 'Buy milk',
    dueDate: null,
    priority: 'normal',
};

const task: Task = {
    id: '1',
    text: 'Buy milk',
    dueDate: null,
    priority: 'normal',
    done: false,
};

test('addTaskStates lists every page state in order', () => {
    assert.deepEqual([...addTaskStates], [
        'EmptyTaskTextBox',
        'TaskTextTypedInBox',
        'NewOpenTaskInTaskList',
    ]);
});

test('EmptyTaskTextBox In and Out sample type-check and hold their values', () => {
    const input: EmptyTaskTextBoxIn = { event: 'start', data: {} };
    const output: EmptyTaskTextBoxOut = { next: 'taskTextTyped', shows: draft };
    assert.equal(input.event, 'start');
    assert.deepEqual(input.data, {});
    assert.equal(output.next, 'taskTextTyped');
    assert.deepEqual(output.shows, draft);
});

test('TaskTextTypedInBox In and Out sample type-check and hold their values', () => {
    const input: TaskTextTypedInBoxIn = { event: 'taskTextTyped', data: draft };
    const output: TaskTextTypedInBoxOut = { next: 'addTaskRequested', shows: draft };
    assert.equal(input.event, 'taskTextTyped');
    assert.deepEqual(input.data, draft);
    assert.equal(output.next, 'addTaskRequested');
    assert.deepEqual(output.shows, draft);
});

test('NewOpenTaskInTaskList In and Out sample type-check and hold their values', () => {
    const inputByEnter: NewOpenTaskInTaskListIn = { event: 'taskAddedInOneStep', data: draft };
    const inputByButton: NewOpenTaskInTaskListIn = { event: 'addTaskRequested', data: draft };
    const output: NewOpenTaskInTaskListOut = { next: 'stay', shows: { task } };
    assert.equal(inputByEnter.event, 'taskAddedInOneStep');
    assert.equal(inputByButton.event, 'addTaskRequested');
    assert.equal(output.next, 'stay');
    assert.deepEqual(output.shows.task, task);
});
