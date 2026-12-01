import type { ShownTextViewModel } from "../viewModels.ts";

type CurrentTaskSummaryProps = Pick<ShownTextViewModel, "taskId" | "text">;

export function CurrentTaskSummary({ taskId, text }: CurrentTaskSummaryProps) {
  return (
    <>
      <p>
        Task id: <span data-test-id="task-id">{taskId}</span>
      </p>
      <p data-test-id="edit-task-original-text">Current text: {text}</p>
      <p>
        Current saved text: <span data-test-id="saved-text">{text}</span>
      </p>
      <p>
        Due date: <time data-test-id="due-date" />
      </p>
      <p>
        Priority: <span data-test-id="priority" />
      </p>
    </>
  );
}
