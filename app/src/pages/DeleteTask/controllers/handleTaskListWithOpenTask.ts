import type { TaskListWithOpenTaskIn, TaskListWithOpenTaskOut } from './models.ts'
import { listTasks } from '../../../services/tasks.ts'
import type { Task } from '../../../services/tasks.ts'

const toTaskShow = ({ task }: { task: Task }) => ({
    id: task.id,
    text: task.text,
    dueDate: task.dueDate,
    priority: task.priority,
    done: task.done,
})

const pickNext = ({ event }: { event: TaskListWithOpenTaskIn['event'] }): TaskListWithOpenTaskOut['next'] => {
    return event === 'start' ? 'stay' : 'stay'
}

export async function handleTaskListWithOpenTask(input: TaskListWithOpenTaskIn): Promise<TaskListWithOpenTaskOut> {
    const tasks = await listTasks({})
    return {
        next: pickNext({ event: input.event }),
        shows: { tasks: tasks.map((task) => toTaskShow({ task })) },
    }
}
