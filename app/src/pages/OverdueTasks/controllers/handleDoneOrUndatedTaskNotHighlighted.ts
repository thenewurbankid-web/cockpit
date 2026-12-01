import type { DoneOrUndatedTaskNotHighlightedIn, DoneOrUndatedTaskNotHighlightedOut } from './models.ts';

const buildPlainListOut = ({ data }: { data: DoneOrUndatedTaskNotHighlightedIn['data'] }): DoneOrUndatedTaskNotHighlightedOut => ({
    next: 'stay',
    shows: {
        tasks: data.tasks,
        overdueCount: data.overdueCount,
        highlightedTaskId: null,
    },
});

export async function handleDoneOrUndatedTaskNotHighlighted(input: DoneOrUndatedTaskNotHighlightedIn): Promise<DoneOrUndatedTaskNotHighlightedOut> {
    return buildPlainListOut({ data: input.data });
}
