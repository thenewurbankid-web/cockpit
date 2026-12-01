import test from 'node:test'
import assert from 'node:assert/strict'
import { isBlankText } from './isBlankText.ts'

test('returns false for text with content', () => {
  assert.equal(isBlankText({ text: 'Buy milk' }), false)
})

test('returns true for whitespace-only text', () => {
  assert.equal(isBlankText({ text: '  ' }), true)
})
