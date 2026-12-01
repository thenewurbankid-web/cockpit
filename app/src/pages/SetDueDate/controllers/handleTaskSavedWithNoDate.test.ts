import { handleTaskSavedWithNoDate } from './handleTaskSavedWithNoDate.ts'
import type { TaskSavedWithNoDateIn, TaskSavedWithNoDateOut } from './models.ts'

export async function runHandleTaskSavedWithNoDateTest(): Promise<void> {
  const input: TaskSavedWithNoDateIn = { event: 'taskSavedWithNoDate', data: { dueDate: null, message: 'Saved with no due date' } }
  const output: TaskSavedWithNoDateOut = await handleTaskSavedWithNoDate(input)
  if (output.next !== 'stay') throw new Error(`expected next to be 'stay', got ${output.next}`)
  if (output.shows.dueDate !== null) throw new Error('expected shows.dueDate to be null')
  if (output.shows.message !== input.data.message) throw new Error('expected shows.message to match input message')
  if (typeof output.shows.taskId !== 'string') throw new Error('expected shows.taskId to be a string')
  if (typeof output.shows.text !== 'string') throw new Error('expected shows.text to be a string')
}

await runHandleTaskSavedWithNoDateTest()
