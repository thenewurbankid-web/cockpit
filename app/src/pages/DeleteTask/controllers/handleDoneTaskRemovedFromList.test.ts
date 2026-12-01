import test from 'node:test'
import assert from 'node:assert/strict'
import type { DoneTaskRemovedFromListIn, DoneTaskRemovedFromListOut } from './models.ts'
import { handleDoneTaskRemovedFromList } from './handleDoneTaskRemovedFromList.ts'
import { addTask, updateTask, deleteTask, getTask } from '../../../services/tasks.ts'
import type { Task } from '../../../services/tasks.ts'

test('Delete a done task: the done task is removed from my list', async () => {
  const created: Task = await addTask({ task: { text: 'Done task to delete', dueDate: null, priority: 'normal' } })
  const doneTask: Task = await updateTask({ id: created.id, patch: { done: true } })
  try {
    const input: DoneTaskRemovedFromListIn = {
      event: 'doneTaskDeleted',
      data: {
        removedTaskId: doneTask.id,
        tasks: [doneTask],
      },
    }
    const output: DoneTaskRemovedFromListOut = await handleDoneTaskRemovedFromList(input)
    assert.equal(output.next, 'stay')
    assert.equal(output.shows.removedTaskId, doneTask.id)
    await assert.rejects(getTask({ id: doneTask.id }))
  } finally {
    await deleteTask({ id: created.id }).catch(() => undefined)
  }
})
