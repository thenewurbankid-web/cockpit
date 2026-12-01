import test from 'node:test';
import assert from 'node:assert/strict';
import { renderToStaticMarkup } from 'react-dom/server';
import { PageHeading } from './PageHeading.tsx';

const render = ({ title, state }: { title: string; state: string }) =>
  renderToStaticMarkup(<PageHeading title={title} state={state} />);

const hasTestId = ({ html, id }: { html: string; id: string }) =>
  html.includes(`data-test-id="${id}"`);

test('page-title is rendered', () => {
  const html = render({ title: 'Overdue Tasks', state: 'Overdue list on open' });
  assert.equal(hasTestId({ html, id: 'page-title' }), true);
});

test('page-title is an h1 showing the title', () => {
  const html = render({ title: 'Overdue Tasks', state: 'Overdue list on open' });
  assert.match(html, /<h1[^>]*data-test-id="page-title"[^>]*>Overdue Tasks<\/h1>|<h1[^>]*>Overdue Tasks<\/h1>/);
});

test('state-label is rendered', () => {
  const html = render({ title: 'Overdue Tasks', state: 'Overdue list on open' });
  assert.equal(hasTestId({ html, id: 'state-label' }), true);
});

test('page-state is rendered', () => {
  const html = render({ title: 'Overdue Tasks', state: 'Overdue list on open' });
  assert.equal(hasTestId({ html, id: 'page-state' }), true);
});

test('state-name is rendered', () => {
  const html = render({ title: 'Overdue Tasks', state: 'Overdue list on open' });
  assert.equal(hasTestId({ html, id: 'state-name' }), true);
});

test('state text is shown', () => {
  const html = render({ title: 'Overdue Tasks', state: 'Overdue list on open' });
  assert.match(html, />Overdue list on open</);
});
