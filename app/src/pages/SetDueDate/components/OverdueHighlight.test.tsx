import test from 'node:test'
import assert from 'node:assert/strict'
import { createElement } from 'react'
import { renderToStaticMarkup } from 'react-dom/server'
import { OverdueHighlight } from './OverdueHighlight.tsx'
import type { HighlightView, TaskRowView } from '../viewModels.ts'

const openTaskRow: TaskRowView = {
  id: 'task-1',
  text: 'Buy groceries for the week',
  dueDateText: '2026-12-01',
  priorityText: 'normal',
  statusText: 'open',
  highlighted: false,
}

const overdueTaskRow: TaskRowView = {
  id: 'task-2',
  text: 'Pay electricity bill',
  dueDateText: '2026-11-28',
  priorityText: 'high',
  statusText: 'open',
  highlighted: true,
}

const unhighlightedOverdueTaskRow: TaskRowView = {
  ...overdueTaskRow,
  highlighted: false,
}

const renderHighlight = (props: HighlightView): string =>
  renderToStaticMarkup(createElement(OverdueHighlight, props))

test('Overdue highlight shown renders the overdue marker and status line', () => {
  const html = renderHighlight({
    highlighted: true,
    taskRows: [openTaskRow, overdueTaskRow],
  })

  assert.match(html, /data-test-id="overdue-highlight-task-2"/)
  assert.match(html, /data-test-id="highlight-status"/)
})

test('No highlight shown renders the status line without the overdue marker', () => {
  const html = renderHighlight({
    highlighted: false,
    taskRows: [openTaskRow],
  })

  assert.match(html, /data-test-id="highlight-status"/)
  assert.doesNotMatch(html, /data-test-id="overdue-highlight-task-2"/)
})

test('Highlight removed renders the status line without the overdue marker', () => {
  const html = renderHighlight({
    highlighted: false,
    taskRows: [unhighlightedOverdueTaskRow],
  })

  assert.match(html, /data-test-id="highlight-status"/)
  assert.doesNotMatch(html, /data-test-id="overdue-highlight-task-2"/)
})
