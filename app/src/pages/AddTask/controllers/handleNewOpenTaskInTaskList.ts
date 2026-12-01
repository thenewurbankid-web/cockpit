import { addTask } from '../../../services/tasks.ts'
import type { Task } from '../../../services/tasks.ts'
import { AddTaskByTypingAndPressingEnter } from '../../../features/add-tasks/capabilities/AddTaskByTypingAndPressingEnter.ts'
import type { NewOpenTaskInTaskListIn, NewOpenTaskInTaskListOut } from './models.ts'

const makeAddTaskCapability = () => new AddTaskByTypingAndPressingEnter({ deps: { addTask } })

export async function handleNewOpenTaskInTaskList(input: NewOpenTaskInTaskListIn): Promise<NewOpenTaskInTaskListOut> {
  const task: Task = await makeAddTaskCapability().run(input.data)
  return { next: 'stay', shows: { task } }
}
