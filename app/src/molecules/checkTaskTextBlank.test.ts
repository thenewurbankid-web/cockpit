import test from 'node:test'
import assert from 'node:assert/strict'
import { checkTaskTextBlank } from './checkTaskTextBlank.ts'

test('whitespace-only text is blank', () => {
  assert.equal(checkTaskTextBlank({ text: '   ' }), true)
})

test('text with words is not blank', () => {
  assert.equal(checkTaskTextBlank({ text: 'Buy milk' }), false)
})
