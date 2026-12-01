import test from 'node:test'
import assert from 'node:assert/strict'
import type { OpenTaskTickedDoneRemovedFromOpenListIn, OpenTaskTickedDoneRemovedFromOpenListOut } from './models.ts'
import { handleOpenTaskTickedDoneRemovedFromOpenList } from './handleOpenTaskTickedDoneRemovedFromOpenList.ts'
import { addTask, deleteTask, getTask, listTasks } from '../../../services/tasks.ts'
import type { Task } from '../../../services/tasks.ts'

async function createOpenTask({ text }: { text: string }): Promise<Task> {
  return addTask({ task: { text, dueDate: null, priority: 'normal' } })
}

test('Given an open task is listed in the Open view, When I tick the task checkbox, Then the task is removed from the Open list', async () => {
  const created: Task = await createOpenTask({ text: 'Tick open task in open view' })
  try {
    const tasks: Task[] = await listTasks({ filter: { done: false } })
    const input: OpenTaskTickedDoneRemovedFromOpenListIn = {
      event: 'openTaskTickedDone',
      data: { view: 'open', tasks, changedTaskId: created.id },
    }
    const output: OpenTaskTickedDoneRemovedFromOpenListOut = await handleOpenTaskTickedDoneRemovedFromOpenList(input)
    assert.equal(output.next, 'stay')
    assert.equal(output.shows.view, 'open')
    assert.equal(output.shows.tasks.some((task: Task) => task.id === created.id && !task.done), false)
    const stored: Task = await getTask({ id: created.id })
    assert.equal(stored.done, true)
  } finally {
    await deleteTask({ id: created.id })
  }
})
