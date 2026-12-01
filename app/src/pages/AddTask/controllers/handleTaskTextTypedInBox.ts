import type { TaskTextTypedInBoxIn, TaskTextTypedInBoxOut } from './models.ts'

const showsDraft = ({ data }: { data: TaskTextTypedInBoxIn['data'] }): TaskTextTypedInBoxOut['shows'] => ({
  text: data.text,
  dueDate: data.dueDate,
  priority: data.priority,
})

const pickNext = ({ event }: { event: TaskTextTypedInBoxIn['event'] }): TaskTextTypedInBoxOut['next'] => {
  if (event !== 'taskTextTyped') return 'stay'
  return 'stay'
}

export async function handleTaskTextTypedInBox(input: TaskTextTypedInBoxIn): Promise<TaskTextTypedInBoxOut> {
  return {
    next: pickNext({ event: input.event }),
    shows: showsDraft({ data: input.data }),
  }
}
