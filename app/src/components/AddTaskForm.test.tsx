import test from 'node:test';
import assert from 'node:assert/strict';
import { createElement } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { AddTaskForm } from './AddTaskForm.tsx';

const noop = () => {};

const renderForm = () =>
  renderToStaticMarkup(
    createElement(AddTaskForm, {
      text: '',
      dueDate: '',
      priority: 'normal',
      onTextChange: noop,
      onDueDateChange: noop,
      onPriorityChange: noop,
      onAdd: noop,
    }),
  );

const hasTestId = (input: { html: string; testId: string }) =>
  input.html.includes(`data-test-id="${input.testId}"`);

const ownedTestIds = [
  'add-task-form',
  'new-task-input',
  'new-task-due-date-input',
  'new-task-priority-select',
  'add-task-button',
];

for (const testId of ownedTestIds) {
  test(`renders element with data-test-id ${testId}`, () => {
    assert.equal(hasTestId({ html: renderForm(), testId }), true);
  });
}
