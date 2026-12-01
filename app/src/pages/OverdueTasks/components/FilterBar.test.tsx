import test from 'node:test'
import assert from 'node:assert/strict'
import { createElement } from 'react'
import { renderToStaticMarkup } from 'react-dom/server'
import { FilterBar } from './FilterBar.tsx'

type Filter = 'all' | 'open' | 'done'

const noop = () => {}

const renderFilterBar = ({ filter }: { filter: Filter }): string =>
  renderToStaticMarkup(
    createElement(FilterBar, {
      filter,
      onChooseAll: noop,
      onChooseOpen: noop,
      onChooseDone: noop,
    }),
  )

const hasTestId = ({ markup, testId }: { markup: string; testId: string }): boolean =>
  markup.includes(`data-test-id="${testId}"`)

const tagFor = ({ markup, testId }: { markup: string; testId: string }): string =>
  markup.match(new RegExp(`<[^>]*data-test-id="${testId}"[^>]*>`))?.[0] ?? ''

test('filter bar renders filter-bar', () => {
  const markup = renderFilterBar({ filter: 'open' })
  assert.equal(hasTestId({ markup, testId: 'filter-bar' }), true)
})

test('filter bar renders task-filter', () => {
  const markup = renderFilterBar({ filter: 'open' })
  assert.equal(hasTestId({ markup, testId: 'task-filter' }), true)
})

test('filter bar renders filter-all', () => {
  const markup = renderFilterBar({ filter: 'open' })
  assert.equal(hasTestId({ markup, testId: 'filter-all' }), true)
})

test('filter bar renders filter-open', () => {
  const markup = renderFilterBar({ filter: 'open' })
  assert.equal(hasTestId({ markup, testId: 'filter-open' }), true)
})

test('filter bar renders filter-done', () => {
  const markup = renderFilterBar({ filter: 'open' })
  assert.equal(hasTestId({ markup, testId: 'filter-done' }), true)
})

test('open is pressed on open list', () => {
  const markup = renderFilterBar({ filter: 'open' })
  assert.match(tagFor({ markup, testId: 'filter-open' }), /aria-pressed="true"/)
  assert.doesNotMatch(tagFor({ markup, testId: 'filter-all' }), /aria-pressed="true"/)
  assert.doesNotMatch(tagFor({ markup, testId: 'filter-done' }), /aria-pressed="true"/)
})

test('all is pressed when all is chosen', () => {
  const markup = renderFilterBar({ filter: 'all' })
  assert.match(tagFor({ markup, testId: 'filter-all' }), /aria-pressed="true"/)
  assert.doesNotMatch(tagFor({ markup, testId: 'filter-open' }), /aria-pressed="true"/)
  assert.doesNotMatch(tagFor({ markup, testId: 'filter-done' }), /aria-pressed="true"/)
})

test('done is pressed when done is chosen', () => {
  const markup = renderFilterBar({ filter: 'done' })
  assert.match(tagFor({ markup, testId: 'filter-done' }), /aria-pressed="true"/)
  assert.doesNotMatch(tagFor({ markup, testId: 'filter-all' }), /aria-pressed="true"/)
  assert.doesNotMatch(tagFor({ markup, testId: 'filter-open' }), /aria-pressed="true"/)
})
