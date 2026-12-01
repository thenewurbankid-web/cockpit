import test from 'node:test'
import assert from 'node:assert/strict'
import {
  editTaskDueDateStates,
  type CurrentDueDateShownOut,
  type NewDueDatePickedOut,
  type EditSavedWithNewDueDateOut,
  type DueDateClearedNoDueDateOut,
  type InvalidDateRefusedOldDateKeptOut,
  type EditTaskDueDateStateName,
} from './models.ts'

const sampleOuts: {
  CurrentDueDateShown: CurrentDueDateShownOut
  NewDueDatePicked: NewDueDatePickedOut
  EditSavedWithNewDueDate: EditSavedWithNewDueDateOut
  DueDateClearedNoDueDate: DueDateClearedNoDueDateOut
  InvalidDateRefusedOldDateKept: InvalidDateRefusedOldDateKeptOut
} = {
  CurrentDueDateShown: {
    next: 'dueDatePicked',
    shows: { dueDate: '2026-12-01', message: null },
  },
  NewDueDatePicked: {
    next: 'dueDateSaved',
    shows: { dueDate: '2026-12-05', message: null },
  },
  EditSavedWithNewDueDate: {
    next: 'stay',
    shows: { dueDate: '2026-12-05', message: 'Due date saved' },
  },
  DueDateClearedNoDueDate: {
    next: 'stay',
    shows: { dueDate: null, message: 'No due date' },
  },
  InvalidDateRefusedOldDateKept: {
    next: 'stay',
    shows: { dueDate: '2026-12-01', message: 'Invalid date, old date kept' },
  },
}

test('state list holds every page state', () => {
  const names: EditTaskDueDateStateName[] = [...editTaskDueDateStates]
  assert.deepEqual(names, [
    'CurrentDueDateShown',
    'NewDueDatePicked',
    'EditSavedWithNewDueDate',
    'DueDateClearedNoDueDate',
    'InvalidDateRefusedOldDateKept',
  ])
})

test('state list matches the keys of the samples', () => {
  assert.deepEqual(
    Object.keys(sampleOuts).sort(),
    [...editTaskDueDateStates].sort(),
  )
})

test('sample Out of CurrentDueDateShown type-checks', () => {
  assert.equal(sampleOuts.CurrentDueDateShown.next, 'dueDatePicked')
  assert.deepEqual(sampleOuts.CurrentDueDateShown.shows, { dueDate: '2026-12-01', message: null })
})

test('sample Out of NewDueDatePicked type-checks', () => {
  assert.equal(sampleOuts.NewDueDatePicked.next, 'dueDateSaved')
  assert.deepEqual(sampleOuts.NewDueDatePicked.shows, { dueDate: '2026-12-05', message: null })
})

test('sample Out of EditSavedWithNewDueDate type-checks', () => {
  assert.equal(sampleOuts.EditSavedWithNewDueDate.next, 'stay')
  assert.deepEqual(sampleOuts.EditSavedWithNewDueDate.shows, { dueDate: '2026-12-05', message: 'Due date saved' })
})

test('sample Out of DueDateClearedNoDueDate type-checks', () => {
  assert.equal(sampleOuts.DueDateClearedNoDueDate.next, 'stay')
  assert.deepEqual(sampleOuts.DueDateClearedNoDueDate.shows, { dueDate: null, message: 'No due date' })
})

test('sample Out of InvalidDateRefusedOldDateKept type-checks', () => {
  assert.equal(sampleOuts.InvalidDateRefusedOldDateKept.next, 'stay')
  assert.deepEqual(sampleOuts.InvalidDateRefusedOldDateKept.shows, {
    dueDate: '2026-12-01',
    message: 'Invalid date, old date kept',
  })
})
