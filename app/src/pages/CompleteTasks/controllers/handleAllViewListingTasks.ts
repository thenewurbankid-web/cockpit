import { listTasks } from '../../../services/tasks.ts'
import type { Task } from '../../../services/tasks.ts'
import type { AllViewListingTasksIn, AllViewListingTasksOut } from './models.ts'

export async function handleAllViewListingTasks(input: AllViewListingTasksIn): Promise<AllViewListingTasksOut> {
  const tasks = await readShownTasks({})
  return {
    next: pickNext({ event: input.event }),
    shows: buildShows({ tasks }),
  }
}

async function readShownTasks({}: {}): Promise<Task[]> {
  return listTasks({})
}

function pickNext({ event }: { event: 'start' }): 'stay' {
  return event === 'start' ? 'stay' : 'stay'
}

function buildShows({ tasks }: { tasks: Task[] }): AllViewListingTasksOut['shows'] {
  return {
    view: 'all',
    tasks,
    changedTaskId: null,
  }
}
