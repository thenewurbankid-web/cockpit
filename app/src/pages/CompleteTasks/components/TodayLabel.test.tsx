import test from 'node:test';
import assert from 'node:assert/strict';
import { createElement } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { TodayLabel } from './TodayLabel.tsx';

test('TodayLabel renders the today-date data-test-id with the given date', () => {
    const markup = renderToStaticMarkup(createElement(TodayLabel, { today: '2026-11-30' }));
    assert.match(markup, /data-test-id="today-date"/);
    assert.match(markup, /Today: /);
    assert.match(markup, /2026-11-30/);
});
