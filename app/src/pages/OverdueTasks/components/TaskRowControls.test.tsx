import test from 'node:test';
import assert from 'node:assert/strict';
import { createElement } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { TaskRowControls } from './TaskRowControls.tsx';
import type { TaskRow } from '../viewModels.ts';

const row: TaskRow = {
    id: 'task-3',
    text: 'Book dentist appointment',
    dueDateValue: '',
    dueText: 'No due date',
    priority: 'normal',
    statusText: 'Open',
    highlighted: false,
    highlightLabel: '',
};

const renderControls = (overrides: Partial<{ isDone: boolean }> = {}) =>
    renderToStaticMarkup(
        createElement(TaskRowControls, {
            row,
            isDone: overrides.isDone ?? false,
            onToggleDone: () => {},
            onEdit: () => {},
            onDelete: () => {},
        }),
    );

test('renders the done checkbox with data-test-id task-done-checkbox', () => {
    const html = renderControls();
    assert.match(html, /data-test-id="task-done-checkbox"/);
});

test('renders the edit button with data-test-id task-edit-button', () => {
    const html = renderControls();
    assert.match(html, /data-test-id="task-edit-button"/);
});

test('renders the delete button with data-test-id task-delete-button', () => {
    const html = renderControls();
    assert.match(html, /data-test-id="task-delete-button"/);
});

test('renders all three owned data-test-ids together when the task is done', () => {
    const html = renderControls({ isDone: true });
    assert.match(html, /data-test-id="task-done-checkbox"/);
    assert.match(html, /data-test-id="task-edit-button"/);
    assert.match(html, /data-test-id="task-delete-button"/);
});
