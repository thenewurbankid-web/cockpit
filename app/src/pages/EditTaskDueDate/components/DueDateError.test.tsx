import test from 'node:test';
import assert from 'node:assert/strict';
import { renderToStaticMarkup } from 'react-dom/server';
import { createElement } from 'react';
import { DueDateError } from './DueDateError.tsx';

const renderError = (props: Parameters<typeof DueDateError>[0]) => renderToStaticMarkup(createElement(DueDateError, props));

const hasTestId = ({ html, id }: { html: string; id: string }) => html.includes(`data-test-id="${id}"`);

test('Current due date shown renders the due-date-error slot', () => {
  const html = renderError({ state: 'CurrentDueDateShown', message: '', hasMessage: false });
  assert.equal(hasTestId({ html, id: 'due-date-error' }), true);
});

test('Due date cleared, no due date renders the due-date-message with No due date', () => {
  const html = renderError({ state: 'DueDateClearedNoDueDate', message: 'No due date', hasMessage: true });
  assert.equal(hasTestId({ html, id: 'due-date-message' }), true);
  assert.match(html, /No due date/);
});

test('Invalid date refused, old date kept renders the due-date-error alert', () => {
  const message = '2026-02-31 is not a real date. The old due date stays: 2026-11-28.';
  const html = renderError({ state: 'InvalidDateRefusedOldDateKept', message, hasMessage: true });
  assert.equal(hasTestId({ html, id: 'due-date-error' }), true);
  assert.match(html, /role="alert"/);
  assert.match(html, /2026-02-31 is not a real date/);
});
