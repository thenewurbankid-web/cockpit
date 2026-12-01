import test from 'node:test'
import assert from 'node:assert/strict'
import { setDueDateStateNames } from './models.ts'
import type {
    EmptyDueDateFieldOut,
    DueDatePickedOut,
    TaskSavedWithDueDateOut,
    TaskSavedWithNoDateOut,
    OverdueHighlightShownOut,
    NoHighlightShownOut,
    HighlightRemovedOut
} from './models.ts'

test('setDueDateStateNames holds every page state', () => {
    assert.deepEqual(
        [...setDueDateStateNames],
        ['emptyDueDateField', 'dueDatePicked', 'taskSavedWithDueDate', 'taskSavedWithNoDate', 'overdueHighlightShown', 'noHighlightShown', 'highlightRemoved']
    )
})

test('emptyDueDateField sample Out type-checks', () => {
    const out: EmptyDueDateFieldOut = { next: 'dueDatePicked', shows: { dueDate: null, message: '' } }
    assert.equal(out.next, 'dueDatePicked')
})

test('dueDatePicked sample Out type-checks', () => {
    const out: DueDatePickedOut = { next: 'taskSavedWithDueDate', shows: { dueDate: '2026-12-01', message: '' } }
    assert.equal(out.next, 'taskSavedWithDueDate')
})

test('taskSavedWithDueDate sample Out type-checks', () => {
    const out: TaskSavedWithDueDateOut = {
        next: 'stay',
        shows: { taskId: 't1', text: 'Add task with due date', dueDate: '2026-12-01', priority: 'normal', message: 'Saved' }
    }
    assert.equal(out.next, 'stay')
})

test('taskSavedWithNoDate sample Out type-checks', () => {
    const out: TaskSavedWithNoDateOut = {
        next: 'stay',
        shows: { taskId: 't2', text: 'Add task without due date', dueDate: null, priority: 'normal', message: 'Saved' }
    }
    assert.equal(out.next, 'stay')
})

test('overdueHighlightShown sample Out type-checks', () => {
    const out: OverdueHighlightShownOut = {
        next: 'stay',
        shows: { taskId: 't3', dueDate: '2020-01-01', highlighted: true }
    }
    assert.equal(out.next, 'stay')
})

test('noHighlightShown sample Out type-checks', () => {
    const out: NoHighlightShownOut = {
        next: 'stay',
        shows: { taskId: 't4', dueDate: null, highlighted: false }
    }
    assert.equal(out.next, 'stay')
})

test('highlightRemoved sample Out type-checks', () => {
    const out: HighlightRemovedOut = {
        next: 'stay',
        shows: { taskId: 't3', highlighted: false }
    }
    assert.equal(out.next, 'stay')
})
