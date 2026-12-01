import type { EditTaskTextViewModel } from "../viewModels.ts";

type TaskDueAndPriorityFieldsProps = EditTaskTextViewModel & {
    onDueDateChange: (value: string) => void;
    onPriorityChange: (value: string) => void;
};

type ChangeEventLike = {
    target: {
        value: string;
    };
};

const readEventValue = (event: ChangeEventLike): string => event.target.value;

const handleDueDateChange = (props: TaskDueAndPriorityFieldsProps) => (event: ChangeEventLike) => {
    props.onDueDateChange(readEventValue(event));
};

const handlePriorityChange = (props: TaskDueAndPriorityFieldsProps) => (event: ChangeEventLike) => {
    props.onPriorityChange(readEventValue(event));
};

export const TaskDueAndPriorityFields = (props: TaskDueAndPriorityFieldsProps) => {
    return (
        <>
            <label htmlFor="edit-due">Due date</label>
            <input
                id="edit-due"
                type="date"
                name="dueDate"
                data-test-id="edit-due-input"
                onChange={handleDueDateChange(props)}
            />
            <label htmlFor="edit-priority">Priority</label>
            <select
                id="edit-priority"
                name="priority"
                data-test-id="edit-priority-select"
                defaultValue="normal"
                onChange={handlePriorityChange(props)}
            >
                <option value="low">low</option>
                <option value="normal" data-test-id="priority-normal">normal</option>
                <option value="high">high</option>
            </select>
        </>
    );
};
