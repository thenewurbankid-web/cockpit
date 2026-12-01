import test from 'node:test'
import assert from 'node:assert/strict'
import { createElement } from 'react'
import { renderToStaticMarkup } from 'react-dom/server'
import { TaskHighlight } from './TaskHighlight.tsx'

test('overdue open task shows the overdue marker', () => {
  const markup = renderToStaticMarkup(
    createElement(TaskHighlight, { id: 'task-2', highlighted: true, highlightLabel: 'Overdue' }),
  )
  assert.ok(markup.includes('data-test-id="task-overdue-task-2"'))
  assert.ok(markup.includes('Overdue'))
})

test('done or undated task task-3 shows not highlighted', () => {
  const markup = renderToStaticMarkup(
    createElement(TaskHighlight, { id: 'task-3', highlighted: false, highlightLabel: 'Not highlighted' }),
  )
  assert.ok(markup.includes('data-test-id="task-highlight-task-3"'))
  assert.ok(markup.includes('Not highlighted'))
})

test('done or undated task task-4 shows not highlighted', () => {
  const markup = renderToStaticMarkup(
    createElement(TaskHighlight, { id: 'task-4', highlighted: false, highlightLabel: 'Not highlighted' }),
  )
  assert.ok(markup.includes('data-test-id="task-highlight-task-4"'))
  assert.ok(markup.includes('Not highlighted'))
})

test('highlight removed after due date moved shows not highlighted', () => {
  const markup = renderToStaticMarkup(
    createElement(TaskHighlight, { id: 'task-2', highlighted: false, highlightLabel: 'Not highlighted' }),
  )
  assert.ok(markup.includes('Not highlighted'))
  assert.ok(!markup.includes('data-test-id="task-overdue-task-2"'))
})
