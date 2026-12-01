import type { OpenTaskRemovedFromListIn, OpenTaskRemovedFromListOut } from './models.ts';
import * as tasks from '../../../services/tasks.ts';
import { DeleteATask } from '../../../features/delete-tasks/capabilities/DeleteATask.ts';

export async function handleOpenTaskRemovedFromList(input: OpenTaskRemovedFromListIn): Promise<OpenTaskRemovedFromListOut> {
  const capability = new DeleteATask(tasks);
  const removedTaskId: string = input.data.removedTaskId ?? '';
  await capability.run({ id: removedTaskId });
  return {
    next: 'stay',
    shows: {
      removedTaskId,
      tasks: input.data.tasks,
    },
  };
}
