import type { EmptyTaskTextBoxIn, EmptyTaskTextBoxOut } from './models.ts';
import { listTasks } from '../../../services/tasks.ts';

export async function handleEmptyTaskTextBox(input: EmptyTaskTextBoxIn): Promise<EmptyTaskTextBoxOut> {
  void input.event;
  await listTasks({});
  return { next: 'stay', shows: { text: '', dueDate: null, priority: 'normal' } };
}
