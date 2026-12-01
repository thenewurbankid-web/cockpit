import test from 'node:test'
import assert from 'node:assert/strict'
import { isValidDueDate } from './isValidDueDate.ts'

test('refuses an impossible calendar date', () => {
  assert.equal(isValidDueDate({ dueDate: '2026-02-30' }), false)
})

test('accepts a null due date', () => {
  assert.equal(isValidDueDate({ dueDate: null }), true)
})
