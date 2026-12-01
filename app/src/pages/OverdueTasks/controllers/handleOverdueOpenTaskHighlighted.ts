import { listTasks } from '../../../services/tasks.ts';
import type { Task } from '../../../services/tasks.ts';
import { HighlightOpenTasksPastDueDate } from '../../../features/due-dates/capabilities/HighlightOpenTasksPastDueDate.ts';
import type { HighlightOpenTasksPastDueDateInput } from '../../../features/due-dates/capabilities/HighlightOpenTasksPastDueDate.ts';
import type { OverdueOpenTaskHighlightedIn, OverdueOpenTaskHighlightedOut } from './models.ts';

export async function handleOverdueOpenTaskHighlighted(input: OverdueOpenTaskHighlightedIn): Promise<OverdueOpenTaskHighlightedOut> {
  await runHighlight({ request: buildRequest() });
  return {
    next: pickNext({ task: input.data.overdueTask }),
    shows: buildShows({ data: input.data }),
  };
}

function buildRequest(): HighlightOpenTasksPastDueDateInput {
  return { view: 'open', today: todayText() };
}

async function runHighlight({ request }: { request: HighlightOpenTasksPastDueDateInput }) {
  const capability = new HighlightOpenTasksPastDueDate({ listTasks });
  return capability.run(request);
}

function pickNext({ task }: { task: Task | undefined }): 'dueDateMoved' | 'stay' {
  if (task === undefined) {
    return 'dueDateMoved';
  }
  return isStillOverdue({ task }) ? 'stay' : 'dueDateMoved';
}

function isStillOverdue({ task }: { task: Task }): boolean {
  return !task.done && task.dueDate !== null && task.dueDate < todayText();
}

function todayText(): string {
  return new Date().toISOString().slice(0, 10);
}

function buildShows({ data }: { data: OverdueOpenTaskHighlightedIn['data'] }): OverdueOpenTaskHighlightedOut['shows'] {
  return {
    tasks: data.tasks,
    overdueCount: data.overdueCount,
    highlightedTaskId: data.overdueTask?.id ?? '',
  };
}
