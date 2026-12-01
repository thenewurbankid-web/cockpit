import type { Row, TasksViewModel } from "../pages/CompleteTasks/viewModels.ts";

type View = TasksViewModel["view"];

type TickInput = { id: string; checked: boolean };

type TaskListProps = {
  rows: Row[];
  view: View;
  onTickTask: (input: TickInput) => void;
};

type RowsInput = { rows: Row[] };

type ViewInput = { view: View };

type OpenIdInput = { rows: Row[]; view: View };

type RowInput = { row: Row; onTickTask: TaskListProps["onTickTask"] };

type RowListInput = { rows: Row[]; onTickTask: TaskListProps["onTickTask"] };

type OpenSectionInput = { rows: Row[]; view: View; onTickTask: TaskListProps["onTickTask"] };

type DoneSectionInput = { rows: Row[]; onTickTask: TaskListProps["onTickTask"] };

export const splitOpenRows = ({ rows }: RowsInput): Row[] => rows.filter((row) => !row.checked);

export const splitDoneRows = ({ rows }: RowsInput): Row[] => rows.filter((row) => row.checked);

export const showsOpenSection = ({ view }: ViewInput): boolean => view !== "done";

export const showsDoneSection = ({ view }: ViewInput): boolean => view !== "open";

export const openSectionIdOf = ({ rows, view }: OpenIdInput): string =>
  view === "open" && rows.length > 0 ? "open-view" : "task-list-open";

export const TaskRowItem = ({ row, onTickTask }: RowInput) => (
  <li data-test-id={`task-item-${row.id}`} data-highlighted={row.highlighted ? "true" : "false"}>
    <label>
      <input
        type="checkbox"
        data-test-id={`task-checkbox-${row.id}`}
        checked={row.checked}
        aria-label={row.checkboxLabel}
        onChange={() => onTickTask({ id: row.id, checked: !row.checked })}
      />
      <span data-test-id={`task-text-${row.id}`}>{row.text}</span>
    </label>
    <time data-test-id={`task-due-${row.id}`}>{row.dueDateText}</time>
    <span data-test-id={`task-priority-${row.id}`}>{row.priority}</span>
    <span data-test-id={`task-status-${row.id}`}>{row.statusText}</span>
    {row.highlighted ? <mark data-test-id={`task-overdue-${row.id}`}>Overdue</mark> : null}
  </li>
);

export const TaskRowList = ({ rows, onTickTask }: RowListInput) => (
  <>
    {rows.map((row) => (
      <TaskRowItem key={row.id} row={row} onTickTask={onTickTask} />
    ))}
  </>
);

export const OpenSection = ({ rows, view, onTickTask }: OpenSectionInput) => (
  <section data-test-id={openSectionIdOf({ rows, view })} aria-label="Open tasks">
    <h2>Open</h2>
    <ul data-test-id="open-task-list">
      <TaskRowList rows={rows} onTickTask={onTickTask} />
    </ul>
  </section>
);

export const DoneSection = ({ rows, onTickTask }: DoneSectionInput) => (
  <section data-test-id="done-view" aria-label="Done tasks">
    <h2>Done</h2>
    <ul>
      <TaskRowList rows={rows} onTickTask={onTickTask} />
    </ul>
  </section>
);

export const TaskList = ({ rows, view, onTickTask }: TaskListProps) => (
  <div data-test-id="task-list">
    {showsOpenSection({ view }) ? (
      <OpenSection rows={splitOpenRows({ rows })} view={view} onTickTask={onTickTask} />
    ) : null}
    {showsDoneSection({ view }) ? (
      <DoneSection rows={splitDoneRows({ rows })} onTickTask={onTickTask} />
    ) : null}
  </div>
);
