import test from 'node:test';
import assert from 'node:assert/strict';
import { renderToStaticMarkup } from 'react-dom/server';
import { createElement } from 'react';
import { EditedTaskCard } from './EditedTaskCard.tsx';

const props = {
    id: 'task-1',
    text: 'Buy groceries for the week',
    dueDate: '2026-12-01',
    priority: 'normal',
};

const render = (overrides = {}) =>
    renderToStaticMarkup(createElement(EditedTaskCard, { ...props, ...overrides }));

test('renders the edited task section', () => {
    const html = render();
    assert.match(html, /data-test-id="edited-task"/);
});

test('renders the task id', () => {
    const html = render();
    assert.match(html, /data-test-id="edited-task-id"[^>]*>task-1</);
});

test('renders the task text', () => {
    const html = render();
    assert.match(html, /data-test-id="edited-task-text"[^>]*>Buy groceries for the week</);
});

test('renders the new due date on a time element', () => {
    const html = render();
    assert.match(html, /<time data-test-id="edited-task-due-date" datetime="2026-12-01">2026-12-01<\/time>/);
});

test('renders the priority', () => {
    const html = render();
    assert.match(html, /data-test-id="edited-task-priority"[^>]*>normal</);
});

test('renders the due date from the given props', () => {
    const html = render({ dueDate: '2027-01-15' });
    assert.match(html, /datetime="2027-01-15"/);
    assert.match(html, />2027-01-15<\/time>/);
});

test('renders the priority from the given props', () => {
    const html = render({ priority: 'high' });
    assert.match(html, /data-test-id="edited-task-priority"[^>]*>high</);
});
