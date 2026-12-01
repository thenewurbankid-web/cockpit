import test from 'node:test';
import assert from 'node:assert/strict';
import { renderToStaticMarkup } from 'react-dom/server';
import { createElement } from 'react';
import { TaskListRow } from './TaskListRow.tsx';
import type { PriorityOption } from '../viewModels.ts';

const ownedTestIds = [
  'task-list',
  'task-item-task-2',
  'task-text-task-2',
  'task-due-task-2',
  'task-due-date-task-2',
  'task-task-1',
  'task-task-2',
  'task-task-3',
  'task-text-task-1',
  'task-text-task-3',
  'task-status-task-1',
  'task-status-task-2',
  'task-status-task-3',
  'task-due-task-1',
  'task-due-task-3',
];

const options: PriorityOption[] = [
  { value: 'low', label: 'low', checked: false },
  { value: 'normal', label: 'normal', checked: false },
  { value: 'high', label: 'high', checked: true },
];

const renderRow = () =>
  renderToStaticMarkup(
    createElement(TaskListRow, {
      priorityText: 'high',
      options,
      onPriorityPick: () => {},
    }),
  );

for (const testId of ownedTestIds) {
  test(`TaskListRow renders data-test-id ${testId}`, () => {
    assert.ok(renderRow().includes(`data-test-id="${testId}"`));
  });
}
