import { test } from 'node:test'
import assert from 'node:assert/strict'
import { renderToStaticMarkup } from 'react-dom/server'
import { createElement } from 'react'
import { TaskListItem } from './TaskListItem.tsx'
import type { EditTaskTextViewModel } from '../viewModels.ts'

test('Saved task showing new text renders its task item and new text', () => {
  const props: EditTaskTextViewModel = {
    state: 'SavedTaskShowingNewText',
    taskId: 'task-1',
    text: 'Buy oat milk for the week',
    message: null,
    showsMessage: false,
  }
  const html = renderToStaticMarkup(createElement(TaskListItem, props))
  assert.match(html, /data-test-id="task-item"/)
  assert.match(html, /data-test-id="task-text"[^>]*>Buy oat milk for the week</)
})

test('Edit cancelled, original text kept renders its task item and original text', () => {
  const props: EditTaskTextViewModel = {
    state: 'EditCancelledOriginalTextKept',
    taskId: 'task-7',
    text: 'Buy milk',
    message: null,
    showsMessage: false,
  }
  const html = renderToStaticMarkup(createElement(TaskListItem, props))
  assert.match(html, /data-test-id="task-item"/)
  assert.match(html, /data-test-id="task-text"[^>]*>Buy milk</)
})
