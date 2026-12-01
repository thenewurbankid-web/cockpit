import { useState } from 'react';

type Priority = "low" | "normal" | "high";

type ValueEvent = { target: { value: string } };

type FormEventLike = { preventDefault: () => void };

type NewTaskInput = {
    text: string;
    dueDate: string;
    priority: Priority;
};

type AddTaskFormProps = {
    text: string;
    dueDate: string;
    priority: Priority;
    onTextChange: (input: { value: string }) => void;
    onDueDateChange: (input: { value: string }) => void;
    onPriorityChange: (input: { value: Priority }) => void;
    onAdd: (input: NewTaskInput) => void;
};

const readValue = (input: { event: ValueEvent }): string => input.event.target.value;

const submitNewTask = (input: {
    event: FormEventLike;
    props: AddTaskFormProps;
    text: string;
    dueDate: string;
    clear: () => void;
}): void => {
    input.event.preventDefault();
    input.props.onAdd({
        text: input.text,
        dueDate: input.dueDate,
        priority: input.props.priority,
    });
    input.clear();
};

const changeText = (input: { event: ValueEvent; props: AddTaskFormProps; setText: (value: string) => void }): void => {
    const value = readValue({ event: input.event });
    input.setText(value);
    input.props.onTextChange({ value });
};

const changeDueDate = (input: { event: ValueEvent; props: AddTaskFormProps; setDueDate: (value: string) => void }): void => {
    const value = readValue({ event: input.event });
    input.setDueDate(value);
    input.props.onDueDateChange({ value });
};

const changePriority = (input: { event: ValueEvent; props: AddTaskFormProps }): void => {
    input.props.onPriorityChange({ value: readValue({ event: input.event }) as Priority });
};

export function AddTaskForm(props: AddTaskFormProps) {
    const [text, setText] = useState<string>(props.text);
    const [dueDate, setDueDate] = useState<string>(props.dueDate);

    const clear = (): void => {
        setText('');
        setDueDate('');
    };

    return (
        <form
            data-test-id="add-task-form"
            onSubmit={(event: FormEventLike) => submitNewTask({ event, props, text, dueDate, clear })}
        >
            <label htmlFor="new-task-text">New task</label>
            <input
                id="new-task-text"
                type="text"
                name="text"
                data-test-id="new-task-input"
                value={text}
                onChange={(event: ValueEvent) => changeText({ event, props, setText })}
            />
            <label htmlFor="new-task-due-date">Due date (optional)</label>
            <input
                id="new-task-due-date"
                type="date"
                name="dueDate"
                data-test-id="new-task-due-date-input"
                value={dueDate}
                onChange={(event: ValueEvent) => changeDueDate({ event, props, setDueDate })}
            />
            <label htmlFor="new-task-priority">Priority</label>
            <select
                id="new-task-priority"
                name="priority"
                data-test-id="new-task-priority-select"
                value={props.priority}
                onChange={(event: ValueEvent) => changePriority({ event, props })}
            >
                <option value="low">low</option>
                <option value="normal">normal</option>
                <option value="high">high</option>
            </select>
            <button type="submit" data-test-id="add-task-button">Add</button>
        </form>
    );
}
