import test from 'node:test'
import assert from 'node:assert/strict'
import { renderToStaticMarkup } from 'react-dom/server'
import { EditTaskDueDate } from './EditTaskDueDate.tsx'

test('Current due date shown: first state data-test-ids are rendered', () => {
  const markup = renderToStaticMarkup(<EditTaskDueDate />)
  assert.match(markup, /data-test-id="edit-task-due-date-page"/)
  assert.match(markup, /data-test-id="current-due-date-shown"/)
})
