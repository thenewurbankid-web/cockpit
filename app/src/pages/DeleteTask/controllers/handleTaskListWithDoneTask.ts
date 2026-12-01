import type { TaskListWithDoneTaskIn, TaskListWithDoneTaskOut } from './models.ts'

const hasDoneTask = ({ tasks }: { tasks: TaskListWithDoneTaskIn['data']['tasks'] }): boolean =>
  tasks.some((task) => task.done)

const pickNext = ({ input }: { input: TaskListWithDoneTaskIn }): TaskListWithDoneTaskOut['next'] =>
  input.event === 'taskTicked' && hasDoneTask({ tasks: input.data.tasks })
    ? 'doneTaskDeleted'
    : 'stay'

export async function handleTaskListWithDoneTask(input: TaskListWithDoneTaskIn): Promise<TaskListWithDoneTaskOut> {
  return {
    next: pickNext({ input }),
    shows: { tasks: input.data.tasks },
  }
}
