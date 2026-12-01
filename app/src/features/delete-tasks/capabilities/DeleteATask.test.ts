import test from 'node:test'
import assert from 'node:assert/strict'
import { DeleteATask, type DeleteATaskInput } from './DeleteATask.ts'
import { addTask, getTask, listTasks, updateTask, deleteTask, type NewTask, type Task } from '../../../services/tasks.ts'

const services = { addTask, deleteTask, getTask, listTasks, updateTask }

const deleteATask = new DeleteATask(services)

const newTask = ({ text }: { text: string }): NewTask => ({ text, dueDate: null, priority: 'normal' })

const idsOf = ({ tasks }: { tasks: Task[] }): string[] => tasks.map((task: Task) => task.id)

const removeIfPresent = async ({ id }: { id: string }): Promise<void> => {
  try {
    await deleteTask({ id })
  } catch {}
}

const runDelete = ({ id }: DeleteATaskInput) => deleteATask.run({ id })

test('Given an open task is in my list, When I delete the task, Then the task is removed from my list', async () => {
  const task = await addTask({ task: newTask({ text: 'Open task to delete' }) })
  try {
    const before = idsOf({ tasks: await listTasks({}) })
    await runDelete({ id: task.id })
    const after = idsOf({ tasks: await listTasks({}) })
    assert.ok(before.includes(task.id))
    assert.equal(after.length, before.length - 1)
  } finally {
    await removeIfPresent({ id: task.id })
  }
})

test('Given a done task is in my list, When I delete the task, Then the task is removed from my list', async () => {
  const created = await addTask({ task: newTask({ text: 'Done task to delete' }) })
  try {
    await updateTask({ id: created.id, patch: { done: true } })
    const before = idsOf({ tasks: await listTasks({}) })
    await runDelete({ id: created.id })
    const after = idsOf({ tasks: await listTasks({}) })
    assert.ok(before.includes(created.id))
    assert.equal(after.length, before.length - 1)
  } finally {
    await removeIfPresent({ id: created.id })
  }
})
