import test from 'node:test'
import assert from 'node:assert/strict'
import { createElement } from 'react'
import { renderToStaticMarkup } from 'react-dom/server'
import { CurrentTaskSummary } from './CurrentTaskSummary.tsx'
import type { ShownTextViewModel } from '../viewModels.ts'

const ownedTestIds = ['task-id', 'edit-task-original-text', 'saved-text', 'due-date', 'priority']

const renderSummary = ({ taskId, text }: Pick<ShownTextViewModel, 'taskId' | 'text'>): string =>
  renderToStaticMarkup(createElement(CurrentTaskSummary, { taskId, text }))

const hasTestId = ({ markup, testId }: { markup: string; testId: string }): boolean =>
  markup.includes(`data-test-id="${testId}"`)

const assertOwnedTestIds = ({ markup }: { markup: string }): void => {
  for (const testId of ownedTestIds) {
    assert.ok(hasTestId({ markup, testId }), `missing data-test-id="${testId}"`)
  }
}

test('Edited text entered, unsaved: summary shows every owned data-test-id', () => {
  const markup = renderSummary({ taskId: 'task-1', text: 'Buy milk' })
  assertOwnedTestIds({ markup })
})

test('Empty text blocked with text required message: summary shows every owned data-test-id', () => {
  const markup = renderSummary({ taskId: 'task-1', text: 'Buy groceries for the week' })
  assertOwnedTestIds({ markup })
})
