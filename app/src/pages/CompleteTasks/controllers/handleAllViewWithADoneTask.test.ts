import type { AllViewWithADoneTaskIn, AllViewWithADoneTaskOut } from './models.ts'
import type { Task } from '../../../services/tasks.ts'
import { handleAllViewWithADoneTask } from './handleAllViewWithADoneTask.ts'

const doneTask: Task = { id: 't1', text: 'buy milk', dueDate: null, priority: 'normal', done: true }
const openTask: Task = { id: 't2', text: 'call mum', dueDate: null, priority: 'normal', done: false }

const checkCase = async ({
  name,
  input,
  expectedNext,
}: {
  name: string
  input: AllViewWithADoneTaskIn
  expectedNext: AllViewWithADoneTaskOut['next']
}): Promise<void> => {
  const out = await handleAllViewWithADoneTask(input)
  if (out.next !== expectedNext) {
    throw new Error(`${name}: expected next ${expectedNext}, got ${out.next}`)
  }
  if (out.shows.changedTaskId !== input.data.changedTaskId) {
    throw new Error(`${name}: changedTaskId not passed through`)
  }
  if (out.shows.view !== input.data.view) {
    throw new Error(`${name}: view not passed through`)
  }
}

await checkCase({
  name: 'done task in all view goes to untick',
  input: {
    event: 'doneTaskShownInAll',
    data: { view: 'all', tasks: [doneTask, openTask], changedTaskId: 't1' },
  },
  expectedNext: 'doneTaskUntickedInAll',
})

await checkCase({
  name: 'open task changed stays',
  input: {
    event: 'doneTaskShownInAll',
    data: { view: 'all', tasks: [doneTask, openTask], changedTaskId: 't2' },
  },
  expectedNext: 'stay',
})

await checkCase({
  name: 'no changed task stays',
  input: {
    event: 'doneTaskShownInAll',
    data: { view: 'all', tasks: [doneTask, openTask], changedTaskId: null },
  },
  expectedNext: 'stay',
})
