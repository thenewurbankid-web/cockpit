import test from 'node:test'
import assert from 'node:assert/strict'
import { renderToStaticMarkup } from 'react-dom/server'
import { RemainingTaskRow } from './RemainingTaskRow.tsx'
import type { TaskRow } from '../viewModels.ts'

const task1Row: TaskRow = {
  id: 'task-1',
  text: 'Buy groceries for the week',
  dueDate: '',
  priority: 'normal',
  done: false,
}

test('RemainingTaskRow renders the data-test-ids it owns', () => {
  const html = renderToStaticMarkup(<RemainingTaskRow row={task1Row} />)
  assert.match(html, /data-test-id="task-row-task-1"/)
  assert.match(html, /data-test-id="task-id-task-1"/)
  assert.match(html, /data-test-id="task-text-task-1"/)
})

test('RemainingTaskRow shows the task id and text', () => {
  const html = renderToStaticMarkup(<RemainingTaskRow row={task1Row} />)
  assert.match(html, /data-test-id="task-id-task-1">task-1<\/span>/)
  assert.match(html, /data-test-id="task-text-task-1">Buy groceries for the week<\/span>/)
})
