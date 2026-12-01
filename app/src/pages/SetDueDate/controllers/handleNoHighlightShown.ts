import { listTasks } from '../../../services/tasks.ts'
import { HighlightOpenTasksPastDueDate } from '../../../features/due-dates/capabilities/HighlightOpenTasksPastDueDate.ts'
import type { NoHighlightShownIn, NoHighlightShownOut } from './models.ts'

type ListingInput = Parameters<HighlightOpenTasksPastDueDate['run']>[0]

export async function handleNoHighlightShown(input: NoHighlightShownIn): Promise<NoHighlightShownOut> {
  const capability = new HighlightOpenTasksPastDueDate({ listTasks })
  const rows = await capability.run({} as ListingInput)
  const row = rows[0]
  return {
    next: 'stay',
    shows: { taskId: row.task.id, dueDate: input.data.dueDate, highlighted: false },
  }
}
