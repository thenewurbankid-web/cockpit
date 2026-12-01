import test from 'node:test'
import assert from 'node:assert/strict'
import { handleNoPageNamedInThisPageSlot } from './handleNoPageNamedInThisPageSlot.ts'

test('start with no page name stays on the state with the No page message', async () => {
  const out = await handleNoPageNamedInThisPageSlot({ event: 'start', data: { pageName: null } })
  assert.deepEqual(out, { next: 'stay', shows: { message: 'No page named in This page slot' } })
})

test('the state only ever picks stay', async () => {
  const out = await handleNoPageNamedInThisPageSlot({ event: 'start', data: { pageName: null } })
  assert.equal(out.next, 'stay')
})

test('the output carries only next and shows', async () => {
  const out = await handleNoPageNamedInThisPageSlot({ event: 'start', data: { pageName: null } })
  assert.deepEqual(Object.keys(out).sort(), ['next', 'shows'])
  assert.deepEqual(Object.keys(out.shows), ['message'])
})
