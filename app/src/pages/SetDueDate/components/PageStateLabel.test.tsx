import test from 'node:test'
import assert from 'node:assert/strict'
import { createElement } from 'react'
import { renderToStaticMarkup } from 'react-dom/server'
import { PageStateLabel } from './PageStateLabel.tsx'
import type { DueDatePickedView, TaskListView, EmptyDueDateFieldView, TaskRowView } from '../viewModels.ts'

const makeRow = (input: { id: string; text: string; dueDateText: string; priorityText: string; statusText: string; highlighted: boolean }): TaskRowView => ({
  id: input.id,
  text: input.text,
  dueDateText: input.dueDateText,
  priorityText: input.priorityText,
  statusText: input.statusText,
  highlighted: input.highlighted
})

const renderLabel = (props: Parameters<typeof PageStateLabel>[0]): string =>
  renderToStaticMarkup(createElement(PageStateLabel, props))

const hasTestId = (input: { markup: string; testId: string }): boolean =>
  input.markup.includes(`data-test-id="${input.testId}"`)

test('Due date picked shows the page-state label', () => {
  const props: DueDatePickedView = { fieldIsPicked: true, pickedDueDateText: '2026-12-01' }
  const markup = renderLabel(props)
  assert.equal(hasTestId({ markup, testId: 'page-state' }), true)
})

test('Task saved with due date shows the state-name label', () => {
  const props: TaskListView = {
    taskRows: [
      makeRow({
        id: 'task-1',
        text: 'Buy groceries for the week',
        dueDateText: '2026-12-01',
        priorityText: 'normal',
        statusText: 'open',
        highlighted: false
      })
    ]
  }
  const markup = renderLabel(props)
  assert.equal(hasTestId({ markup, testId: 'state-name' }), true)
})

test('Task saved with no date shows the save-status label', () => {
  const props: EmptyDueDateFieldView = {
    fieldIsEmpty: true,
    taskRows: [
      makeRow({
        id: 'task-3',
        text: 'Book dentist appointment',
        dueDateText: 'No due date',
        priorityText: 'low',
        statusText: 'open',
        highlighted: false
      })
    ]
  }
  const markup = renderLabel(props)
  assert.equal(hasTestId({ markup, testId: 'save-status' }), true)
})
