import { useState } from "react";
import type { DueDatePickedView, EmptyDueDateFieldView } from "../viewModels.ts";

type TaskAddFormProps = Pick<EmptyDueDateFieldView, "fieldIsEmpty"> & Partial<Pick<DueDatePickedView, "pickedDueDateText">> & {
    onAddTask: () => void;
    onDueDatePicked: (dueDateText: string) => void;
};

export function TaskAddForm(props: TaskAddFormProps) {
    const [text, setText] = useState("");
    const dueDateValue = props.fieldIsEmpty ? "" : (props.pickedDueDateText ?? "");

    return (
        <form
            data-test-id="add-task-form"
            onSubmit={(event) => {
                event.preventDefault();
                props.onAddTask();
                setText("");
            }}
        >
            <label htmlFor="task-text">Task</label>
            <input
                id="task-text"
                type="text"
                name="text"
                data-test-id="task-text-input"
                value={text}
                onChange={(event) => setText(event.currentTarget.value)}
            />
            <label htmlFor="due-date">Due date (optional)</label>
            <input
                id="due-date"
                type="date"
                name="dueDate"
                data-test-id="due-date-input"
                value={dueDateValue}
                onChange={(event) => props.onDueDatePicked(event.currentTarget.value)}
            />
            <button type="submit" data-test-id="add-task-button">Add</button>
        </form>
    );
}
