import type { OverdueListOnOpenIn, OverdueListOnOpenOut, OverdueListShows } from './models.ts'
import type { Task } from '../../../services/tasks.ts'
import { listTasks } from '../../../services/tasks.ts'

const todayText = ({ now }: { now: Date }): string => now.toISOString().slice(0, 10)

const isOverdue = ({ task, today }: { task: Task; today: string }): boolean =>
    !task.done && task.dueDate !== null && task.dueDate < today

const isDoneOrUndated = ({ task }: { task: Task }): boolean => task.done || task.dueDate === null

const countOverdue = ({ tasks, today }: { tasks: Task[]; today: string }): number =>
    tasks.filter((task) => isOverdue({ task, today })).length

const pickNext = ({
    event,
    overdueCount,
    tasks,
}: {
    event: string;
    overdueCount: number;
    tasks: Task[];
}): OverdueListOnOpenOut['next'] => {
    if (event !== 'start') return 'stay'
    if (overdueCount > 0) return 'overdueOpenTaskFound'
    if (tasks.some((task) => isDoneOrUndated({ task }))) return 'doneOrUndatedTaskFound'
    return 'stay'
}

export async function handleOverdueListOnOpen(input: OverdueListOnOpenIn): Promise<OverdueListOnOpenOut> {
    const tasks = await listTasks({})
    const overdueCount = countOverdue({ tasks, today: todayText({ now: new Date() }) })
    const shows: OverdueListShows = { tasks, overdueCount }
    return { next: pickNext({ event: input.event, overdueCount, tasks }), shows }
}
