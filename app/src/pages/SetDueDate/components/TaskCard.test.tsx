import test from 'node:test'
import assert from 'node:assert/strict'
import { createElement } from 'react'
import { renderToStaticMarkup } from 'react-dom/server'
import { TaskCard } from './TaskCard.tsx'
import type { TaskRowView } from '../viewModels.ts'

const openRow: TaskRowView = {
  id: 'task-1',
  text: 'Buy groceries for the week',
  dueDateText: '2026-12-01',
  priorityText: 'normal',
  statusText: 'Open',
  highlighted: false,
}

const doneRow: TaskRowView = {
  id: 'task-4',
  text: 'Finish quarterly report draft',
  dueDateText: '2026-11-25',
  priorityText: 'high',
  statusText: 'Done',
  highlighted: false,
}

const ownedTestIds = [
  'task-card',
  'task-id',
  'task-item',
  'task-text',
  'task-priority',
  'task-done',
  'task-due-date',
]

const renderCard = (input: { row: TaskRowView }): string =>
  renderToStaticMarkup(createElement(TaskCard, input.row))

const hasTestId = (input: { markup: string; testId: string }): boolean =>
  input.markup.includes(`data-test-id="${input.testId}"`)

const hasText = (input: { markup: string; text: string }): boolean =>
  input.markup.includes(input.text)

test('Due date picked: TaskCard renders every data-test-id it owns', () => {
  const markup = renderCard({ row: openRow })
  for (const testId of ownedTestIds) {
    assert.ok(hasTestId({ markup, testId }), `missing data-test-id ${testId}`)
  }
})

test('Due date picked: TaskCard shows the task id, text, priority and due date', () => {
  const markup = renderCard({ row: openRow })
  assert.ok(hasText({ markup, text: openRow.id }))
  assert.ok(hasText({ markup, text: openRow.text }))
  assert.ok(hasText({ markup, text: openRow.priorityText }))
  assert.ok(hasText({ markup, text: openRow.dueDateText }))
})

test('Highlight removed: TaskCard renders a done high-priority task with its status', () => {
  const markup = renderCard({ row: doneRow })
  for (const testId of ownedTestIds) {
    assert.ok(hasTestId({ markup, testId }), `missing data-test-id ${testId}`)
  }
  assert.ok(hasText({ markup, text: doneRow.id }))
  assert.ok(hasText({ markup, text: doneRow.text }))
  assert.ok(hasText({ markup, text: doneRow.priorityText }))
  assert.ok(hasText({ markup, text: doneRow.statusText }))
  assert.ok(hasText({ markup, text: doneRow.dueDateText }))
})
