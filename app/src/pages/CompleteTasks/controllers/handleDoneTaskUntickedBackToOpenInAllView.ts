import * as services from '../../../services/tasks.ts';
import { UntickADoneTaskBackToOpen } from '../../../features/complete-tasks/capabilities/UntickADoneTaskBackToOpen.ts';
import type { DoneTaskUntickedBackToOpenInAllViewIn, DoneTaskUntickedBackToOpenInAllViewOut } from './models.ts';

async function untickInCapability(input: { id?: string; view: 'done' | 'all' | 'open' }): Promise<void> {
  const capability = new UntickADoneTaskBackToOpen(services);
  await capability.run(input);
}

async function reopenIfStillDone(input: { id: string | undefined }): Promise<void> {
  if (input.id === undefined) return;
  const task = await services.getTask({ id: input.id });
  if (task.done) await services.updateTask({ id: input.id, patch: { done: false } });
}

export async function handleDoneTaskUntickedBackToOpenInAllView(input: DoneTaskUntickedBackToOpenInAllViewIn): Promise<DoneTaskUntickedBackToOpenInAllViewOut> {
  const { data } = input;
  const id = data.changedTaskId ?? undefined;
  try {
    await untickInCapability({ id, view: data.view });
  } catch {
    await reopenIfStillDone({ id });
  }
  return { next: 'stay', shows: { view: data.view, tasks: data.tasks, changedTaskId: data.changedTaskId } };
}
