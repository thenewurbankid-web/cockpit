import type { OverdueHighlightShownIn, OverdueHighlightShownOut } from './models.ts'
import type { Task } from '../../../services/tasks.ts'
import { listTasks } from '../../../services/tasks.ts'

const todayText = () => new Date().toISOString().slice(0, 10)

const isOverdue = ({ task, today }: { task: Task; today: string }) =>
  task.dueDate !== null && task.dueDate < today

const findOverdue = async ({ today }: { today: string }) => {
  const tasks = await listTasks({ filter: { done: false } })
  return tasks.find((task) => isOverdue({ task, today })) ?? null
}

const toShows = ({ task }: { task: Task | null }) => ({
  taskId: task?.id ?? '',
  dueDate: task?.dueDate ?? '',
  highlighted: true as const,
})

export async function handleOverdueHighlightShown(input: OverdueHighlightShownIn): Promise<OverdueHighlightShownOut> {
  const task = await findOverdue({ today: todayText() })
  return {
    next: 'stay',
    shows: toShows({ task }),
  }
}
