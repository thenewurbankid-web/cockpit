import type { EmptyTextBlockedWithTextRequiredMessageIn, EmptyTextBlockedWithTextRequiredMessageOut } from './models.ts'

export async function handleEmptyTextBlockedWithTextRequiredMessage(input: EmptyTextBlockedWithTextRequiredMessageIn): Promise<EmptyTextBlockedWithTextRequiredMessageOut> {
  return {
    next: 'stay',
    shows: {
      taskId: input.data.taskId,
      text: input.data.text,
      message: 'Text is required',
    },
  }
}
