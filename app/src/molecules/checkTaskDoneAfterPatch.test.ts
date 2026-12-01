import test from 'node:test'
import assert from 'node:assert/strict'
import { checkTaskDoneAfterPatch } from './checkTaskDoneAfterPatch.ts'
import type { Task } from '../services/tasks.ts'

test('open task patched done reads as done', () => {
  const task: Task = { id: 't1', text: 'Buy milk', dueDate: null, priority: 'normal', done: false }
  assert.equal(checkTaskDoneAfterPatch({ task, done: true }), true)
})

test('done task patched undone reads as open', () => {
  const task: Task = { id: 't1', text: 'Buy milk', dueDate: null, priority: 'normal', done: true }
  assert.equal(checkTaskDoneAfterPatch({ task, done: false }), false)
})
