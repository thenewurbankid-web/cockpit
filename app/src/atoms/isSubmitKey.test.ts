import test from 'node:test';
import assert from 'node:assert/strict';
import { isSubmitKey } from './isSubmitKey.ts';

test('returns true when the pressed key is Enter', () => {
  assert.equal(isSubmitKey({ key: 'Enter' }), true);
});

test('returns false when the pressed key is a letter', () => {
  assert.equal(isSubmitKey({ key: 'a' }), false);
});
