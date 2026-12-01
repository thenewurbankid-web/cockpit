import type { EmptyDueDateFieldIn, EmptyDueDateFieldOut } from './models.ts';
import { listTasks } from '../../../services/tasks.ts';

const readTaskCount = async (): Promise<number> => {
  const tasks = await listTasks({});
  return tasks.length;
};

const buildTaskCountMessage = ({ count }: { count: number }): string => `${count} tasks in the list`;

export async function handleEmptyDueDateField(input: EmptyDueDateFieldIn): Promise<EmptyDueDateFieldOut> {
  const count = await readTaskCount();
  return {
    next: 'stay',
    shows: {
      dueDate: null,
      message: buildTaskCountMessage({ count }),
    },
  };
}
