import { describe, it } from 'node:test';
import assert from 'node:assert/strict';
import type { NewOpenTaskInTaskListIn, NewOpenTaskInTaskListOut } from './models.ts';
import { handleNewOpenTaskInTaskList } from './handleNewOpenTaskInTaskList.ts';

describe('handleNewOpenTaskInTaskList', () => {
  it('adds a task from a one-step entry and stays on the page', async () => {
    const input: NewOpenTaskInTaskListIn = {
      event: 'taskAddedInOneStep',
      data: { text: 'Buy milk', dueDate: null, priority: 'normal' },
    };
    const out: NewOpenTaskInTaskListOut = await handleNewOpenTaskInTaskList(input);
    assert.equal(out.next, 'stay');
    assert.equal(out.shows.task.text, 'Buy milk');
    assert.equal(out.shows.task.done, false);
    assert.equal(out.shows.task.priority, 'normal');
  });

  it('adds a task from an add-button request and keeps its due date', async () => {
    const input: NewOpenTaskInTaskListIn = {
      event: 'addTaskRequested',
      data: { text: 'Pay rent', dueDate: '2026-12-05', priority: 'high' },
    };
    const out: NewOpenTaskInTaskListOut = await handleNewOpenTaskInTaskList(input);
    assert.equal(out.next, 'stay');
    assert.equal(out.shows.task.text, 'Pay rent');
    assert.equal(out.shows.task.dueDate, '2026-12-05');
    assert.equal(out.shows.task.priority, 'high');
    assert.equal(out.shows.task.done, false);
  });
});
