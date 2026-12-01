import test from 'node:test'
import assert from 'node:assert/strict'
import { normalizeTaskText } from './normalizeTaskText.ts'

test('trims surrounding whitespace from task text', () => {
  assert.equal(normalizeTaskText({ text: '  Buy milk  ' }), 'Buy milk')
})

test('whitespace-only task text becomes empty', () => {
  assert.equal(normalizeTaskText({ text: '   ' }), '')
})
