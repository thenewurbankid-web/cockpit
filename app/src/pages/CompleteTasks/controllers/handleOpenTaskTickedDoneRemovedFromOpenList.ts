import { TickATaskDone } from '../../../features/complete-tasks/capabilities/TickATaskDone.ts'
import * as tasksService from '../../../services/tasks.ts'
import { getTask } from '../../../services/tasks.ts'
import type { Task } from '../../../services/tasks.ts'
import type { OpenTaskTickedDoneRemovedFromOpenListIn, OpenTaskTickedDoneRemovedFromOpenListOut } from './models.ts'

function swapTask({ tasks, task }: { tasks: Task[]; task: Task }): Task[] {
  return tasks.map((item) => (item.id === task.id ? task : item));
}

async function tickChangedTask({ id }: { id: string }): Promise<Task> {
  const capability = new TickATaskDone(tasksService);
  await capability.run({ id });
  return getTask({ id });
}

export async function handleOpenTaskTickedDoneRemovedFromOpenList(input: OpenTaskTickedDoneRemovedFromOpenListIn): Promise<OpenTaskTickedDoneRemovedFromOpenListOut> {
  const { data } = input;
  if (data.changedTaskId === null) {
    return { next: 'stay', shows: data };
  }
  const task = await tickChangedTask({ id: data.changedTaskId });
  return {
    next: 'stay',
    shows: {
      view: data.view,
      tasks: swapTask({ tasks: data.tasks, task }),
      changedTaskId: data.changedTaskId,
    },
  };
}
