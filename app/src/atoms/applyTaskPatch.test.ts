import test from 'node:test'
import assert from 'node:assert/strict'
import { applyTaskPatch } from './applyTaskPatch.ts'

test('copies done onto a task and leaves the original unchanged', () => {
  const task = { id: '1', text: 'Buy milk', dueDate: null, priority: 'normal' as const, done: false }
  const result = applyTaskPatch({ task, patch: { done: true } })
  assert.deepEqual(result, { id: '1', text: 'Buy milk', dueDate: null, priority: 'normal', done: true })
  assert.equal(task.done, false)
})

test('copies text onto a task and keeps the other fields', () => {
  const task = { id: '1', text: 'Buy milk', dueDate: null, priority: 'normal' as const, done: false }
  const result = applyTaskPatch({ task, patch: { text: 'Buy oat milk' } })
  assert.deepEqual(result, { id: '1', text: 'Buy oat milk', dueDate: null, priority: 'normal', done: false })
  assert.equal(task.text, 'Buy milk')
})
