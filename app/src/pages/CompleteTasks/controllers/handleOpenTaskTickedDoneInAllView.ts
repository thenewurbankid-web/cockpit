import * as services from '../../../services/tasks.ts'
import type { Task } from '../../../services/tasks.ts'
import { TickATaskDone } from '../../../features/complete-tasks/capabilities/TickATaskDone.ts'
import type { OpenTaskTickedDoneInAllViewIn, OpenTaskTickedDoneInAllViewOut } from './models.ts'

const replaceTask = ({ tasks, task }: { tasks: Task[]; task: Task }): Task[] =>
    tasks.map((item) => (item.id === task.id ? task : item))

const tickTaskDone = ({ id }: { id: string }): Promise<Task> =>
    new TickATaskDone(services).run({ id })

const unchangedOut = ({ view, tasks }: { view: OpenTaskTickedDoneInAllViewIn['data']['view']; tasks: Task[] }): OpenTaskTickedDoneInAllViewOut =>
    ({ next: 'stay', shows: { view, tasks, changedTaskId: null } })

export async function handleOpenTaskTickedDoneInAllView(input: OpenTaskTickedDoneInAllViewIn): Promise<OpenTaskTickedDoneInAllViewOut> {
    const { view, tasks, changedTaskId } = input.data
    if (changedTaskId === null) return unchangedOut({ view, tasks })
    const task = await tickTaskDone({ id: changedTaskId })
    return {
        next: 'stay',
        shows: {
            view,
            tasks: replaceTask({ tasks, task }),
            changedTaskId: task.id,
        },
    }
}
