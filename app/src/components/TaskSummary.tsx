import type { EditTaskDueDateViewModel } from "../pages/EditTaskDueDate/viewModels.ts";
import type { PriorityView } from "../pages/SetPriority/viewModels.ts";

type TaskSummaryProps = Pick<EditTaskDueDateViewModel, "dueDate" | "hasDueDate"> &
    Pick<PriorityView, "priorityText"> & {
        taskId: string;
        taskText: string;
    };

const dueDateText = ({ dueDate, hasDueDate }: { dueDate: string; hasDueDate: boolean }) =>
    hasDueDate ? dueDate : "No due date";

const TaskIdLine = ({ taskId, taskText }: { taskId: string; taskText: string }) => (
    <p>
        Task <span data-test-id="task-id">{taskId}</span>:{" "}
        <span data-test-id="task-text">{taskText}</span>
    </p>
);

const TaskDueLine = ({ dueDate, hasDueDate }: { dueDate: string; hasDueDate: boolean }) => (
    <p>
        Due{" "}
        <time data-test-id="task-due-date" dateTime={hasDueDate ? dueDate : undefined}>
            {dueDateText({ dueDate, hasDueDate })}
        </time>
    </p>
);

const TaskPriorityLine = ({ priorityText }: { priorityText: string }) => (
    <p>
        Priority: <span data-test-id="task-priority">{priorityText}</span>
    </p>
);

const TaskCurrentDueLine = ({ dueDate, hasDueDate }: { dueDate: string; hasDueDate: boolean }) => (
    <p>
        Current due date:{" "}
        <span data-test-id="current-due-date">{dueDateText({ dueDate, hasDueDate })}</span>
    </p>
);

export const TaskSummary = (props: TaskSummaryProps) => (
    <section data-test-id="task-card">
        <TaskIdLine taskId={props.taskId} taskText={props.taskText} />
        <TaskDueLine dueDate={props.dueDate} hasDueDate={props.hasDueDate} />
        <TaskPriorityLine priorityText={props.priorityText} />
        <TaskCurrentDueLine dueDate={props.dueDate} hasDueDate={props.hasDueDate} />
    </section>
);
