import test from 'node:test';
import assert from 'node:assert/strict';
import { normalizeDueDate } from './normalizeDueDate.ts';

test('an empty due date becomes null', () => {
  assert.equal(normalizeDueDate({ dueDate: '' }), null);
});

test('a missing due date becomes null', () => {
  assert.equal(normalizeDueDate({}), null);
});

test('a non-empty due date is kept unchanged', () => {
  assert.equal(normalizeDueDate({ dueDate: '2026-12-05' }), '2026-12-05');
});
