import test from 'node:test';
import assert from 'node:assert/strict';
import { handleDoneFilterShowsOnlyDoneTasks } from './handleDoneFilterShowsOnlyDoneTasks.ts';
import type { DoneFilterShowsOnlyDoneTasksIn } from './models.ts';
import { listTasks } from '../../../services/tasks.ts';

const idsOf = ({ tasks }: { tasks: { id: string }[] }) => tasks.map((task) => task.id).sort();

test('Done filter shows only done tasks', async () => {
  const everyTask = await listTasks({});
  const doneTasks = await listTasks({ filter: { done: true } });
  const openTasks = await listTasks({ filter: { done: false } });

  assert.ok(doneTasks.length > 0, 'Given some tasks are done');
  assert.ok(openTasks.length > 0, 'Given some tasks are open');
  assert.equal(everyTask.length, doneTasks.length + openTasks.length);

  const input: DoneFilterShowsOnlyDoneTasksIn = {
    event: 'doneFilterChosen',
    data: { tasks: everyTask },
  };
  const output = await handleDoneFilterShowsOnlyDoneTasks(input);

  assert.equal(output.next, 'stay');
  assert.equal(output.shows.filter, 'done');
  assert.ok(output.shows.tasks.every((task) => task.done === true));
  assert.deepEqual(idsOf({ tasks: output.shows.tasks }), idsOf({ tasks: doneTasks }));
});
