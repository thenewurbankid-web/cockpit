import test from 'node:test';
import assert from 'node:assert/strict';
import { createElement } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { TaskRow } from './TaskRow.tsx';
import type { TaskRowViewModel } from '../pages/AddTask/viewModels.ts';

const noop = () => {};

const taskRowFor = ({ id, text, done }: { id: string; text: string; done: boolean }): TaskRowViewModel => ({
    id,
    text,
    statusText: done ? 'Done' : 'Open',
    dueDateText: 'No due date',
    priorityText: 'Normal',
    done,
    checkboxLabel: `Mark ${text} as ${done ? 'open' : 'done'}`,
});

const renderRow = ({ row }: { row: TaskRowViewModel }) =>
    renderToStaticMarkup(createElement(TaskRow, { ...row, onToggleDone: noop, onDelete: noop }));

const assertHasTestIds = ({ markup, ids }: { markup: string; ids: string[] }) => {
    for (const id of ids) {
        assert.ok(markup.includes(`data-test-id="${id}"`), `missing data-test-id ${id}`);
    }
};

test('New open task in task list shows its item, checkbox, text, status, due date and priority', () => {
    const markup = renderRow({ row: taskRowFor({ id: 'task-7', text: 'Call the plumber', done: false }) });
    assertHasTestIds({
        markup,
        ids: [
            'task-item-task-7',
            'task-done-checkbox-task-7',
            'task-text-task-7',
            'task-status-task-7',
            'task-due-date-task-7',
            'task-priority-task-7',
        ],
    });
});

test('New open task shows its text, status, due date and priority values', () => {
    const markup = renderRow({ row: taskRowFor({ id: 'task-7', text: 'Call the plumber', done: false }) });
    assert.ok(markup.includes('Call the plumber'));
    assert.ok(markup.includes('Open'));
    assert.ok(markup.includes('No due date'));
    assert.ok(markup.includes('Normal'));
});

test('Open task ticked done shows the checkbox checked and status Done', () => {
    const markup = renderRow({ row: taskRowFor({ id: 'task-4', text: 'Finish quarterly report draft', done: true }) });
    assertHasTestIds({
        markup,
        ids: [
            'task-item-task-4',
            'task-done-checkbox-task-4',
            'task-text-task-4',
            'task-status-task-4',
            'task-due-date-task-4',
            'task-priority-task-4',
        ],
    });
    assert.ok(markup.includes('Done'));
    assert.ok(markup.includes('checked'));
});

test('Done task unticked back to open shows the checkbox unchecked and status Open', () => {
    const markup = renderRow({ row: taskRowFor({ id: 'task-2', text: 'Pay the electricity bill', done: false }) });
    assert.ok(markup.includes('Open'));
    assert.ok(!markup.includes('checked'));
});

test('Task row shows the delete control for its task', () => {
    const markup = renderRow({ row: taskRowFor({ id: 'task-1', text: 'Buy groceries for the week', done: false }) });
    assertHasTestIds({ markup, ids: ['delete-task-button-task-1'] });
});

test('Task row keeps its text after an edit to the task text', () => {
    const markup = renderRow({ row: taskRowFor({ id: 'task-5', text: 'Renew passport', done: false }) });
    assertHasTestIds({
        markup,
        ids: ['task-item-task-5', 'task-text-task-5', 'task-status-task-5', 'task-priority-task-5'],
    });
    assert.ok(markup.includes('Renew passport'));
});

test('Task row shows a saved due date in place of No due date', () => {
    const row: TaskRowViewModel = {
        ...taskRowFor({ id: 'task-1', text: 'Buy groceries for the week', done: false }),
        dueDateText: '2026-12-01',
    };
    const markup = renderRow({ row });
    assertHasTestIds({ markup, ids: ['task-due-date-task-1'] });
    assert.ok(markup.includes('2026-12-01'));
});

test('Task row shows the chosen priority', () => {
    const row: TaskRowViewModel = {
        ...taskRowFor({ id: 'task-2', text: 'Pay the electricity bill', done: false }),
        priorityText: 'High',
    };
    const markup = renderRow({ row });
    assertHasTestIds({ markup, ids: ['task-priority-task-2'] });
    assert.ok(markup.includes('High'));
});
