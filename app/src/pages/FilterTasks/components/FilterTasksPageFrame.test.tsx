import test from 'node:test'
import assert from 'node:assert/strict'
import { createElement } from 'react'
import { renderToStaticMarkup } from 'react-dom/server'
import { FilterTasksPageFrame } from './FilterTasksPageFrame.tsx'
import type {
  AllFilterShowsOpenAndDoneTasksViewModel,
  DoneFilterShowsOnlyDoneTasksViewModel,
  OpenFilterShowsOnlyOpenTasksViewModel,
  PageOpenedWithTasksListedViewModel,
} from '../viewModels.ts'

const hasTestId = ({ html, id }: { html: string; id: string }): boolean =>
  html.includes(`data-test-id="${id}"`)

const assertTestIds = ({ html, ids }: { html: string; ids: string[] }): void => {
  for (const id of ids) {
    assert.ok(hasTestId({ html, id }), `missing data-test-id "${id}"`)
  }
}

const renderFrame = ({ viewModel }: { viewModel: unknown }): string =>
  renderToStaticMarkup(createElement(FilterTasksPageFrame, viewModel as never))

const pageOpenedViewModel: PageOpenedWithTasksListedViewModel = {
  title: 'Filter Tasks',
  filterPressed: { open: false, done: false, all: true },
  rows: [
    {
      id: 'task-1',
      text: 'Buy groceries for the week',
      done: false,
      dueDate: '2026-12-01',
      dueText: 'Due 2026-12-01',
      priority: 'normal',
    },
    {
      id: 'task-2',
      text: 'Pay electricity bill',
      done: false,
      dueDate: '',
      dueText: '',
      priority: 'high',
    },
  ],
}

const openViewModel: OpenFilterShowsOnlyOpenTasksViewModel = {
  title: 'Filter Tasks',
  stateLabel: 'Open filter shows only open tasks',
  filterPressed: { open: true, done: false, all: false },
  rows: [
    {
      id: 'task-1',
      text: 'Buy groceries for the week',
      done: false,
      dueDate: '2026-12-01',
      dueText: 'Due 2026-12-01',
      priority: 'normal',
      overdue: false,
    },
  ],
}

const doneViewModel: DoneFilterShowsOnlyDoneTasksViewModel = {
  title: 'Filter Tasks',
  filterPressed: { open: false, done: true, all: false },
  rows: [
    {
      id: 'task-4',
      text: 'Finish quarterly report draft',
      done: true,
      dueDate: '2026-11-25',
      dueText: 'Due 2026-11-25',
      priority: 'high',
    },
  ],
}

const allViewModel: AllFilterShowsOpenAndDoneTasksViewModel = {
  title: 'Filter Tasks',
  stateLabel: 'All filter shows open and done tasks',
  filterPressed: { open: false, done: false, all: true },
  rows: [
    {
      id: 'task-1',
      text: 'Buy groceries for the week',
      done: false,
      dueDate: '2026-12-01',
      dueText: 'Due 2026-12-01',
      priority: 'normal',
      statusText: 'Open',
    },
    {
      id: 'task-4',
      text: 'Finish quarterly report draft',
      done: true,
      dueDate: '2026-11-25',
      dueText: 'Due 2026-11-25',
      priority: 'high',
      statusText: 'Done',
    },
  ],
}

test('Given tasks listed, When the page is opened, Then the page frame shows its owned test ids', () => {
  const html = renderFrame({ viewModel: pageOpenedViewModel })
  assertTestIds({
    html,
    ids: ['filter-tasks-page', 'filter-tasks-title', 'page-title'],
  })
})

test('Given open and done tasks exist, When I choose open, Then the page frame shows its state label and owned test ids', () => {
  const html = renderFrame({ viewModel: openViewModel })
  assertTestIds({
    html,
    ids: [
      'filter-tasks-page',
      'filter-tasks-title',
      'page-title',
      'filter-state-label',
    ],
  })
})

test('Given open and done tasks exist, When I choose done, Then the page frame shows its owned test ids', () => {
  const html = renderFrame({ viewModel: doneViewModel })
  assertTestIds({
    html,
    ids: ['filter-tasks-page', 'filter-tasks-title', 'page-title'],
  })
})

test('Given open and done tasks exist, When I choose all, Then the page frame shows its state text and owned test ids', () => {
  const html = renderFrame({ viewModel: allViewModel })
  assertTestIds({
    html,
    ids: [
      'filter-tasks-page',
      'filter-tasks-title',
      'page-title',
      'filter-state-text',
    ],
  })
})
