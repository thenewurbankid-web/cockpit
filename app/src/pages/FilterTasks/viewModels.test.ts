import test from 'node:test'
import assert from 'node:assert/strict'
import type { Task } from '../../services/tasks.ts'
import { toViewModel } from './viewModels.ts'
import type {
  AllFilterShowsOpenAndDoneTasksViewModel,
  DoneFilterShowsOnlyDoneTasksViewModel,
  OpenFilterShowsOnlyOpenTasksViewModel,
  PageOpenedWithTasksListedViewModel,
} from './viewModels.ts'

const allTasks: Task[] = [
  { id: 'task-1', text: 'Buy groceries for the week', dueDate: '2026-12-01', priority: 'normal', done: false },
  { id: 'task-2', text: 'Pay electricity bill', dueDate: '2026-11-28', priority: 'high', done: false },
  { id: 'task-3', text: 'Book dentist appointment', dueDate: null, priority: 'low', done: false },
  { id: 'task-4', text: 'Finish quarterly report draft', dueDate: '2026-11-25', priority: 'high', done: true },
  { id: 'task-5', text: 'Water the office plants', dueDate: null, priority: 'normal', done: true },
  { id: 'task-6', text: 'Renew library books', dueDate: '2026-12-15', priority: 'low', done: false },
]

const openTasks: Task[] = allTasks.filter((task) => !task.done)
const doneTasks: Task[] = allTasks.filter((task) => task.done)

const rowOf = <T extends { id: string }>({ rows, id }: { rows: T[]; id: string }): T =>
  rows.find((row) => row.id === id) as T

test('PageOpenedWithTasksListed view model holds the values the page shows', () => {
  const vm = toViewModel({
    state: 'PageOpenedWithTasksListed',
    out: { next: 'stay', shows: { tasks: allTasks } },
  }) as PageOpenedWithTasksListedViewModel
  assert.equal(vm.title, 'Filter Tasks')
  assert.deepEqual(vm.filterPressed, { open: false, done: false, all: true })
  assert.equal(vm.rows.length, 6)

  const row1 = rowOf({ rows: vm.rows, id: 'task-1' })
  assert.equal(row1.text, 'Buy groceries for the week')
  assert.equal(row1.done, false)
  assert.equal(row1.dueDate, '2026-12-01')
  assert.equal(row1.dueText, 'Due 2026-12-01')
  assert.equal(row1.priority, 'normal')

  const row3 = rowOf({ rows: vm.rows, id: 'task-3' })
  assert.equal(row3.text, 'Book dentist appointment')
  assert.equal(row3.dueDate, '')
  assert.equal(row3.dueText, 'No due date')
  assert.equal(row3.priority, 'low')

  const row4 = rowOf({ rows: vm.rows, id: 'task-4' })
  assert.equal(row4.text, 'Finish quarterly report draft')
  assert.equal(row4.done, true)
  assert.equal(row4.priority, 'high')
})

test('OpenFilterShowsOnlyOpenTasks view model holds the values the page shows', () => {
  const vm = toViewModel({
    state: 'OpenFilterShowsOnlyOpenTasks',
    out: { next: 'stay', shows: { filter: 'open', tasks: openTasks } },
  }) as OpenFilterShowsOnlyOpenTasksViewModel
  assert.equal(vm.title, 'Filter Tasks')
  assert.equal(vm.stateLabel, 'Open filter shows only open tasks')
  assert.deepEqual(vm.filterPressed, { open: true, done: false, all: false })
  assert.deepEqual(
    vm.rows.map((row) => row.id),
    ['task-1', 'task-2', 'task-3', 'task-6'],
  )

  const row2 = rowOf({ rows: vm.rows, id: 'task-2' })
  assert.equal(row2.text, 'Pay electricity bill')
  assert.equal(row2.dueDate, '2026-11-28')
  assert.equal(row2.priority, 'high')
  assert.equal(row2.overdue, true)

  const row1 = rowOf({ rows: vm.rows, id: 'task-1' })
  assert.equal(row1.overdue, false)
  assert.equal(rowOf({ rows: vm.rows, id: 'task-3' }).overdue, false)
  assert.equal(rowOf({ rows: vm.rows, id: 'task-6' }).overdue, false)
})

test('DoneFilterShowsOnlyDoneTasks view model holds the values the page shows', () => {
  const vm = toViewModel({
    state: 'DoneFilterShowsOnlyDoneTasks',
    out: { next: 'stay', shows: { filter: 'done', tasks: doneTasks } },
  }) as DoneFilterShowsOnlyDoneTasksViewModel
  assert.equal(vm.title, 'Filter Tasks')
  assert.deepEqual(vm.filterPressed, { open: false, done: true, all: false })
  assert.deepEqual(
    vm.rows.map((row) => row.id),
    ['task-4', 'task-5'],
  )

  const row4 = rowOf({ rows: vm.rows, id: 'task-4' })
  assert.equal(row4.text, 'Finish quarterly report draft')
  assert.equal(row4.done, true)
  assert.equal(row4.dueDate, '2026-11-25')
  assert.equal(row4.priority, 'high')

  const row5 = rowOf({ rows: vm.rows, id: 'task-5' })
  assert.equal(row5.text, 'Water the office plants')
  assert.equal(row5.dueDate, '')
  assert.equal(row5.dueText, 'No due date')
  assert.equal(row5.priority, 'normal')
})

test('AllFilterShowsOpenAndDoneTasks view model holds the values the page shows', () => {
  const vm = toViewModel({
    state: 'AllFilterShowsOpenAndDoneTasks',
    out: { next: 'stay', shows: { filter: 'all', tasks: allTasks } },
  }) as AllFilterShowsOpenAndDoneTasksViewModel
  assert.equal(vm.title, 'Filter Tasks')
  assert.equal(vm.stateLabel, 'All filter shows open and done tasks')
  assert.deepEqual(vm.filterPressed, { open: false, done: false, all: true })
  assert.equal(vm.rows.length, 6)

  const row1 = rowOf({ rows: vm.rows, id: 'task-1' })
  assert.equal(row1.text, 'Buy groceries for the week')
  assert.equal(row1.statusText, 'Open')
  assert.equal(row1.done, false)
  assert.equal(row1.dueDate, '2026-12-01')
  assert.equal(row1.priority, 'normal')

  const row2 = rowOf({ rows: vm.rows, id: 'task-2' })
  assert.equal(row2.statusText, 'Open')
  assert.equal(row2.priority, 'high')

  const row4 = rowOf({ rows: vm.rows, id: 'task-4' })
  assert.equal(row4.done, true)
  assert.equal(row4.priority, 'high')
})

test('PageOpenedWithTasksListed with out null gives the empty defaults', () => {
  const vm = toViewModel({ state: 'PageOpenedWithTasksListed', out: null }) as PageOpenedWithTasksListedViewModel
  assert.equal(vm.title, 'Filter Tasks')
  assert.deepEqual(vm.rows, [])
})

test('OpenFilterShowsOnlyOpenTasks with out null gives the empty defaults', () => {
  const vm = toViewModel({ state: 'OpenFilterShowsOnlyOpenTasks', out: null }) as OpenFilterShowsOnlyOpenTasksViewModel
  assert.equal(vm.title, 'Filter Tasks')
  assert.equal(vm.stateLabel, '')
  assert.deepEqual(vm.filterPressed, { open: false, done: false, all: false })
  assert.deepEqual(vm.rows, [])
})

test('DoneFilterShowsOnlyDoneTasks with out null gives the empty defaults', () => {
  const vm = toViewModel({ state: 'DoneFilterShowsOnlyDoneTasks', out: null }) as DoneFilterShowsOnlyDoneTasksViewModel
  assert.equal(vm.title, 'Filter Tasks')
  assert.deepEqual(vm.filterPressed, { open: false, done: false, all: false })
  assert.deepEqual(vm.rows, [])
})

test('AllFilterShowsOpenAndDoneTasks with out null gives the empty defaults', () => {
  const vm = toViewModel({ state: 'AllFilterShowsOpenAndDoneTasks', out: null }) as AllFilterShowsOpenAndDoneTasksViewModel
  assert.equal(vm.title, 'Filter Tasks')
  assert.equal(vm.stateLabel, '')
  assert.deepEqual(vm.filterPressed, { open: false, done: false, all: false })
  assert.deepEqual(vm.rows, [])
})
