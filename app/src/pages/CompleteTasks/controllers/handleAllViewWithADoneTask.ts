import type { AllViewWithADoneTaskIn, AllViewWithADoneTaskOut } from './models.ts'

const isUntickRequested = ({ input }: { input: AllViewWithADoneTaskIn }): boolean =>
  input.event === 'doneTaskShownInAll' &&
  input.data.changedTaskId !== null &&
  input.data.tasks.some((task) => task.id === input.data.changedTaskId && task.done);

const pickNext = ({ input }: { input: AllViewWithADoneTaskIn }): AllViewWithADoneTaskOut['next'] =>
  isUntickRequested({ input }) ? 'doneTaskUntickedInAll' : 'stay';

export async function handleAllViewWithADoneTask(input: AllViewWithADoneTaskIn): Promise<AllViewWithADoneTaskOut> {
  return {
    next: pickNext({ input }),
    shows: {
      view: input.data.view,
      tasks: input.data.tasks,
      changedTaskId: input.data.changedTaskId,
    },
  };
}
