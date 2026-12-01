import test from 'node:test'
import assert from 'node:assert/strict'
import { createElement } from 'react'
import { renderToStaticMarkup } from 'react-dom/server'
import { TaskFilterNav } from './TaskFilterNav.tsx'

const noop = () => {}

const renderNav = ({ filterPressed }: { filterPressed: { open: boolean; done: boolean; all: boolean } }) =>
  renderToStaticMarkup(
    createElement(TaskFilterNav, {
      filterPressed,
      onChooseOpen: noop,
      onChooseDone: noop,
      onChooseAll: noop,
    }),
  )

test('renders the filter group with every filter button', () => {
  const html = renderNav({ filterPressed: { open: false, done: false, all: true } })
  assert.match(html, /data-test-id="filter-nav"/)
  assert.match(html, /data-test-id="filter-group"/)
  assert.match(html, /data-test-id="filter-open"/)
  assert.match(html, /data-test-id="filter-done"/)
  assert.match(html, /data-test-id="filter-all"/)
})

test('marks the All button pressed when All is chosen', () => {
  const html = renderNav({ filterPressed: { open: false, done: false, all: true } })
  assert.match(html, /data-test-id="filter-all"[^>]*aria-pressed="true"/)
  assert.match(html, /data-test-id="filter-open"[^>]*aria-pressed="false"/)
  assert.match(html, /data-test-id="filter-done"[^>]*aria-pressed="false"/)
})

test('marks the Open button pressed when Open is chosen', () => {
  const html = renderNav({ filterPressed: { open: true, done: false, all: false } })
  assert.match(html, /data-test-id="filter-open"[^>]*aria-pressed="true"/)
  assert.match(html, /data-test-id="filter-done"[^>]*aria-pressed="false"/)
  assert.match(html, /data-test-id="filter-all"[^>]*aria-pressed="false"/)
})

test('marks the Done button pressed when Done is chosen', () => {
  const html = renderNav({ filterPressed: { open: false, done: true, all: false } })
  assert.match(html, /data-test-id="filter-done"[^>]*aria-pressed="true"/)
  assert.match(html, /data-test-id="filter-open"[^>]*aria-pressed="false"/)
  assert.match(html, /data-test-id="filter-all"[^>]*aria-pressed="false"/)
})

test('renders each filter as a button with the Open, Done and All labels', () => {
  const html = renderNav({ filterPressed: { open: true, done: false, all: false } })
  assert.match(html, /<button[^>]*data-test-id="filter-open"[^>]*>Open<\/button>/)
  assert.match(html, /<button[^>]*data-test-id="filter-done"[^>]*>Done<\/button>/)
  assert.match(html, /<button[^>]*data-test-id="filter-all"[^>]*>All<\/button>/)
})

test('labels the nav as the task filter', () => {
  const html = renderNav({ filterPressed: { open: true, done: false, all: false } })
  assert.match(html, /<nav[^>]*aria-label="Task filter"/)
})
