import type { EditTaskDueDateViewModel } from "../viewModels.ts";

type StatusLineProps = Pick<EditTaskDueDateViewModel, "state" | "message" | "hasMessage">;

const toStateText = ({ state }: { state: string }): string => {
  const words = state.replace(/([a-z])([A-Z])/g, "$1 $2").toLowerCase();
  return words.charAt(0).toUpperCase() + words.slice(1);
};

const toStatusText = ({ state, message, hasMessage }: StatusLineProps): string =>
  hasMessage ? message : toStateText({ state });

export const StatusLine = (props: StatusLineProps) => {
  const text = toStatusText(props);
  return (
    <div data-test-id="page-state">
      <p data-test-id="edit-status" role="status">{text}</p>
    </div>
  );
};
