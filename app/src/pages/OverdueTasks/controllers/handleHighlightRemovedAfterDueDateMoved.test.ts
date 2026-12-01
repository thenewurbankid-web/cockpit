import type { Task } from '../../../services/tasks.ts';
import type { HighlightRemovedAfterDueDateMovedIn, HighlightRemovedAfterDueDateMovedOut } from './models.ts';
import { handleHighlightRemovedAfterDueDateMoved } from './handleHighlightRemovedAfterDueDateMoved.ts';

function assertEqual(actual: unknown, expected: unknown, label: string): void {
  if (JSON.stringify(actual) !== JSON.stringify(expected)) {
    throw new Error(label + ': expected ' + JSON.stringify(expected) + ' but got ' + JSON.stringify(actual));
  }
}

function buildOverdueTask(): Task {
  return { id: 't1', text: 'Pay rent', dueDate: '2026-11-01', priority: 'high', done: false };
}

function buildPlainTask(): Task {
  return { id: 't2', text: 'Read book', dueDate: null, priority: 'normal', done: false };
}

async function checkClearsHighlightAndKeepsTasks(): Promise<void> {
  const tasks: Task[] = [buildOverdueTask(), buildPlainTask()];
  const input: HighlightRemovedAfterDueDateMovedIn = {
    event: 'dueDateMoved',
    data: { tasks, overdueCount: 1, highlightedTaskId: 't1' },
  };
  const out: HighlightRemovedAfterDueDateMovedOut = await handleHighlightRemovedAfterDueDateMoved(input);
  assertEqual(out.next, 'stay', 'next');
  assertEqual(out.shows.highlightedTaskId, null, 'highlightedTaskId');
  assertEqual(out.shows.tasks, tasks, 'tasks');
  assertEqual(out.shows.overdueCount, 1, 'overdueCount');
}

async function checkEmptyListStaysEmpty(): Promise<void> {
  const input: HighlightRemovedAfterDueDateMovedIn = {
    event: 'dueDateMoved',
    data: { tasks: [], overdueCount: 0, highlightedTaskId: 'missing' },
  };
  const out: HighlightRemovedAfterDueDateMovedOut = await handleHighlightRemovedAfterDueDateMoved(input);
  assertEqual(out.next, 'stay', 'empty next');
  assertEqual(out.shows.tasks, [], 'empty tasks');
  assertEqual(out.shows.overdueCount, 0, 'empty overdueCount');
  assertEqual(out.shows.highlightedTaskId, null, 'empty highlightedTaskId');
}

await checkClearsHighlightAndKeepsTasks();
await checkEmptyListStaysEmpty();
