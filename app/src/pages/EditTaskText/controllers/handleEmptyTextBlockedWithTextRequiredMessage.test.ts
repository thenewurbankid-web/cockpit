import type { EmptyTextBlockedWithTextRequiredMessageIn } from './models.ts';
import { handleEmptyTextBlockedWithTextRequiredMessage } from './handleEmptyTextBlockedWithTextRequiredMessage.ts';

export async function runEmptyTextBlockedWithTextRequiredMessageTests(): Promise<void> {
  const input: EmptyTextBlockedWithTextRequiredMessageIn = {
    event: 'emptyTextSubmitted',
    data: { taskId: 'task-1', text: '' },
  };
  const out = await handleEmptyTextBlockedWithTextRequiredMessage(input);
  if (out.next !== 'stay') {
    throw new Error(`expected next 'stay', got '${out.next}'`);
  }
  if (out.shows.taskId !== 'task-1') {
    throw new Error(`expected taskId 'task-1', got '${out.shows.taskId}'`);
  }
  if (out.shows.text !== '') {
    throw new Error(`expected text '', got '${out.shows.text}'`);
  }
  if (out.shows.message !== 'Text is required') {
    throw new Error(`expected message 'Text is required', got '${out.shows.message}'`);
  }
}

await runEmptyTextBlockedWithTextRequiredMessageTests();
