import test from 'node:test'
import assert from 'node:assert/strict'
import { addTask, deleteTask, getTask, listTasks, updateTask } from '../../../services/tasks.ts'
import type { NewTask } from '../../../services/tasks.ts'
import { EditTaskDueDate } from './EditTaskDueDate.ts'
import type { EditTaskDueDateInput } from './EditTaskDueDate.ts'

const makeCapability = () =>
    new EditTaskDueDate({ listTasks, getTask, addTask, updateTask, deleteTask })

const makeTask = ({ dueDate }: { dueDate: string | null }) => {
    const task: NewTask = { text: 'Edit due date test', dueDate, priority: 'normal' }
    return addTask({ task })
}

const makeEditInput = ({ id, dueDate }: { id: string; dueDate: string | null }) =>
    ({ id, dueDate }) as unknown as EditTaskDueDateInput

const settle = async ({ work }: { work: () => Promise<unknown> }) => {
    try {
        await work()
        return 'resolved'
    } catch {
        return 'refused'
    }
}

const removeTask = ({ id }: { id: string }) => deleteTask({ id })

test('Change due date: the task shows the new due date', async () => {
    const task = await makeTask({ dueDate: '2026-12-01' })
    try {
        await makeCapability().run(makeEditInput({ id: task.id, dueDate: '2026-12-15' }))
        const saved = await getTask({ id: task.id })
        assert.equal(saved.dueDate, '2026-12-15')
    } finally {
        await removeTask({ id: task.id })
    }
})

test('Clear due date: the task has no due date', async () => {
    const task = await makeTask({ dueDate: '2026-12-01' })
    try {
        await makeCapability().run(makeEditInput({ id: task.id, dueDate: null }))
        const saved = await getTask({ id: task.id })
        assert.equal(saved.dueDate, null)
    } finally {
        await removeTask({ id: task.id })
    }
})

test('Reject invalid due date: the edit is refused and the old due date stays', async () => {
    const task = await makeTask({ dueDate: '2026-12-01' })
    try {
        await settle({
            work: () => makeCapability().run(makeEditInput({ id: task.id, dueDate: '2026-02-30' })),
        })
        const saved = await getTask({ id: task.id })
        assert.equal(saved.dueDate, '2026-12-01')
    } finally {
        await removeTask({ id: task.id })
    }
})
