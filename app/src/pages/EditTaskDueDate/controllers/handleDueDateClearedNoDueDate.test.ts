import { handleDueDateClearedNoDueDate } from './handleDueDateClearedNoDueDate.ts';
import type { DueDateClearedNoDueDateIn, DueDateClearedNoDueDateOut } from './models.ts';

const clearedInput = (): DueDateClearedNoDueDateIn => ({ event: 'dueDateCleared', data: {} });

const expectStayWithNoDueDate = (out: DueDateClearedNoDueDateOut): void => {
  if (out.next !== 'stay' || out.shows.dueDate !== null || out.shows.message !== null) {
    throw new Error(`expected stay with no due date, got ${JSON.stringify(out)}`);
  }
};

export async function testDueDateClearedNoDueDate(): Promise<void> {
  expectStayWithNoDueDate(await handleDueDateClearedNoDueDate(clearedInput()));
}
