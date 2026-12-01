import test from 'node:test'
import assert from 'node:assert/strict'
import { checkDueDateValid } from './checkDueDateValid.ts'

test('refuses a due date that is not a real calendar date', () => {
  assert.equal(checkDueDateValid({ dueDate: '2026-02-30' }), false)
})

test('accepts a due date that is a real calendar date', () => {
  assert.equal(checkDueDateValid({ dueDate: '2026-12-01' }), true)
})
