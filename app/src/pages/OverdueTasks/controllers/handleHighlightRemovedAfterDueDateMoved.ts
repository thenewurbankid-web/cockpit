import type { HighlightRemovedAfterDueDateMovedIn, HighlightRemovedAfterDueDateMovedOut } from './models.ts';

export async function handleHighlightRemovedAfterDueDateMoved(input: HighlightRemovedAfterDueDateMovedIn): Promise<HighlightRemovedAfterDueDateMovedOut> {
  return {
    next: 'stay',
    shows: {
      tasks: input.data.tasks,
      overdueCount: input.data.overdueCount,
      highlightedTaskId: null,
    },
  };
}
