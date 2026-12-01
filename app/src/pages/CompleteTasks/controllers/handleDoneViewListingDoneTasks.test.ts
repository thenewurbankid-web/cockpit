import type { Task } from '../../../services/tasks.ts'
import type { DoneViewListingDoneTasksIn, DoneViewListingDoneTasksOut } from './models.ts'
import { handleDoneViewListingDoneTasks } from './handleDoneViewListingDoneTasks.ts'

const sampleTasks: Task[] = [
  { id: 'a', text: 'open one', dueDate: null, priority: 'normal', done: false },
  { id: 'b', text: 'done one', dueDate: null, priority: 'normal', done: true },
]

const expectEqual = ({ label, actual, expected }: { label: string; actual: unknown; expected: unknown }): void => {
  if (JSON.stringify(actual) !== JSON.stringify(expected)) {
    throw new Error(`${label}: expected ${JSON.stringify(expected)}, got ${JSON.stringify(actual)}`)
  }
}

const runCase = async ({ label, input, expectedNext }: { label: string; input: DoneViewListingDoneTasksIn; expectedNext: DoneViewListingDoneTasksOut['next'] }): Promise<void> => {
  const out = await handleDoneViewListingDoneTasks(input)
  expectEqual({ label: `${label} next`, actual: out.next, expected: expectedNext })
  expectEqual({ label: `${label} shows`, actual: out.shows, expected: input.data })
}

await runCase({
  label: 'done view, changed task still done',
  input: { event: 'doneViewChosen', data: { view: 'done', tasks: sampleTasks, changedTaskId: 'b' } },
  expectedNext: 'stay',
})

await runCase({
  label: 'done view, changed task unticked to open',
  input: { event: 'doneViewChosen', data: { view: 'done', tasks: sampleTasks, changedTaskId: 'a' } },
  expectedNext: 'doneTaskUntickedInDone',
})

await runCase({
  label: 'done view, no changed task',
  input: { event: 'doneViewChosen', data: { view: 'done', tasks: sampleTasks, changedTaskId: null } },
  expectedNext: 'stay',
})
