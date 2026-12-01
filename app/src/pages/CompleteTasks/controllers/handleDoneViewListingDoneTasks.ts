import type { DoneViewListingDoneTasksIn, DoneViewListingDoneTasksOut } from './models.ts'

const isChangedTaskOpen = ({ data }: { data: DoneViewListingDoneTasksIn['data'] }): boolean => {
  const task = data.tasks.find((candidate) => candidate.id === data.changedTaskId)
  return task !== undefined && !task.done
}

export async function handleDoneViewListingDoneTasks(input: DoneViewListingDoneTasksIn): Promise<DoneViewListingDoneTasksOut> {
  const { event, data } = input
  const next = event === 'doneViewChosen' && isChangedTaskOpen({ data }) ? 'doneTaskUntickedInDone' : 'stay'
  return {
    next,
    shows: {
      view: data.view,
      tasks: data.tasks,
      changedTaskId: data.changedTaskId,
    },
  }
}
