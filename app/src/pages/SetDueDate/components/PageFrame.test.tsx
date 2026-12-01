import test from 'node:test'
import assert from 'node:assert/strict'
import { createElement } from 'react'
import { renderToStaticMarkup } from 'react-dom/server'
import { PageFrame } from './PageFrame.tsx'
import type {
  DueDatePickedView,
  EmptyDueDateFieldView,
  HighlightView,
  SetDueDateViewModel,
  TaskListView,
  TaskRowView,
} from '../viewModels.ts'

const oneRow: TaskRowView = {
  id: 'task-1',
  text: 'Buy groceries for the week',
  dueDateText: '2026-12-01',
  priorityText: 'normal',
  statusText: 'open',
  highlighted: false,
}

const overdueRow: TaskRowView = {
  id: 'task-2',
  text: 'Pay electricity bill',
  dueDateText: '2026-11-28',
  priorityText: 'high',
  statusText: 'open',
  highlighted: true,
}

const noDateRow: TaskRowView = {
  id: 'task-3',
  text: 'Book dentist appointment',
  dueDateText: 'No due date',
  priorityText: 'low',
  statusText: 'open',
  highlighted: false,
}

const doneRow: TaskRowView = {
  id: 'task-4',
  text: 'Finish quarterly report draft',
  dueDateText: '2026-11-25',
  priorityText: 'high',
  statusText: 'done',
  highlighted: false,
}

const emptyDueDateView: EmptyDueDateFieldView = { fieldIsEmpty: true, taskRows: [] }
const datePickedView: DueDatePickedView = { fieldIsPicked: true, pickedDueDateText: '2026-12-01' }
const savedWithDateView: TaskListView = { taskRows: [oneRow] }
const savedWithNoDateView: TaskListView = { taskRows: [noDateRow] }
const overdueHighlightView: HighlightView = { highlighted: true, taskRows: [oneRow, overdueRow] }
const noHighlightView: HighlightView = { highlighted: false, taskRows: [doneRow] }
const highlightRemovedView: HighlightView = { highlighted: false, taskRows: [doneRow] }

const renderFrame = (input: { viewModel: SetDueDateViewModel }) =>
  renderToStaticMarkup(createElement(PageFrame, input.viewModel as any))

const hasTestId = (input: { html: string; testId: string }) =>
  input.html.includes(`data-test-id="${input.testId}"`)

test('empty due date field renders task-tracker-page and page-title', () => {
  const html = renderFrame({ viewModel: emptyDueDateView })
  assert.equal(hasTestId({ html, testId: 'task-tracker-page' }), true)
  assert.equal(hasTestId({ html, testId: 'page-title' }), true)
})

test('due date picked renders set-due-date-page and page-title', () => {
  const html = renderFrame({ viewModel: datePickedView })
  assert.equal(hasTestId({ html, testId: 'set-due-date-page' }), true)
  assert.equal(hasTestId({ html, testId: 'page-title' }), true)
})

test('task saved with due date renders page-set-due-date and page-title', () => {
  const html = renderFrame({ viewModel: savedWithDateView })
  assert.equal(hasTestId({ html, testId: 'page-set-due-date' }), true)
  assert.equal(hasTestId({ html, testId: 'page-title' }), true)
})

test('task saved with no date renders set-due-date-page and page-title', () => {
  const html = renderFrame({ viewModel: savedWithNoDateView })
  assert.equal(hasTestId({ html, testId: 'set-due-date-page' }), true)
  assert.equal(hasTestId({ html, testId: 'page-title' }), true)
})

test('overdue highlight shown renders set-due-date-page and page-title', () => {
  const html = renderFrame({ viewModel: overdueHighlightView })
  assert.equal(hasTestId({ html, testId: 'set-due-date-page' }), true)
  assert.equal(hasTestId({ html, testId: 'page-title' }), true)
})

test('no highlight shown renders set-due-date-page and page-title', () => {
  const html = renderFrame({ viewModel: noHighlightView })
  assert.equal(hasTestId({ html, testId: 'set-due-date-page' }), true)
  assert.equal(hasTestId({ html, testId: 'page-title' }), true)
})

test('highlight removed renders set-due-date-page and page-title', () => {
  const html = renderFrame({ viewModel: highlightRemovedView })
  assert.equal(hasTestId({ html, testId: 'set-due-date-page' }), true)
  assert.equal(hasTestId({ html, testId: 'page-title' }), true)
})
