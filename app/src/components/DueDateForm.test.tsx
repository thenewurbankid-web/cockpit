import test from 'node:test';
import assert from 'node:assert/strict';
import { renderToStaticMarkup } from 'react-dom/server';
import { createElement } from 'react';
import { DueDateForm } from './DueDateForm.tsx';
import type { DueDateFormProps } from './DueDateForm.tsx';

const render = (props: DueDateFormProps): string => renderToStaticMarkup(createElement(DueDateForm, props));

const hasTestId = (html: string, id: string): boolean => html.includes(`data-test-id="${id}"`);

test('Due date picked: due-date-form, due-date-input, picked-due-date and save-due-date-button are rendered', () => {
  const html = render({ fieldIsPicked: true, pickedDueDateText: '2026-12-01', dueDate: '2026-12-01', hasDueDate: true });
  assert.equal(hasTestId(html, 'due-date-form'), true);
  assert.equal(hasTestId(html, 'due-date-input'), true);
  assert.equal(hasTestId(html, 'picked-due-date'), true);
  assert.equal(hasTestId(html, 'save-due-date-button'), true);
});

test('No highlight shown: due-date-form, due-date-input and save-due-date-button are rendered', () => {
  const html = render({ dueDate: '2026-11-25', hasDueDate: true });
  assert.equal(hasTestId(html, 'due-date-form'), true);
  assert.equal(hasTestId(html, 'due-date-input'), true);
  assert.equal(hasTestId(html, 'save-due-date-button'), true);
});

test('Highlight removed: due-date-form, due-date-input, save-due-date-button and clear-due-date-button are rendered', () => {
  const html = render({ dueDate: '2026-11-25', hasDueDate: true });
  assert.equal(hasTestId(html, 'due-date-form'), true);
  assert.equal(hasTestId(html, 'due-date-input'), true);
  assert.equal(hasTestId(html, 'save-due-date-button'), true);
  assert.equal(hasTestId(html, 'clear-due-date-button'), true);
});

test('New due date picked on Edit Task Due Date: due-date-form, new-due-date-input, save-due-date-button and clear-due-date-button are rendered', () => {
  const html = render({ dueDate: '2026-12-03', hasDueDate: true, message: '', hasMessage: false });
  assert.equal(hasTestId(html, 'due-date-form'), true);
  assert.equal(hasTestId(html, 'new-due-date-input'), true);
  assert.equal(hasTestId(html, 'save-due-date-button'), true);
  assert.equal(hasTestId(html, 'clear-due-date-button'), true);
});

test('Cancel edit: cancel-edit-button is rendered when onCancel is given', () => {
  const html = render({ dueDate: '2026-12-03', hasDueDate: true, onCancel: () => {} });
  assert.equal(hasTestId(html, 'cancel-edit-button'), true);
});
