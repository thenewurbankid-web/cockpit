import * as tasks from '../../../services/tasks.ts';
import { SetOptionalDueDateOnTask } from '../../../features/due-dates/capabilities/SetOptionalDueDateOnTask.ts';
import type { TaskSavedWithNoDateIn, TaskSavedWithNoDateOut } from './models.ts';

export async function handleTaskSavedWithNoDate(input: TaskSavedWithNoDateIn): Promise<TaskSavedWithNoDateOut> {
  const capability = new SetOptionalDueDateOnTask(tasks);
  const task = await capability.run({ dueDate: input.data.dueDate });
  return {
    next: 'stay',
    shows: {
      taskId: task.id,
      text: task.text,
      dueDate: null,
      priority: task.priority,
      message: input.data.message,
    },
  };
}
