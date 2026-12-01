import test from 'node:test';
import assert from 'node:assert/strict';
import { handleOpenViewListingOpenTasks } from './handleOpenViewListingOpenTasks.ts';
import type { OpenViewListingOpenTasksIn, OpenViewListingOpenTasksOut } from './models.ts';
import type { Task } from '../../../services/tasks.ts';

test('Tick open task in open view', async () => {
  const openTask: Task = {
    id: 't1',
    text: 'Buy milk',
    dueDate: null,
    priority: 'normal',
    done: false,
  };
  const input: OpenViewListingOpenTasksIn = {
    event: 'openViewChosen',
    data: { view: 'open', tasks: [openTask], changedTaskId: 't1' },
  };
  const out: OpenViewListingOpenTasksOut = await handleOpenViewListingOpenTasks(input);
  assert.equal(out.next, 'openTaskTickedDone');
  assert.deepEqual(out.shows, input.data);
});
