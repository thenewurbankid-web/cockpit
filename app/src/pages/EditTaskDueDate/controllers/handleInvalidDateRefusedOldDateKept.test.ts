import test from 'node:test'
import assert from 'node:assert/strict'
import { handleInvalidDateRefusedOldDateKept } from './handleInvalidDateRefusedOldDateKept.ts'
import { listTasks } from '../../../services/tasks.ts'

test('Reject invalid due date: Given I am editing a task\'s due date, When I enter a date that does not exist and save, Then the edit is refused and the old due date stays', async () => {
  const invalidDate = '2026-02-30'
  const out = await handleInvalidDateRefusedOldDateKept({ event: 'invalidDueDateEntered', data: { dueDate: invalidDate } })
  assert.equal(out.next, 'stay')
  assert.notEqual(out.shows.dueDate, invalidDate)
  assert.equal(typeof out.shows.message, 'string')
  const tasks = await listTasks({})
  assert.equal(tasks.some((task) => task.dueDate === invalidDate), false)
})
