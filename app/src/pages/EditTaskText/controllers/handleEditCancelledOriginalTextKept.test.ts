import type { EditCancelledOriginalTextKeptIn, EditCancelledOriginalTextKeptOut } from './models.ts';
import { handleEditCancelledOriginalTextKept } from './handleEditCancelledOriginalTextKept.ts';

const input: EditCancelledOriginalTextKeptIn = { event: 'editTextCancelled', data: { taskId: 't1', text: 'Buy milk', typedText: 'Buy oat milk' } };
const out: EditCancelledOriginalTextKeptOut = await handleEditCancelledOriginalTextKept(input);
if (out.next !== 'stay' || out.shows.taskId !== 't1' || out.shows.text !== 'Buy milk') {
  throw new Error('handleEditCancelledOriginalTextKept: original text should be kept');
}
