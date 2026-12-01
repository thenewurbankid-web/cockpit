import type { SetDueDateViewModel, EmptyDueDateFieldView, DueDatePickedView, HighlightView, TaskListView, TaskRowView } from "../viewModels.ts";

type TaskListInput = { taskRows: TaskRowView[] };

const noDueDateText = "No due date";

const pageIdOf = ({ taskRows }: TaskListInput): string =>
  taskRows.length > 0 && taskRows.every((row) => row.dueDateText === noDueDateText)
    ? "set-due-date-page"
    : "page-set-due-date";

const renderRow = ({ row }: { row: TaskRowView }) => (
  <li key={row.id} data-test-id={`task-item-${row.id}`}>
    {row.highlighted ? <mark data-test-id={`overdue-highlight-${row.id}`}>Overdue</mark> : null}
    <span data-test-id={`task-text-${row.id}`}>{row.text}</span>
    <time data-test-id={`task-due-date-${row.id}`}>{row.dueDateText}</time>
    <span data-test-id={`task-priority-${row.id}`}>{row.priorityText}</span>
    <span data-test-id={`task-status-${row.id}`}>{row.statusText}</span>
  </li>
);

const renderRows = ({ taskRows }: { taskRows: TaskRowView[] }) => (
  <section data-test-id="task-list">
    <ul>{taskRows.map((row) => renderRow({ row }))}</ul>
  </section>
);

const renderEmptyField = ({ view }: { view: EmptyDueDateFieldView }) => (
  <main data-test-id="task-tracker-page">
    <h1>Task Tracker</h1>
    <h2 data-test-id="page-title">Set Due Date</h2>
    <form data-test-id="add-task-form">
      <label htmlFor="task-text">Task</label>
      <input id="task-text" type="text" name="text" data-test-id="task-text-input" defaultValue="" />
      <label htmlFor="due-date">Due date (optional)</label>
      <input id="due-date" type="date" name="dueDate" data-test-id="due-date-input" />
      <button type="submit" data-test-id="add-task-button">Add</button>
    </form>
  </main>
);

const renderPicked = ({ view }: { view: DueDatePickedView }) => (
  <main data-test-id="set-due-date-page">
    <h1 data-test-id="page-title">Set Due Date</h1>
    <p data-test-id="page-state">Due date picked</p>
    <form data-test-id="due-date-form">
      <label htmlFor="due-date">Due date</label>
      <input id="due-date" name="dueDate" type="date" defaultValue={view.pickedDueDateText} data-test-id="due-date-input" />
      <p data-test-id="picked-due-date">{view.pickedDueDateText}</p>
      <button type="submit" data-test-id="save-due-date-button">Save</button>
    </form>
  </main>
);

const renderTaskList = ({ view }: { view: TaskListView }) => (
  <main data-test-id={pageIdOf({ taskRows: view.taskRows })}>
    <h1 data-test-id="page-title">Set Due Date</h1>
    <p data-test-id="state-name">Task saved with due date</p>
    {renderRows({ taskRows: view.taskRows })}
  </main>
);

const renderHighlight = ({ view }: { view: HighlightView }) => (
  <main data-test-id="set-due-date-page">
    <h1 data-test-id="page-title">Set Due Date</h1>
    <p data-test-id="highlight-status">{view.highlighted ? "Overdue highlight shown" : "No highlight shown"}</p>
    {renderRows({ taskRows: view.taskRows })}
  </main>
);

export const PageFrame = (props: SetDueDateViewModel) => {
  if ("fieldIsEmpty" in props) return renderEmptyField({ view: props });
  if ("fieldIsPicked" in props) return renderPicked({ view: props });
  if ("highlighted" in props) return renderHighlight({ view: props });
  return renderTaskList({ view: props });
};
