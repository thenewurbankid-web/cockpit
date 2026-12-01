import test from 'node:test';
import assert from 'node:assert/strict';
import { renderToStaticMarkup } from 'react-dom/server';
import { createElement } from 'react';
import { TodayDate } from './TodayDate.tsx';

const baseState = 'DoneOrUndatedTaskNotHighlighted';

const todayIsoDate = (): string => {
  const date = new Date();
  return `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, '0')}-${String(date.getDate()).padStart(2, '0')}`;
};

test('TodayDate renders the today-date element', () => {
  const html = renderToStaticMarkup(createElement(TodayDate, { state: baseState }));
  assert.match(html, /data-test-id="today-date"/);
});

test('TodayDate renders the today time element with its datetime', () => {
  const isoDate = todayIsoDate();
  const html = renderToStaticMarkup(createElement(TodayDate, { state: baseState }));
  assert.match(html, new RegExp(`<time datetime="${isoDate}">${isoDate}</time>`));
});

test('TodayDate renders the today label text', () => {
  const html = renderToStaticMarkup(createElement(TodayDate, { state: baseState }));
  assert.match(html, /Today: /);
});
