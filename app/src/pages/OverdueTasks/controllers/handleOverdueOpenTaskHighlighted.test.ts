import type { OverdueOpenTaskHighlightedIn, OverdueOpenTaskHighlightedOut } from './models.ts';
import { handleOverdueOpenTaskHighlighted } from './handleOverdueOpenTaskHighlighted.ts';
import type { Task } from '../../../services/tasks.ts';

const overdueTask: Task = { id: 't1', text: 'Pay rent', dueDate: '2000-01-01', priority: 'normal', done: false };

function expectEqual({ actual, expected, label }: { actual: unknown; expected: unknown; label: string }): void {
  if (actual !== expected) {
    throw new Error(`${label}: expected ${String(expected)}, got ${String(actual)}`);
  }
}

function expectNextOneOf({ next, label }: { next: OverdueOpenTaskHighlightedOut['next']; label: string }): void {
  if (next !== 'stay' && next !== 'dueDateMoved') {
    throw new Error(`${label}: unexpected next ${String(next)}`);
  }
}

async function checkHighlightsOverdueTask(): Promise<void> {
  const input: OverdueOpenTaskHighlightedIn = {
    event: 'overdueOpenTaskFound',
    data: { tasks: [overdueTask], overdueCount: 1, overdueTask },
  };
  const out: OverdueOpenTaskHighlightedOut = await handleOverdueOpenTaskHighlighted(input);
  expectNextOneOf({ next: out.next, label: 'next' });
  expectEqual({ actual: out.shows.highlightedTaskId, expected: 't1', label: 'highlightedTaskId' });
  expectEqual({ actual: out.shows.overdueCount, expected: 1, label: 'overdueCount' });
  expectEqual({ actual: out.shows.tasks.length, expected: 1, label: 'tasks length' });
}

async function checkNoOverdueTaskGivesEmptyHighlight(): Promise<void> {
  const input: OverdueOpenTaskHighlightedIn = {
    event: 'overdueOpenTaskFound',
    data: { tasks: [], overdueCount: 0 },
  };
  const out: OverdueOpenTaskHighlightedOut = await handleOverdueOpenTaskHighlighted(input);
  expectEqual({ actual: out.shows.highlightedTaskId, expected: '', label: 'highlightedTaskId without overdue task' });
  expectEqual({ actual: out.shows.overdueCount, expected: 0, label: 'overdueCount without overdue task' });
}

await checkHighlightsOverdueTask();
await checkNoOverdueTaskGivesEmptyHighlight();
