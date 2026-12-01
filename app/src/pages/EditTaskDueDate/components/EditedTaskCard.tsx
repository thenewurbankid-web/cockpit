import type { EditTaskDueDateViewModel } from "../viewModels.ts";

type EditedTaskCardProps = Pick<EditTaskDueDateViewModel, "dueDate"> & {
    id: string;
    text: string;
    priority: string;
};

export const EditedTaskCard = ({ id, text, dueDate, priority }: EditedTaskCardProps) => (
    <section data-test-id="edited-task">
        <h2 data-test-id="edited-task-id">{id}</h2>
        <p data-test-id="edited-task-text">{text}</p>
        <p>
            Due date: <time data-test-id="edited-task-due-date" {...{ datetime: dueDate }}>{dueDate}</time>
        </p>
        <p>
            Priority: <span data-test-id="edited-task-priority">{priority}</span>
        </p>
    </section>
);
