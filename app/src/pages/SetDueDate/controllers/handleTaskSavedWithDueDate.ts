import { SetOptionalDueDateOnTask } from '../../../features/due-dates/capabilities/SetOptionalDueDateOnTask.ts'
import * as tasks from '../../../services/tasks.ts'
import type { TaskSavedWithDueDateIn, TaskSavedWithDueDateOut } from './models.ts'

export async function handleTaskSavedWithDueDate(input: TaskSavedWithDueDateIn): Promise<TaskSavedWithDueDateOut> {
    const data = readData({ input })
    const task = await runCapability({ data })
    return { next: 'stay', shows: toShows({ task, data }) }
}

function readData({ input }: { input: TaskSavedWithDueDateIn }) {
    return input.data
}

function makeCapability() {
    return new SetOptionalDueDateOnTask(tasks)
}

async function runCapability({ data }: { data: TaskSavedWithDueDateIn['data'] }) {
    const capability = makeCapability()
    return capability.run({ dueDate: data.dueDate })
}

function toShows({ task, data }: { task: Awaited<ReturnType<typeof runCapability>>; data: TaskSavedWithDueDateIn['data'] }): TaskSavedWithDueDateOut['shows'] {
    return {
        taskId: task.id,
        text: task.text,
        dueDate: task.dueDate ?? data.dueDate,
        priority: task.priority,
        message: data.message,
    }
}
