import test from 'node:test';
import assert from 'node:assert/strict';
import { createElement } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { TaskListSection } from './TaskListSection.tsx';
import type { TaskRowViewModel } from '../pages/AddTask/viewModels.ts';

const openRow: TaskRowViewModel = {
    id: 'task-7',
    text: 'Call the plumber',
    statusText: 'Open',
    dueDateText: 'No due date',
    priorityText: 'Normal',
    done: false,
    checkboxLabel: 'Mark Call the plumber as done',
};

const ownedTestIds = ['task-list-section', 'task-list'];

const rowTestIds = [
    'task-item-task-7',
    'task-done-checkbox-task-7',
    'task-text-task-7',
    'task-status-task-7',
    'task-due-date-task-7',
    'task-priority-task-7',
];

const renderSection = ({ taskRows }: { taskRows: TaskRowViewModel[] }): string =>
    renderToStaticMarkup(createElement(TaskListSection, { taskRows, onToggleDone: () => {} }));

const hasTestId = ({ markup, id }: { markup: string; id: string }): boolean =>
    markup.includes(`data-test-id="${id}"`);

test('New open task in task list shows the Tasks heading, the list and the open task row', () => {
    const markup = renderSection({ taskRows: [openRow] });

    assert.ok(markup.includes('<h2>Tasks</h2>'));

    for (const id of ownedTestIds) {
        assert.ok(hasTestId({ markup, id }), `missing ${id}`);
    }

    for (const id of rowTestIds) {
        assert.ok(hasTestId({ markup, id }), `missing ${id}`);
    }

    assert.ok(markup.includes('aria-label="Mark Call the plumber as done"'));
    assert.ok(markup.includes('Call the plumber'));
    assert.ok(markup.includes('Open'));
    assert.ok(markup.includes('No due date'));
    assert.ok(markup.includes('Normal'));
});

test('Open task removed from list renders the task list section and list with no rows left', () => {
    const markup = renderSection({ taskRows: [] });

    assert.ok(hasTestId({ markup, id: 'task-list-section' }));
    assert.ok(hasTestId({ markup, id: 'task-list' }));
    assert.equal(hasTestId({ markup, id: 'task-item-task-7' }), false);
});
