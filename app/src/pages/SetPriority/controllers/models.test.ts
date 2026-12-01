import test from 'node:test'
import assert from 'node:assert/strict'
import {
  setPriorityStateNames,
  type NormalSelectedByDefaultIn,
  type NormalSelectedByDefaultOut,
  type LowPriorityPickedIn,
  type LowPriorityPickedOut,
  type HighPriorityPickedIn,
  type HighPriorityPickedOut,
  type PickedPriorityShownOnTaskIn,
  type PickedPriorityShownOnTaskOut,
  type SavedPriorityRestoredAfterReopenIn,
  type SavedPriorityRestoredAfterReopenOut,
} from './models.ts'

test('state names hold every page state', () => {
  assert.deepEqual(
    [...setPriorityStateNames],
    [
      'NormalSelectedByDefault',
      'LowPriorityPicked',
      'HighPriorityPicked',
      'PickedPriorityShownOnTask',
      'SavedPriorityRestoredAfterReopen',
    ],
  )
})

test('sample Out of NormalSelectedByDefault type-checks', () => {
  const sample: NormalSelectedByDefaultOut = {
    next: 'lowPriorityPicked',
    shows: { priority: 'normal' },
  }
  const input: NormalSelectedByDefaultIn = { event: 'start', data: { priority: 'normal' } }
  assert.equal(input.data.priority, sample.shows.priority)
})

test('sample Out of LowPriorityPicked type-checks', () => {
  const sample: LowPriorityPickedOut = {
    next: 'highPriorityPicked',
    shows: { priority: 'low' },
  }
  const input: LowPriorityPickedIn = { event: 'lowPriorityPicked', data: { priority: 'low' } }
  assert.equal(input.data.priority, sample.shows.priority)
})

test('sample Out of HighPriorityPicked type-checks', () => {
  const sample: HighPriorityPickedOut = {
    next: 'pickedPriorityShown',
    shows: { priority: 'high' },
  }
  const input: HighPriorityPickedIn = { event: 'highPriorityPicked', data: { priority: 'high' } }
  assert.equal(input.data.priority, sample.shows.priority)
})

test('sample Out of PickedPriorityShownOnTask type-checks', () => {
  const sample: PickedPriorityShownOnTaskOut = {
    next: 'stay',
    shows: { priority: 'normal' },
  }
  const input: PickedPriorityShownOnTaskIn = { event: 'pickedPriorityShown', data: { priority: 'normal' } }
  assert.equal(input.data.priority, sample.shows.priority)
})

test('sample Out of SavedPriorityRestoredAfterReopen type-checks', () => {
  const sample: SavedPriorityRestoredAfterReopenOut = {
    next: 'stay',
    shows: { priority: 'low' },
  }
  const input: SavedPriorityRestoredAfterReopenIn = { event: 'normalRestoredAfterReopen', data: { priority: 'low' } }
  assert.equal(input.data.priority, sample.shows.priority)
})
