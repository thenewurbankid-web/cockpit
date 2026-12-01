import type { TaskRow } from "../viewModels.ts";

export const RemainingTaskRow = ({ row }: { row: TaskRow }) => (
  <li data-test-id={`task-row-${row.id}`}>
    <span data-test-id={`task-id-${row.id}`}>{row.id}</span>{" "}
    <span data-test-id={`task-text-${row.id}`}>{row.text}</span>
  </li>
);
