import test from 'node:test';
import assert from 'node:assert/strict';
import { renderToStaticMarkup } from 'react-dom/server';
import { createElement } from 'react';
import { StatusLine } from './StatusLine.tsx';

type StatusLineProps = Parameters<typeof StatusLine>[0];

const renderStatusLine = (props: StatusLineProps): string =>
  renderToStaticMarkup(createElement(StatusLine, props));

const hasTestId = ({ markup, testId }: { markup: string; testId: string }): boolean =>
  markup.includes(`data-test-id="${testId}"`);

test('Current due date shown renders page-state and edit-status', () => {
  const markup = renderStatusLine({
    state: 'CurrentDueDateShown',
    message: '',
    hasMessage: false,
  });
  assert.equal(hasTestId({ markup, testId: 'page-state' }), true);
  assert.equal(hasTestId({ markup, testId: 'edit-status' }), true);
});

test('Edit saved with new due date shows the saved confirmation in edit-status', () => {
  const markup = renderStatusLine({
    state: 'EditSavedWithNewDueDate',
    message: 'Edit saved with new due date',
    hasMessage: true,
  });
  assert.equal(hasTestId({ markup, testId: 'page-state' }), true);
  assert.equal(hasTestId({ markup, testId: 'edit-status' }), true);
  assert.equal(markup.includes('Edit saved with new due date</p>'), true);
});

test('Invalid date refused, old date kept renders page-state and edit-status with the refusal message', () => {
  const markup = renderStatusLine({
    state: 'InvalidDateRefusedOldDateKept',
    message: '2026-02-31 is not a real date. The old due date stays: 2026-11-28.',
    hasMessage: true,
  });
  assert.equal(hasTestId({ markup, testId: 'page-state' }), true);
  assert.equal(hasTestId({ markup, testId: 'edit-status' }), true);
  assert.equal(
    markup.includes('2026-02-31 is not a real date. The old due date stays: 2026-11-28.</p>'),
    true,
  );
});
