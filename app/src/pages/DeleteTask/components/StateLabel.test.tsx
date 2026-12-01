import test from 'node:test';
import assert from 'node:assert/strict';
import { createElement } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { StateLabel } from './StateLabel.tsx';
import type { StateLabelProps } from './StateLabel.tsx';

const renderStateLabel = ({ props }: { props: StateLabelProps }): string =>
  renderToStaticMarkup(createElement(StateLabel, props));

test('shows the open task removed from list state name', () => {
  const markup = renderStateLabel({ props: { stateLabel: 'Open task removed from list' } });
  assert.ok(markup.includes('data-test-id="state-label"'));
  assert.ok(markup.includes('data-test-id="state-name"'));
  assert.ok(markup.includes('Open task removed from list'));
});

test('shows the done task removed from list state name', () => {
  const markup = renderStateLabel({ props: { stateLabel: 'Done task removed from list' } });
  assert.ok(markup.includes('data-test-id="state-label"'));
  assert.ok(markup.includes('data-test-id="state-name"'));
  assert.ok(markup.includes('Done task removed from list'));
});
