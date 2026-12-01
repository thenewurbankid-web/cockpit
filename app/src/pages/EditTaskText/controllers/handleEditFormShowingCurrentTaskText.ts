import type { EditFormShowingCurrentTaskTextIn, EditFormShowingCurrentTaskTextOut } from './models.ts'
import { listTasks } from '../../../services/tasks.ts'

export async function handleEditFormShowingCurrentTaskText(input: EditFormShowingCurrentTaskTextIn): Promise<EditFormShowingCurrentTaskTextOut> {
  const tasks = await listTasks({})
  const task = tasks[0] ?? { id: '', text: '' }
  return { next: 'stay', shows: { taskId: task.id, text: task.text } }
}
