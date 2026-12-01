import test from 'node:test'
import assert from 'node:assert/strict'
import { DefaultNewTaskPriorityToNormal } from './DefaultNewTaskPriorityToNormal.ts'
import { addTask, deleteTask, getTask } from '../../../services/tasks.ts'

const makeCapability = () => new DefaultNewTaskPriorityToNormal({ deps: { addTask } })

const runWithoutPriority = ({ text }: { text: string }) =>
  makeCapability().run({ text })

const removeTask = ({ id }: { id: string }) => deleteTask({ id })

const uniqueText = ({ label }: { label: string }) => `${label}-${Date.now()}-${Math.random().toString(36).slice(2)}`

const assertSavedWithNormal = async ({ id, text }: { id: string; text: string }) => {
  const saved = await getTask({ id })
  assert.equal(saved.text, text)
  assert.equal(saved.priority, 'normal')
}

test('Add task by Enter uses normal priority', async () => {
  const text = uniqueText({ label: 'enter' })
  const task = await runWithoutPriority({ text })
  try {
    assert.equal(task.text, text)
    assert.equal(task.priority, 'normal')
    await assertSavedWithNormal({ id: task.id, text })
  } finally {
    await removeTask({ id: task.id })
  }
})

test('Add task by Add button uses normal priority', async () => {
  const text = uniqueText({ label: 'button' })
  const task = await runWithoutPriority({ text })
  try {
    assert.equal(task.text, text)
    assert.equal(task.priority, 'normal')
    await assertSavedWithNormal({ id: task.id, text })
  } finally {
    await removeTask({ id: task.id })
  }
})
