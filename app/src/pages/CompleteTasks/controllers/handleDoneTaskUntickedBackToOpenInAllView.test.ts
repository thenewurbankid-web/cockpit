import test from 'node:test'
import assert from 'node:assert/strict'
import { addTask, deleteTask, getTask, updateTask } from '../../../services/tasks.ts'
import type { Task } from '../../../services/tasks.ts'
import { handleDoneTaskUntickedBackToOpenInAllView } from './handleDoneTaskUntickedBackToOpenInAllView.ts'
import type { DoneTaskUntickedBackToOpenInAllViewIn, DoneTaskUntickedBackToOpenInAllViewOut } from './models.ts'

async function makeDoneTask(): Promise<Task> {
  const created: Task = await addTask({ task: { text: 'Untick test task', dueDate: null, priority: 'normal' } })
  return updateTask({ id: created.id, patch: { done: true } })
}

test('Given a task is marked done and the All view is showing, When I untick the done task, Then the task becomes open and shows as not done', async () => {
  const doneTask: Task = await makeDoneTask()
  try {
    const input: DoneTaskUntickedBackToOpenInAllViewIn = {
      event: 'doneTaskUntickedInAll',
      data: { view: 'all', tasks: [doneTask], changedTaskId: doneTask.id },
    }
    const output: DoneTaskUntickedBackToOpenInAllViewOut = await handleDoneTaskUntickedBackToOpenInAllView(input)
    const reloaded: Task = await getTask({ id: doneTask.id })
    assert.equal(output.next, 'stay')
    assert.equal(output.shows.view, 'all')
    assert.equal(reloaded.done, false)
  } finally {
    await deleteTask({ id: doneTask.id })
  }
})
