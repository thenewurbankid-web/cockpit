import type { FilterPressedView, FilterTasksViewModel, TaskRowView } from "../viewModels.ts";

const stateLabelOf = ({ viewModel }: { viewModel: FilterTasksViewModel }) =>
  "stateLabel" in viewModel ? viewModel.stateLabel : null;

const statusOf = ({ row }: { row: TaskRowView }) =>
  "statusText" in row && typeof row.statusText === "string" ? row.statusText : null;

const isOverdueRow = ({ row }: { row: TaskRowView }) =>
  "overdue" in row && row.overdue === true;

const FilterButton = ({ name, label, pressed }: { name: string; label: string; pressed: boolean }) => (
  <button type="button" data-test-id={`filter-${name}`} aria-pressed={pressed ? "true" : "false"}>
    {label}
  </button>
);

const FilterNav = ({ filterPressed }: { filterPressed: FilterPressedView }) => (
  <nav aria-label="Task filter" data-test-id="filter-nav">
    <FilterButton name="open" label="Open" pressed={filterPressed.open} />
    <FilterButton name="done" label="Done" pressed={filterPressed.done} />
    <FilterButton name="all" label="All" pressed={filterPressed.all} />
  </nav>
);

const TaskRow = ({ row }: { row: TaskRowView }) => {
  const status = statusOf({ row });
  const overdue = isOverdueRow({ row });
  return (
    <li
      data-test-id={`task-item-${row.id}`}
      data-overdue={overdue ? "true" : "false"}
      data-done={row.done ? "true" : "false"}
    >
      <label>
        <input
          type="checkbox"
          data-test-id={`task-done-${row.id}`}
          checked={row.done}
          readOnly
        />{" "}
        <span data-test-id={`task-text-${row.id}`}>{row.text}</span>
      </label>
      <time data-test-id={`task-due-${row.id}`} dateTime={row.dueDate}>
        {row.dueText}
      </time>
      <span data-test-id={`task-priority-${row.id}`}>{row.priority}</span>
      {status === null ? null : <span data-test-id={`task-status-${row.id}`}>{status}</span>}
    </li>
  );
};

const TaskRows = ({ rows }: { rows: TaskRowView[] }) => (
  <ul data-test-id="task-list">
    {rows.map((row) => (
      <TaskRow key={row.id} row={row} />
    ))}
  </ul>
);

const StateLabel = ({ label }: { label: string | null }) =>
  label === null ? null : (
    <p data-test-id="filter-state-label">
      <span data-test-id="filter-state-text">{label}</span>
    </p>
  );

export const FilterTasksPageFrame = (viewModel: FilterTasksViewModel) => {
  const rows: TaskRowView[] = viewModel.rows;
  return (
    <main data-test-id="filter-tasks-page">
      <h1 data-test-id="filter-tasks-title">
        <span data-test-id="page-title">{viewModel.title}</span>
      </h1>
      <StateLabel label={stateLabelOf({ viewModel })} />
      <FilterNav filterPressed={viewModel.filterPressed} />
      <TaskRows rows={rows} />
    </main>
  );
};
