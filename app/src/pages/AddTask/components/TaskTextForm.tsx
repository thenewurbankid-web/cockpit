import { useState } from 'react';
import type { EmptyTaskTextBoxViewModel } from "../viewModels.ts";

type TaskTextFormProps = Pick<EmptyTaskTextBoxViewModel, "boxText"> & {
    onTextChange: (input: { text: string }) => void;
    onAddSubmit: (input: { text: string }) => void;
};

export const TaskTextForm = (props: TaskTextFormProps) => {
    const { boxText, onTextChange, onAddSubmit } = props;
    const [text, setText] = useState(boxText);

    const handleSubmit = (event: { preventDefault: () => void }) => {
        event.preventDefault();
        onAddSubmit({ text });
        setText('');
    };

    const handleChange = (event: { target: { value: string } }) => {
        setText(event.target.value);
        onTextChange({ text: event.target.value });
    };

    return (
        <form data-test-id="add-task-form" onSubmit={handleSubmit}>
            <label htmlFor="task-text">Task</label>
            <input
                id="task-text"
                type="text"
                name="taskText"
                value={text}
                onChange={handleChange}
                data-test-id="task-text-input"
            />
            <button type="submit" data-test-id="add-task-button">Add</button>
        </form>
    );
};
