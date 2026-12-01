import test from 'node:test';
import assert from 'node:assert/strict';
import { pickPriorityOrNormal } from './pickPriorityOrNormal.ts';

test('returns the chosen priority when it is high', () => {
  assert.equal(pickPriorityOrNormal({ priority: 'high' }), 'high');
});

test('returns normal when no priority is given', () => {
  assert.equal(pickPriorityOrNormal({ priority: null }), 'normal');
});
