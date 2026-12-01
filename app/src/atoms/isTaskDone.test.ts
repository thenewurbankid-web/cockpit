import test from 'node:test'
import assert from 'node:assert/strict'
import { isTaskDone } from './isTaskDone.ts'
import type { Task } from '../services/tasks.ts'

const doneTask: Task = { id: '1', text: 'Buy milk', dueDate: null, priority: 'normal', done: true }
const openTask: Task = { id: '2', text: 'Pay rent', dueDate: '2026-11-01', priority: 'high', done: false }

const checkDone = ({ task }: { task: Task }): boolean => isTaskDone({ task })

test('isTaskDone returns true for a done task', () => {
  assert.equal(checkDone({ task: doneTask }), true)
})

test('isTaskDone returns false for an open task', () => {
  assert.equal(checkDone({ task: openTask }), false)
})
