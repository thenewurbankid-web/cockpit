import test from 'node:test';
import assert from 'node:assert/strict';
import { createElement } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { RemovedTaskCard } from './RemovedTaskCard.tsx';
import type { TaskRow } from '../viewModels.ts';

const ownedTestIds = [
  'removed-task',
  'task-id',
  'task-text',
  'task-due-date',
  'task-priority',
  'task-done',
  'removed-task-id',
  'removed-task-text',
  'removed-task-due',
  'removed-task-priority',
];

const openTask: TaskRow = {
  id: 'task-3',
  text: 'Book dentist appointment',
  dueDate: '',
  priority: 'low',
  done: false,
};

const doneTask: TaskRow = {
  id: 'task-4',
  text: 'Finish quarterly report draft',
  dueDate: '2026-11-25',
  priority: 'high',
  done: true,
};

function renderCard({ task }: { task: TaskRow }): string {
  return renderToStaticMarkup(createElement(RemovedTaskCard, task));
}

function hasTestId({ markup, testId }: { markup: string; testId: string }): boolean {
  return markup.includes(`data-test-id="${testId}"`);
}

test('open removed task card renders every owned data-test-id', () => {
  const markup = renderCard({ task: openTask });
  for (const testId of ownedTestIds) {
    assert.equal(hasTestId({ markup, testId }), true, testId);
  }
});

test('done removed task card renders every owned data-test-id', () => {
  const markup = renderCard({ task: doneTask });
  for (const testId of ownedTestIds) {
    assert.equal(hasTestId({ markup, testId }), true, testId);
  }
});

test('open removed task card shows its id and text', () => {
  const markup = renderCard({ task: openTask });
  assert.ok(markup.includes('task-3'));
  assert.ok(markup.includes('Book dentist appointment'));
});

test('open removed task card shows low priority and not done', () => {
  const markup = renderCard({ task: openTask });
  assert.ok(markup.includes('low'));
  assert.ok(markup.includes('false'));
});

test('done removed task card shows its due date, priority and done status', () => {
  const markup = renderCard({ task: doneTask });
  assert.ok(markup.includes('2026-11-25'));
  assert.ok(markup.includes('high'));
  assert.ok(markup.includes('true'));
});

test('done removed task card shows its id and text', () => {
  const markup = renderCard({ task: doneTask });
  assert.ok(markup.includes('task-4'));
  assert.ok(markup.includes('Finish quarterly report draft'));
});
