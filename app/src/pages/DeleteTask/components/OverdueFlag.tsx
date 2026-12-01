import type { TaskRow } from "../viewModels.ts";

export function OverdueFlag({ row }: { row: TaskRow }) {
  return <span data-test-id={`task-overdue-flag-${row.id}`}>Overdue</span>;
}
