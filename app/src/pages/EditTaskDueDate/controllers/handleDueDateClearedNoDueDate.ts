import type { DueDateClearedNoDueDateIn, DueDateClearedNoDueDateOut } from "./models.ts";

export async function handleDueDateClearedNoDueDate(input: DueDateClearedNoDueDateIn): Promise<DueDateClearedNoDueDateOut> {
  return buildClearedOut({ event: input.event });
}

const buildClearedOut = ({ event }: { event: DueDateClearedNoDueDateIn["event"] }): DueDateClearedNoDueDateOut => ({
  next: "stay",
  shows: { dueDate: null, message: null },
});
