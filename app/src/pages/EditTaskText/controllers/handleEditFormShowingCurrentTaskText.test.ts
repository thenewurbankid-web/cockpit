import type { EditFormShowingCurrentTaskTextIn, EditFormShowingCurrentTaskTextOut } from './models.ts';
import { handleEditFormShowingCurrentTaskText } from './handleEditFormShowingCurrentTaskText.ts';

export async function checkEditFormShowingCurrentTaskTextStaysPut(): Promise<void> {
  const input: EditFormShowingCurrentTaskTextIn = { event: 'start', data: {} };
  const out: EditFormShowingCurrentTaskTextOut = await handleEditFormShowingCurrentTaskText(input);
  if (out.next !== 'stay') {
    throw new Error(`expected next 'stay', got '${out.next}'`);
  }
  if (typeof out.shows.taskId !== 'string' || typeof out.shows.text !== 'string') {
    throw new Error('expected shows.taskId and shows.text to be strings');
  }
}
