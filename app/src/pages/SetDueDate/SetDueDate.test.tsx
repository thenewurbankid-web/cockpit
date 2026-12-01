import test from 'node:test'
import assert from 'node:assert/strict'
import { renderToStaticMarkup } from 'react-dom/server'
import { createActor } from 'xstate'
import { setDueDateWorkflow } from './workflow.ts'
import { toViewModel } from './viewModels.ts'
import type { EmptyDueDateFieldView, HighlightView, SetDueDateViewModel } from './viewModels.ts'
import { stateAndOutOf, EmptyFieldBody, HighlightBody, SetDueDate } from './SetDueDate.tsx'

type StepEvent = { type: string }
type RunInput = { events: StepEvent[] }
type StateInput = { events: StepEvent[] }

const noop = (): void => {}

function runEvents({ events }: RunInput) {
  const actor = createActor(setDueDateWorkflow)
  actor.start()
  events.forEach((event) => actor.send(event))
  return actor.getSnapshot()
}

function stateOf({ events }: StateInput) {
  return stateAndOutOf({ snapshot: runEvents({ events }) }).state
}

function viewModelOf({ events }: RunInput): SetDueDateViewModel {
  return toViewModel(stateAndOutOf({ snapshot: runEvents({ events }) }))
}

test('the first state renders its data-test-ids', () => {
  const viewModel = viewModelOf({ events: [] })
  const markup = renderToStaticMarkup(<EmptyFieldBody viewModel={viewModel} send={noop} />)
  assert.match(markup, /data-test-id/)
})

test('the page renders its first state data-test-ids', () => {
  const markup = renderToStaticMarkup(<SetDueDate />)
  assert.match(markup, /data-test-id/)
})

test('Add task with due date goes empty field, due date picked, task saved with due date', () => {
  const state = stateOf({
    events: [{ type: 'dueDatePicked' }, { type: 'taskSavedWithDueDate' }],
  })
  assert.equal(state, 'taskSavedWithDueDate')
})

test('Add task without due date goes empty field to task saved with no date', () => {
  const state = stateOf({ events: [{ type: 'taskSavedWithNoDate' }] })
  assert.equal(state, 'taskSavedWithNoDate')
})

test('Overdue open task is highlighted', () => {
  const events: StepEvent[] = [{ type: 'overdueHighlightShown' }]
  assert.equal(stateOf({ events }), 'overdueHighlightShown')
  const viewModel = viewModelOf({ events }) as HighlightView
  assert.equal(viewModel.highlighted, true)
  const markup = renderToStaticMarkup(<HighlightBody viewModel={viewModel} />)
  assert.match(markup, /data-test-id/)
})

test('Done or undated task is not highlighted', () => {
  const events: StepEvent[] = [{ type: 'noHighlightShown' }]
  assert.equal(stateOf({ events }), 'noHighlightShown')
  const viewModel = viewModelOf({ events }) as HighlightView
  assert.equal(viewModel.highlighted, false)
})

test('a null out from the controller maps to the empty defaults', () => {
  const viewModel = viewModelOf({ events: [] }) as EmptyDueDateFieldView
  assert.equal(viewModel.fieldIsEmpty, true)
  assert.deepEqual(viewModel.taskRows, [])
})
