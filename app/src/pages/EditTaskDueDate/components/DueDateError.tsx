import type { EditTaskDueDateViewModel } from "../viewModels.ts";

type DueDateErrorProps = Pick<EditTaskDueDateViewModel, "state" | "message" | "hasMessage">;

const isInvalidDateState = ({ state }: { state: string }) => state === "InvalidDateRefusedOldDateKept";

const isNoDueDateState = ({ state }: { state: string }) => state === "DueDateClearedNoDueDate";

const isErrorShown = ({ state, hasMessage }: { state: string; hasMessage: boolean }) =>
  hasMessage && isInvalidDateState({ state });

const isNoDueDateShown = ({ state, hasMessage }: { state: string; hasMessage: boolean }) =>
  hasMessage && isNoDueDateState({ state });

const messageText = ({ message, shown }: { message: string; shown: boolean }) => (shown ? message : "");

const InvalidDateAlert = ({ state, message, hasMessage }: DueDateErrorProps) => (
  <p
    role="alert"
    data-test-id="due-date-error"
    hidden={!isErrorShown({ state, hasMessage })}
  >
    {messageText({ message, shown: isErrorShown({ state, hasMessage }) })}
  </p>
);

const NoDueDateMessage = ({ state, message, hasMessage }: DueDateErrorProps) => (
  <p
    data-test-id="due-date-message"
    hidden={!isNoDueDateShown({ state, hasMessage })}
  >
    {messageText({ message, shown: isNoDueDateShown({ state, hasMessage }) })}
  </p>
);

export const DueDateError = (props: DueDateErrorProps) => (
  <>
    <InvalidDateAlert {...props} />
    <NoDueDateMessage {...props} />
  </>
);
