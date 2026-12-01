import { test } from 'node:test';
import assert from 'node:assert/strict';
import { createElement } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { TaskTextForm } from './TaskTextForm.tsx';

const noop = (): void => {};

const ownedTestIds = ['add-task-form', 'task-text-input', 'add-task-button'];

const renderForm = ({ boxText }: { boxText: string }): string =>
  renderToStaticMarkup(
    createElement(TaskTextForm, { boxText, onTextChange: noop, onAddSubmit: noop }),
  );

const hasTestId = ({ html, testId }: { html: string; testId: string }): boolean =>
  html.includes(`data-test-id="${testId}"`);

const assertOwnedTestIds = ({ html }: { html: string }): void => {
  for (const testId of ownedTestIds) {
    assert.ok(hasTestId({ html, testId }), `missing data-test-id ${testId}`);
  }
};

test('empty task text box shows the form, task input and add button', () => {
  const html = renderForm({ boxText: '' });
  assertOwnedTestIds({ html });
  assert.ok(html.includes('for="task-text"'));
  assert.ok(html.includes('>Task</label>'));
});

test('task text typed in box keeps the typed text in the input', () => {
  const text = 'Call the plumber about the kitchen sink';
  const html = renderForm({ boxText: text });
  assertOwnedTestIds({ html });
  assert.ok(html.includes(`value="${text}"`));
});

test('new open task in task list shows the form with an empty input', () => {
  const html = renderForm({ boxText: '' });
  assertOwnedTestIds({ html });
  assert.ok(html.includes('type="submit"'));
});
