import type { DueDatePickedIn, DueDatePickedOut } from './models.ts';

const isPickedDateSet = ({ pickedDate }: { pickedDate: string }): boolean => pickedDate.trim() !== '';

const pickedDateOf = ({ data }: { data: DueDatePickedIn['data'] }): string => data.pickedDate ?? '';

const pickNext = ({ event, pickedDate }: { event: string; pickedDate: string }): DueDatePickedOut['next'] =>
  event === 'dueDatePicked' && isPickedDateSet({ pickedDate }) ? 'taskSavedWithDueDate' : 'stay';

export async function handleDueDatePicked(input: DueDatePickedIn): Promise<DueDatePickedOut> {
  const { event, data } = input;
  const pickedDate = pickedDateOf({ data });
  return {
    next: pickNext({ event, pickedDate }),
    shows: { dueDate: pickedDate, message: data.message },
  };
}
