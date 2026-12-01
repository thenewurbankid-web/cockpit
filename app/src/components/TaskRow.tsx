import type { TaskRowViewModel } from "../pages/AddTask/viewModels.ts";

type TaskRowItemProps = TaskRowViewModel & {
    onToggleDone: ({ id, done }: { id: string; done: boolean }) => void;
    onDelete: ({ id }: { id: string }) => void;
};

const TaskRowItem = (props: TaskRowItemProps) => {
    const { id, text, statusText, dueDateText, priorityText, done, checkboxLabel, onToggleDone, onDelete } = props;
    return (
        <li data-test-id={`task-item-${id}`}>
            <input
                type="checkbox"
                data-test-id={`task-done-checkbox-${id}`}
                checked={done}
                aria-label={checkboxLabel}
                onChange={() => onToggleDone({ id, done: !done })}
            />
            <span data-test-id={`task-text-${id}`}>{text}</span>
            <span data-test-id={`task-status-${id}`}>{statusText}</span>
            <span data-test-id={`task-due-date-${id}`}>{dueDateText}</span>
            <span data-test-id={`task-priority-${id}`}>{priorityText}</span>
            <button
                type="button"
                data-test-id={`delete-task-button-${id}`}
                onClick={() => onDelete({ id })}
            >
                Delete
            </button>
        </li>
    );
};

export { TaskRowItem as TaskRow };
