import type { EditCancelledOriginalTextKeptIn, EditCancelledOriginalTextKeptOut } from './models.ts'

export async function handleEditCancelledOriginalTextKept(input: EditCancelledOriginalTextKeptIn): Promise<EditCancelledOriginalTextKeptOut> {
  const { data } = input
  return { next: 'stay', shows: { taskId: data.taskId, text: data.text } }
}
