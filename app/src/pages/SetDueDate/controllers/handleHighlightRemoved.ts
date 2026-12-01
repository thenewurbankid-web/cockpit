import type { HighlightRemovedIn, HighlightRemovedOut } from './models.ts';

const readTaskId = ({ data }: { data: object }): string => {
  const taskId = (data as { taskId?: unknown }).taskId;
  return typeof taskId === 'string' ? taskId : '';
};

export async function handleHighlightRemoved(input: HighlightRemovedIn): Promise<HighlightRemovedOut> {
  return {
    next: 'stay',
    shows: { taskId: readTaskId({ data: input.data }), highlighted: false },
  };
}
