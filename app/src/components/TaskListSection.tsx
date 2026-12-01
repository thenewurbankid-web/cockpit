import type { TaskRowViewModel } from "../pages/AddTask/viewModels.ts";

type TaskListSectionProps = {
    taskRows: TaskRowViewModel[];
    onToggleDone: ({ id, done }: { id: string; done: boolean }) => void;
};

const TaskRowItem = ({ row, onToggleDone }: { row: TaskRowViewModel; onToggleDone: TaskListSectionProps["onToggleDone"] }) => (
    <li data-test-id={`task-item-${row.id}`}>
        <input
            type="checkbox"
            data-test-id={`task-done-checkbox-${row.id}`}
            aria-label={row.checkboxLabel}
            checked={row.done}
            onChange={() => onToggleDone({ id: row.id, done: !row.done })}
        />
        <span data-test-id={`task-text-${row.id}`}>{row.text}</span>
        <span data-test-id={`task-status-${row.id}`}>{row.statusText}</span>
        <span data-test-id={`task-due-date-${row.id}`}>{row.dueDateText}</span>
        <span data-test-id={`task-priority-${row.id}`}>{row.priorityText}</span>
    </li>
);

export const TaskListSection = ({ taskRows, onToggleDone }: TaskListSectionProps) => (
    <section data-test-id="task-list-section">
        <h2>Tasks</h2>
        <ul data-test-id="task-list">
            {taskRows.map((row) => (
                <TaskRowItem key={row.id} row={row} onToggleDone={onToggleDone} />
            ))}
        </ul>
    </section>
);
