import type { Task } from "../../services/tasks.ts";
import type { EmptyTaskTextBoxOut, TaskTextTypedInBoxOut, NewOpenTaskInTaskListOut } from "./controllers/models.ts";

export type EmptyTaskTextBoxViewModel = {
    pageTitle: string;
    boxText: string;
};

export type TaskTextTypedInBoxViewModel = {
    boxText: string;
    draftNote: string;
};

export type TaskRowViewModel = {
    id: string;
    text: string;
    statusText: string;
    dueDateText: string;
    priorityText: string;
    done: boolean;
    checkboxLabel: string;
};

export type NewOpenTaskInTaskListViewModel = {
    boxText: string;
    taskRows: TaskRowViewModel[];
};

export type PageViewModel = EmptyTaskTextBoxViewModel | TaskTextTypedInBoxViewModel | NewOpenTaskInTaskListViewModel;

export type ToViewModelIn =
    | { state: "EmptyTaskTextBox"; out: EmptyTaskTextBoxOut | null }
    | { state: "TaskTextTypedInBox"; out: TaskTextTypedInBoxOut | null }
    | { state: "NewOpenTaskInTaskList"; out: NewOpenTaskInTaskListOut | null };

const pageTitle = "Add Task";
const draftNote = "Draft only: no id until the task is saved. Task text is typed in the box; the list is not shown in this state.";

export const capitalize = ({ text }: { text: string }): string =>
    text.charAt(0).toUpperCase() + text.slice(1);

export const statusTextOf = ({ done }: { done: boolean }): string =>
    done ? "Done" : "Open";

export const taskRow = ({ task }: { task: Task }): TaskRowViewModel => ({
    id: task.id,
    text: task.text,
    statusText: statusTextOf({ done: task.done }),
    dueDateText: task.dueDate ?? "No due date",
    priorityText: capitalize({ text: task.priority ?? "normal" }),
    done: task.done,
    checkboxLabel: `Mark ${task.text} as done`,
});

export const taskRowsFrom = ({ task }: { task: Task | undefined }): TaskRowViewModel[] =>
    task ? [taskRow({ task })] : [];

export const emptyTaskTextBoxViewModel = ({ out }: { out: EmptyTaskTextBoxOut | null }): EmptyTaskTextBoxViewModel => ({
    pageTitle,
    boxText: out?.shows?.text ?? "",
});

export const taskTextTypedInBoxViewModel = ({ out }: { out: TaskTextTypedInBoxOut | null }): TaskTextTypedInBoxViewModel => ({
    boxText: out?.shows?.text ?? "",
    draftNote,
});

export const newOpenTaskInTaskListViewModel = ({ out }: { out: NewOpenTaskInTaskListOut | null }): NewOpenTaskInTaskListViewModel => ({
    boxText: "",
    taskRows: taskRowsFrom({ task: out?.shows?.task }),
});

export const toViewModel = (input: ToViewModelIn): PageViewModel => {
    if (input.state === "EmptyTaskTextBox") {
        return emptyTaskTextBoxViewModel({ out: input.out });
    }
    if (input.state === "TaskTextTypedInBox") {
        return taskTextTypedInBoxViewModel({ out: input.out });
    }
    return newOpenTaskInTaskListViewModel({ out: input.out });
};
