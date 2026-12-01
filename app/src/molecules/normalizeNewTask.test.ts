import test from 'node:test'
import assert from 'node:assert/strict'
import { normalizeNewTask } from './normalizeNewTask.ts'

test('trims text and keeps given due date and priority', () => {
  const result = normalizeNewTask({ text: '  Buy milk  ', dueDate: '2026-12-01', priority: 'high' })
  assert.deepEqual(result, { text: 'Buy milk', dueDate: '2026-12-01', priority: 'high' })
})

test('empty due date becomes null and unknown priority becomes normal', () => {
  const result = normalizeNewTask({ text: 'Call Sam', dueDate: '', priority: 'urgent' })
  assert.deepEqual(result, { text: 'Call Sam', dueDate: null, priority: 'normal' })
})
