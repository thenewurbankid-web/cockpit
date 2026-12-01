import type { EditTaskTextViewModel, ShownTextViewModel } from "../viewModels.ts";

type TaskTextFieldProps = Pick<ShownTextViewModel, "text" | "message" | "showsMessage"> & {
    state: EditTaskTextViewModel["state"];
};

const textInputTestId = ({ state }: { state: EditTaskTextViewModel["state"] }): string => {
    if (state === "EditFormShowingCurrentTaskText") return "edit-text-input";
    if (state === "EditedTextEnteredUnsaved") return "edit-task-text-input";
    return "task-text-input";
};

const messageFor = ({ showsMessage, message }: Pick<ShownTextViewModel, "showsMessage" | "message">) =>
    showsMessage && message !== null ? <p id="text-error" role="alert" data-test-id="text-required-message">{message}</p> : null;

export function TaskTextField(props: TaskTextFieldProps) {
    const testId = textInputTestId({ state: props.state });
    return (
        <div>
            <label htmlFor="task-text">Task text</label>
            <input
                id="task-text"
                type="text"
                name="text"
                defaultValue={props.text}
                required
                aria-invalid={props.showsMessage}
                aria-describedby={props.showsMessage ? "text-error" : undefined}
                data-test-id={testId}
            />
            {messageFor({ showsMessage: props.showsMessage, message: props.message })}
        </div>
    );
}
