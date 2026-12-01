import { test } from 'node:test'
import assert from 'node:assert/strict'
import type { OverdueHighlightShownIn } from './models.ts'
import { handleOverdueHighlightShown } from './handleOverdueHighlightShown.ts'

test('overdue highlight shown stays on the page and shows a highlighted task', async () => {
  const input: OverdueHighlightShownIn = {
    event: 'overdueHighlightShown',
    data: { dueDate: null, message: '' },
  }
  const out = await handleOverdueHighlightShown(input)
  assert.equal(out.next, 'stay')
  assert.equal(out.shows.highlighted, true)
  assert.equal(typeof out.shows.taskId, 'string')
  assert.equal(typeof out.shows.dueDate, 'string')
})
