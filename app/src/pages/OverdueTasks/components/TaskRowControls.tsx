import type { TaskRow } from "../viewModels.ts";

type Props = {
  row: TaskRow;
  isDone: boolean;
  onToggleDone: (id: string) => void;
  onEdit: (id: string) => void;
  onDelete: (id: string) => void;
};

export const TaskRowControls = (props: Props) => {
  const { row, isDone, onToggleDone, onEdit, onDelete } = props;
  return (
    <>
      <input
        type="checkbox"
        data-test-id="task-done-checkbox"
        aria-label={`Done: ${row.text}`}
        checked={isDone}
        onChange={() => onToggleDone(row.id)}
      />
      <button type="button" data-test-id="task-edit-button" onClick={() => onEdit(row.id)}>
        Edit
      </button>
      <button type="button" data-test-id="task-delete-button" onClick={() => onDelete(row.id)}>
        Delete
      </button>
    </>
  );
};
