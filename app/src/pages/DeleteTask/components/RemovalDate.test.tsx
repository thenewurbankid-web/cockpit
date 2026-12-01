import test from 'node:test';
import assert from 'node:assert/strict';
import { createElement } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { RemovalDate } from './RemovalDate.tsx';

const todayIso = () => new Date().toISOString().slice(0, 10);

test('Open task removed from list shows the removed-on date', () => {
    const html = renderToStaticMarkup(createElement(RemovalDate, { stateLabel: 'Open task removed from list' }));
    assert.ok(html.includes('data-test-id="removed-on"'));
    assert.ok(html.includes('Removed on'));
    assert.ok(html.includes(todayIso()));
    assert.equal(html.includes('data-test-id="today"'), false);
});

test('Done task removed from list shows today', () => {
    const html = renderToStaticMarkup(createElement(RemovalDate, { stateLabel: 'Done task removed from list' }));
    assert.ok(html.includes('data-test-id="today"'));
    assert.ok(html.includes('Today is'));
    assert.ok(html.includes(todayIso()));
    assert.equal(html.includes('data-test-id="removed-on"'), false);
});
