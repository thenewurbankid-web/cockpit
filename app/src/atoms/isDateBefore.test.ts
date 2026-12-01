import test from 'node:test'
import assert from 'node:assert/strict'
import { isDateBefore } from './isDateBefore.ts'

test('returns true when the date is earlier than the other date', () => {
  assert.equal(isDateBefore({ date: '2026-11-29', other: '2026-11-30' }), true)
})

test('returns false when the dates are the same day', () => {
  assert.equal(isDateBefore({ date: '2026-11-30', other: '2026-11-30' }), false)
})
