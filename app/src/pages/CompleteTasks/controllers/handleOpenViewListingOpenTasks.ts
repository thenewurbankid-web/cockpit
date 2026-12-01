import type { OpenViewListingOpenTasksIn, OpenViewListingOpenTasksOut } from './models.ts';

const pickNextAfterOpenView = ({ data }: { data: OpenViewListingOpenTasksIn['data'] }): OpenViewListingOpenTasksOut['next'] =>
  data.changedTaskId === null ? 'stay' : 'openTaskTickedDone';

const showOpenView = ({ data }: { data: OpenViewListingOpenTasksIn['data'] }): OpenViewListingOpenTasksOut['shows'] => ({
  view: data.view,
  tasks: data.tasks,
  changedTaskId: data.changedTaskId,
});

export async function handleOpenViewListingOpenTasks(input: OpenViewListingOpenTasksIn): Promise<OpenViewListingOpenTasksOut> {
  return {
    next: pickNextAfterOpenView({ data: input.data }),
    shows: showOpenView({ data: input.data }),
  };
}
