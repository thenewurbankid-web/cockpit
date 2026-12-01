import test from 'node:test';
import assert from 'node:assert/strict';
import { filterTasksStateNames } from './models.ts';
import type {
    PageOpenedWithTasksListedIn,
    PageOpenedWithTasksListedOut,
    OpenFilterShowsOnlyOpenTasksIn,
    OpenFilterShowsOnlyOpenTasksOut,
    DoneFilterShowsOnlyDoneTasksIn,
    DoneFilterShowsOnlyDoneTasksOut,
    AllFilterShowsOpenAndDoneTasksIn,
    AllFilterShowsOpenAndDoneTasksOut,
} from './models.ts';
import type { Task } from '../../../services/tasks.ts';

const sampleTask: Task = {
    id: 't1',
    text: 'View open tasks',
    dueDate: null,
    priority: 'normal',
    done: false,
};

test('state names hold every page state', () => {
    assert.deepEqual(filterTasksStateNames, [
        'PageOpenedWithTasksListed',
        'OpenFilterShowsOnlyOpenTasks',
        'DoneFilterShowsOnlyDoneTasks',
        'AllFilterShowsOpenAndDoneTasks',
    ]);
});

test('state names are unique', () => {
    assert.equal(new Set(filterTasksStateNames).size, filterTasksStateNames.length);
});

test('sample Out of PageOpenedWithTasksListed type-checks', () => {
    const inEvent: PageOpenedWithTasksListedIn = { event: 'start', data: { tasks: [sampleTask] } };
    const out: PageOpenedWithTasksListedOut = {
        next: 'openFilterChosen',
        shows: { tasks: [sampleTask] },
    };
    assert.equal(inEvent.event, 'start');
    assert.equal(out.next, 'openFilterChosen');
    assert.deepEqual(out.shows.tasks, [sampleTask]);
});

test('sample Out of OpenFilterShowsOnlyOpenTasks type-checks', () => {
    const inEvent: OpenFilterShowsOnlyOpenTasksIn = { event: 'openFilterChosen', data: { tasks: [sampleTask] } };
    const out: OpenFilterShowsOnlyOpenTasksOut = {
        next: 'stay',
        shows: { filter: 'open', tasks: [sampleTask] },
    };
    assert.equal(inEvent.event, 'openFilterChosen');
    assert.equal(out.next, 'stay');
    assert.equal(out.shows.filter, 'open');
});

test('sample Out of DoneFilterShowsOnlyDoneTasks type-checks', () => {
    const inEvent: DoneFilterShowsOnlyDoneTasksIn = { event: 'doneFilterChosen', data: { tasks: [] } };
    const out: DoneFilterShowsOnlyDoneTasksOut = {
        next: 'stay',
        shows: { filter: 'done', tasks: [] },
    };
    assert.equal(inEvent.event, 'doneFilterChosen');
    assert.equal(out.next, 'stay');
    assert.equal(out.shows.filter, 'done');
});

test('sample Out of AllFilterShowsOpenAndDoneTasks type-checks', () => {
    const inEvent: AllFilterShowsOpenAndDoneTasksIn = { event: 'allFilterChosen', data: { tasks: [sampleTask] } };
    const out: AllFilterShowsOpenAndDoneTasksOut = {
        next: 'stay',
        shows: { filter: 'all', tasks: [sampleTask] },
    };
    assert.equal(inEvent.event, 'allFilterChosen');
    assert.equal(out.next, 'stay');
    assert.equal(out.shows.filter, 'all');
});
