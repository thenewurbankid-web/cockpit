import test from 'node:test'
import assert from 'node:assert/strict'
import { toViewModel, type DeleteTaskOut } from './viewModels.ts'
import type { Task } from '../../services/tasks.ts'
import type { TaskListWithOpenTaskOut, TaskListWithDoneTaskOut, OpenTaskRemovedFromListOut, DoneTaskRemovedFromListOut } from './controllers/models.ts'

const groceries: Task = { id: 'task-1', text: 'Buy groceries for the week', dueDate: '2026-12-01', priority: 'normal', done: false }
const electricity: Task = { id: 'task-2', text: 'Pay electricity bill', dueDate: '2026-11-28', priority: 'high', done: false }
const dentist: Task = { id: 'task-3', text: 'Book dentist appointment', dueDate: null, priority: 'low', done: false }
const library: Task = { id: 'task-6', text: 'Renew library books', dueDate: '2026-12-15', priority: 'low', done: false }
const report: Task = { id: 'task-4', text: 'Finish quarterly report draft', dueDate: '2026-11-25', priority: 'high', done: true }
const plants: Task = { id: 'task-5', text: 'Water the office plants', dueDate: null, priority: 'normal', done: true }

const openStateTasks: Task[] = [groceries, electricity, dentist, library]
const doneStateTasks: Task[] = [groceries, electricity, dentist, report, plants, library]
const openRemovedTasks: Task[] = [groceries, electricity, library]
const doneRemovedTasks: Task[] = [groceries, electricity, dentist, plants, library]

const openStateRows = [
  { id: 'task-1', text: 'Buy groceries for the week', dueDate: '2026-12-01', priority: 'normal', done: false },
  { id: 'task-2', text: 'Pay electricity bill', dueDate: '2026-11-28', priority: 'high', done: false },
  { id: 'task-3', text: 'Book dentist appointment', dueDate: '', priority: 'low', done: false },
  { id: 'task-6', text: 'Renew library books', dueDate: '2026-12-15', priority: 'low', done: false },
]

const doneStateRows = [
  { id: 'task-1', text: 'Buy groceries for the week', dueDate: '2026-12-01', priority: 'normal', done: false },
  { id: 'task-2', text: 'Pay electricity bill', dueDate: '2026-11-28', priority: 'high', done: false },
  { id: 'task-3', text: 'Book dentist appointment', dueDate: '', priority: 'low', done: false },
  { id: 'task-4', text: 'Finish quarterly report draft', dueDate: '2026-11-25', priority: 'high', done: true },
  { id: 'task-5', text: 'Water the office plants', dueDate: '', priority: 'normal', done: true },
  { id: 'task-6', text: 'Renew library books', dueDate: '2026-12-15', priority: 'low', done: false },
]

const openRemovedRows = [
  { id: 'task-1', text: 'Buy groceries for the week', dueDate: '2026-12-01', priority: 'normal', done: false },
  { id: 'task-2', text: 'Pay electricity bill', dueDate: '2026-11-28', priority: 'high', done: false },
  { id: 'task-6', text: 'Renew library books', dueDate: '2026-12-15', priority: 'low', done: false },
]

const doneRemovedRows = [
  { id: 'task-1', text: 'Buy groceries for the week', dueDate: '2026-12-01', priority: 'normal', done: false },
  { id: 'task-2', text: 'Pay electricity bill', dueDate: '2026-11-28', priority: 'high', done: false },
  { id: 'task-3', text: 'Book dentist appointment', dueDate: '', priority: 'low', done: false },
  { id: 'task-5', text: 'Water the office plants', dueDate: '', priority: 'normal', done: true },
  { id: 'task-6', text: 'Renew library books', dueDate: '2026-12-15', priority: 'low', done: false },
]

const openStateOut: TaskListWithOpenTaskOut = { next: 'stay', shows: { tasks: openStateTasks } }
const doneStateOut: TaskListWithDoneTaskOut = { next: 'stay', shows: { tasks: doneStateTasks } }
const openRemovedOut: OpenTaskRemovedFromListOut = { next: 'stay', shows: { removedTaskId: 'task-3', tasks: openRemovedTasks } }
const doneRemovedOut: DoneTaskRemovedFromListOut = { next: 'stay', shows: { removedTaskId: 'task-4', tasks: doneRemovedTasks } }

test('Task list with open task shows its title, label and rows from the page mock', () => {
  const vm = toViewModel({ state: 'TaskListWithOpenTask', out: openStateOut as DeleteTaskOut })
  assert.equal(vm.title, 'Delete Task')
  assert.equal(vm.stateLabel, 'Task list with open task')
  assert.deepEqual(vm.rows, openStateRows)
})

test('Task list with done task shows its title, label and rows from the page mock', () => {
  const vm = toViewModel({ state: 'TaskListWithDoneTask', out: doneStateOut as DeleteTaskOut })
  assert.equal(vm.title, 'Delete Task')
  assert.equal(vm.stateLabel, 'Task list with done task')
  assert.deepEqual(vm.rows, doneStateRows)
})

test('Open task removed from list shows its title, label and remaining rows from the page mock', () => {
  const vm = toViewModel({ state: 'OpenTaskRemovedFromList', out: openRemovedOut as DeleteTaskOut })
  assert.equal(vm.title, 'Delete Task')
  assert.equal(vm.stateLabel, 'Open task removed from list')
  assert.deepEqual(vm.rows, openRemovedRows)
})

test('Done task removed from list shows its title, label and remaining rows from the page mock', () => {
  const vm = toViewModel({ state: 'DoneTaskRemovedFromList', out: doneRemovedOut as DeleteTaskOut })
  assert.equal(vm.title, 'Delete Task')
  assert.equal(vm.stateLabel, 'Done task removed from list')
  assert.deepEqual(vm.rows, doneRemovedRows)
})

test('Task list with open task with out null does not throw and gives empty defaults', () => {
  const vm = toViewModel({ state: 'TaskListWithOpenTask', out: null })
  assert.equal(vm.stateLabel, 'Task list with open task')
  assert.deepEqual(vm.rows, [])
})

test('Task list with done task with out null does not throw and gives empty defaults', () => {
  const vm = toViewModel({ state: 'TaskListWithDoneTask', out: null })
  assert.equal(vm.stateLabel, 'Task list with done task')
  assert.deepEqual(vm.rows, [])
})

test('Open task removed from list with out null does not throw and gives empty defaults', () => {
  const vm = toViewModel({ state: 'OpenTaskRemovedFromList', out: null })
  assert.equal(vm.stateLabel, 'Open task removed from list')
  assert.deepEqual(vm.rows, [])
})

test('Done task removed from list with out null does not throw and gives empty defaults', () => {
  const vm = toViewModel({ state: 'DoneTaskRemovedFromList', out: null })
  assert.equal(vm.stateLabel, 'Done task removed from list')
  assert.deepEqual(vm.rows, [])
})
