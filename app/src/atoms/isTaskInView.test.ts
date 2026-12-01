import test from 'node:test'
import assert from 'node:assert/strict'
import { isTaskInView } from './isTaskInView.ts'

test('open task is in the open view', () => {
  const result = isTaskInView({
    task: { id: '2', text: 'Pay rent', dueDate: null, priority: 'normal', done: false },
    view: 'open',
  })
  assert.equal(result, true)
})

test('done task is not in the open view', () => {
  const result = isTaskInView({
    task: { id: '1', text: 'Buy milk', dueDate: null, priority: 'normal', done: true },
    view: 'open',
  })
  assert.equal(result, false)
})
