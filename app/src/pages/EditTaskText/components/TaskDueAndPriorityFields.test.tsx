import test from 'node:test';
import assert from 'node:assert/strict';
import { createElement } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { TaskDueAndPriorityFields } from './TaskDueAndPriorityFields.tsx';
import type { EditFormShowingCurrentTaskTextViewModel } from '../viewModels.ts';

const viewModel: EditFormShowingCurrentTaskTextViewModel = {
    state: 'EditFormShowingCurrentTaskText',
    taskId: 'task-1',
    text: 'Buy groceries for the week',
    message: null,
    showsMessage: false,
};

const renderFields = () =>
    renderToStaticMarkup(
        createElement(TaskDueAndPriorityFields, {
            ...viewModel,
            onDueDateChange: () => {},
            onPriorityChange: () => {},
        }),
    );

test('renders the due date input with data-test-id edit-due-input', () => {
    assert.ok(renderFields().includes('data-test-id="edit-due-input"'));
});

test('renders the priority dropdown with data-test-id edit-priority-select', () => {
    assert.ok(renderFields().includes('data-test-id="edit-priority-select"'));
});

test('renders the normal priority option with data-test-id priority-normal', () => {
    assert.ok(renderFields().includes('data-test-id="priority-normal"'));
});
