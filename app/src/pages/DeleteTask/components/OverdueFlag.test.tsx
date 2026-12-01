import test from 'node:test'
import assert from 'node:assert/strict'
import { createElement } from 'react'
import { renderToStaticMarkup } from 'react-dom/server'
import { OverdueFlag } from './OverdueFlag.tsx'
import type { TaskRow } from '../viewModels.ts'

const overdueRow: TaskRow = {
  id: 'task-2',
  text: 'Pay electricity bill',
  dueDate: '2026-11-28',
  priority: 'normal',
  done: false,
}

const renderFlag = ({ row }: { row: TaskRow }): string =>
  renderToStaticMarkup(createElement(OverdueFlag, { row }))

test('Open task with due date before today is flagged overdue', () => {
  const html = renderFlag({ row: overdueRow })
  assert.ok(html.includes('data-test-id="task-overdue-flag-task-2"'))
})
