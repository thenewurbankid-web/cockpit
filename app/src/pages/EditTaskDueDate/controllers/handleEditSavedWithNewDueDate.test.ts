import test from 'node:test'
import assert from 'node:assert/strict'
import { handleEditSavedWithNewDueDate } from './handleEditSavedWithNewDueDate.ts'

test('Given an existing task has a due date, When I pick a new due date and save the edit, Then the task shows the new due date', async () => {
  const out = await handleEditSavedWithNewDueDate({ event: 'dueDateSaved', data: { dueDate: '2026-12-05' } })
  assert.equal(out.next, 'stay')
  assert.equal(out.shows.dueDate, '2026-12-05')
  assert.equal(out.shows.message, null)
})
