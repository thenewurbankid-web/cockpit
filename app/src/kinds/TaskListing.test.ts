import test from 'node:test';
import assert from 'node:assert/strict';
import { TaskListing } from './TaskListing.ts';
import type { TaskListingInput, TaskListingRow } from './TaskListing.ts';
import type { Task } from '../services/tasks.ts';
import { isTaskInView } from '../atoms/isTaskInView.ts';
import { isTaskDone } from '../atoms/isTaskDone.ts';
import { isDateBefore } from '../atoms/isDateBefore.ts';
import { applyTaskPatch } from '../atoms/applyTaskPatch.ts';

const today = '2026-11-30';

const isOverdue = ({ task, today }: { task: Task; today: string }) =>
    !isTaskDone({ task }) && task.dueDate !== null && isDateBefore({ date: task.dueDate, other: today });

class TestTaskListing extends TaskListing {
    async run({ view, today }: TaskListingInput): Promise<TaskListingRow[]> {
        const tasks = await this.listTasks({});
        return tasks
            .filter((task) => isTaskInView({ task, view }))
            .map((task) => ({ task, overdue: isOverdue({ task, today }) }));
    }
}

const makeListing = ({ tasks }: { tasks: Task[] }) =>
    new TestTaskListing({ listTasks: async () => tasks });

const openTask: Task = { id: '1', text: 'open', dueDate: null, priority: 'normal', done: false };
const doneTask: Task = { id: '2', text: 'done', dueDate: null, priority: 'normal', done: true };
const mixed: Task[] = [openTask, doneTask];

const idsOf = ({ rows }: { rows: TaskListingRow[] }) => rows.map((row) => row.task.id);

test('Given tasks exist, some open and some done, When I choose the Open filter, Then only open tasks are shown', async () => {
    const rows = await makeListing({ tasks: mixed }).select({ view: 'open', today });
    assert.deepEqual(idsOf({ rows }), ['1']);
});

test('Given tasks exist, some open and some done, When I choose the Done filter, Then only done tasks are shown', async () => {
    const rows = await makeListing({ tasks: mixed }).select({ view: 'done', today });
    assert.deepEqual(idsOf({ rows }), ['2']);
});

test('Given tasks exist, some open and some done, When I choose the All filter, Then both open and done tasks are shown', async () => {
    const rows = await makeListing({ tasks: mixed }).select({ view: 'all', today });
    assert.deepEqual(idsOf({ rows }), ['1', '2']);
});

test('Given an open task has a due date in the past, When I view the task list, Then the task is highlighted as overdue', async () => {
    const task: Task = { ...openTask, dueDate: '2026-11-01' };
    const rows = await makeListing({ tasks: [task] }).select({ view: 'open', today });
    assert.equal(rows[0].overdue, true);
});

test('Given a task is done, When I view the task list, Then the task is not highlighted', async () => {
    const task: Task = { ...doneTask, dueDate: '2026-11-01' };
    const rows = await makeListing({ tasks: [task] }).select({ view: 'done', today });
    assert.equal(rows[0].overdue, false);
});

test('Given a task has no due date, When I view the task list, Then the task is not highlighted', async () => {
    const rows = await makeListing({ tasks: [openTask] }).select({ view: 'open', today });
    assert.equal(rows[0].overdue, false);
});

test('Given an open task is highlighted as overdue, When I edit its due date to today or later, Then the highlight is removed', async () => {
    const overdue: Task = { ...openTask, dueDate: '2026-11-01' };
    const before = await makeListing({ tasks: [overdue] }).select({ view: 'open', today });
    assert.equal(before[0].overdue, true);

    const todayTask = applyTaskPatch({ task: overdue, patch: { dueDate: today } });
    const afterToday = await makeListing({ tasks: [todayTask] }).select({ view: 'open', today });
    assert.equal(afterToday[0].overdue, false);

    const laterTask = applyTaskPatch({ task: overdue, patch: { dueDate: '2026-12-05' } });
    const afterLater = await makeListing({ tasks: [laterTask] }).select({ view: 'open', today });
    assert.equal(afterLater[0].overdue, false);
});
