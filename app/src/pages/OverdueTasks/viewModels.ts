import type { Priority, Task } from "../../services/tasks.ts";
import type {
    DoneOrUndatedTaskNotHighlightedOut,
    HighlightRemovedAfterDueDateMovedOut,
    NewTaskShows,
    NewTaskWithDueDateListedOut,
    NewTaskWithoutDueDateListedOut,
    OverdueHighlightShows,
    OverdueListOnOpenOut,
    OverdueListShows,
    OverdueOpenTaskHighlightedOut,
    PlainListShows,
} from "./controllers/models.ts";

type Shown = {
    task: Task;
    highlighted: boolean;
};

export type TaskRow = {
    id: string;
    text: string;
    dueDateValue: string;
    dueText: string;
    priority: Priority;
    statusText: string;
    highlighted: boolean;
    highlightLabel: string;
};

export type OverdueListOnOpenViewModel = {
    state: "OverdueListOnOpen";
    title: string;
    isEmpty: boolean;
    rows: TaskRow[];
};

export type NewTaskWithDueDateListedViewModel = {
    state: "NewTaskWithDueDateListed";
    title: string;
    isEmpty: boolean;
    rows: TaskRow[];
};

export type NewTaskWithoutDueDateListedViewModel = {
    state: "NewTaskWithoutDueDateListed";
    title: string;
    isEmpty: boolean;
    rows: TaskRow[];
};

export type OverdueOpenTaskHighlightedViewModel = {
    state: "OverdueOpenTaskHighlighted";
    title: string;
    isEmpty: boolean;
    rows: TaskRow[];
};

export type DoneOrUndatedTaskNotHighlightedViewModel = {
    state: "DoneOrUndatedTaskNotHighlighted";
    title: string;
    isEmpty: boolean;
    rows: TaskRow[];
};

export type HighlightRemovedAfterDueDateMovedViewModel = {
    state: "HighlightRemovedAfterDueDateMoved";
    title: string;
    isEmpty: boolean;
    rows: TaskRow[];
};

export type OverdueTasksViewModel =
    | OverdueListOnOpenViewModel
    | NewTaskWithDueDateListedViewModel
    | NewTaskWithoutDueDateListedViewModel
    | OverdueOpenTaskHighlightedViewModel
    | DoneOrUndatedTaskNotHighlightedViewModel
    | HighlightRemovedAfterDueDateMovedViewModel;

type ViewInput =
    | { state: "OverdueListOnOpen"; out: OverdueListOnOpenOut | null }
    | { state: "NewTaskWithDueDateListed"; out: NewTaskWithDueDateListedOut | null }
    | { state: "NewTaskWithoutDueDateListed"; out: NewTaskWithoutDueDateListedOut | null }
    | { state: "OverdueOpenTaskHighlighted"; out: OverdueOpenTaskHighlightedOut | null }
    | { state: "DoneOrUndatedTaskNotHighlighted"; out: DoneOrUndatedTaskNotHighlightedOut | null }
    | { state: "HighlightRemovedAfterDueDateMoved"; out: HighlightRemovedAfterDueDateMovedOut | null };

const pageTitle = "Overdue Tasks";

const dueDateValueOf = ({ dueDate }: { dueDate: string | null | undefined }): string => dueDate ?? "";

const dueTextOf = ({ dueDate }: { dueDate: string | null | undefined }): string => dueDate ?? "No due date";

const statusTextOf = ({ done, highlighted }: { done: boolean; highlighted: boolean }): string => {
    if (done) {
        return "done";
    }
    if (highlighted) {
        return "overdue";
    }
    return "open";
};

const highlightLabelOf = ({ highlighted }: { highlighted: boolean }): string => (highlighted ? "Overdue" : "Not highlighted");

const toRow = ({ shown }: { shown: Shown }): TaskRow => ({
    id: shown.task.id,
    text: shown.task.text,
    dueDateValue: dueDateValueOf({ dueDate: shown.task.dueDate }),
    dueText: dueTextOf({ dueDate: shown.task.dueDate }),
    priority: shown.task.priority,
    statusText: statusTextOf({ done: shown.task.done, highlighted: shown.highlighted }),
    highlighted: shown.highlighted,
    highlightLabel: highlightLabelOf({ highlighted: shown.highlighted }),
});

const toRows = ({ items }: { items: Shown[] }): TaskRow[] => items.map((item) => toRow({ shown: item }));

const overdueListRowsOf = ({ shows }: { shows: OverdueListShows | undefined }): Shown[] =>
    (shows?.tasks ?? []).map((task) => ({ task, highlighted: true }));

const pickedRowsOf = ({ shows }: { shows: OverdueHighlightShows | PlainListShows | undefined }): Shown[] =>
    (shows?.tasks ?? []).map((task) => ({ task, highlighted: task.id === shows?.highlightedTaskId }));

const newTaskRowsOf = ({ shows }: { shows: NewTaskShows | undefined }): Shown[] =>
    shows ? [{ task: shows.newTask, highlighted: false }] : [];

const overdueListOnOpenView = ({ out }: { out: OverdueListOnOpenOut | null }): OverdueListOnOpenViewModel => {
    const rows = toRows({ items: overdueListRowsOf({ shows: out?.shows }) });
    return { state: "OverdueListOnOpen", title: pageTitle, isEmpty: rows.length === 0, rows };
};

const newTaskWithDueDateListedView = ({ out }: { out: NewTaskWithDueDateListedOut | null }): NewTaskWithDueDateListedViewModel => {
    const rows = toRows({ items: newTaskRowsOf({ shows: out?.shows }) });
    return { state: "NewTaskWithDueDateListed", title: pageTitle, isEmpty: rows.length === 0, rows };
};

const newTaskWithoutDueDateListedView = ({ out }: { out: NewTaskWithoutDueDateListedOut | null }): NewTaskWithoutDueDateListedViewModel => {
    const rows = toRows({ items: newTaskRowsOf({ shows: out?.shows }) });
    return { state: "NewTaskWithoutDueDateListed", title: pageTitle, isEmpty: rows.length === 0, rows };
};

const overdueOpenTaskHighlightedView = ({ out }: { out: OverdueOpenTaskHighlightedOut | null }): OverdueOpenTaskHighlightedViewModel => {
    const rows = toRows({ items: pickedRowsOf({ shows: out?.shows }) });
    return { state: "OverdueOpenTaskHighlighted", title: pageTitle, isEmpty: rows.length === 0, rows };
};

const doneOrUndatedTaskNotHighlightedView = ({ out }: { out: DoneOrUndatedTaskNotHighlightedOut | null }): DoneOrUndatedTaskNotHighlightedViewModel => {
    const rows = toRows({ items: pickedRowsOf({ shows: out?.shows }) });
    return { state: "DoneOrUndatedTaskNotHighlighted", title: pageTitle, isEmpty: rows.length === 0, rows };
};

const highlightRemovedAfterDueDateMovedView = ({ out }: { out: HighlightRemovedAfterDueDateMovedOut | null }): HighlightRemovedAfterDueDateMovedViewModel => {
    const rows = toRows({ items: pickedRowsOf({ shows: out?.shows }) });
    return { state: "HighlightRemovedAfterDueDateMoved", title: pageTitle, isEmpty: rows.length === 0, rows };
};

export const toViewModel = (input: ViewInput): OverdueTasksViewModel => {
    switch (input.state) {
        case "OverdueListOnOpen":
            return overdueListOnOpenView({ out: input.out });
        case "NewTaskWithDueDateListed":
            return newTaskWithDueDateListedView({ out: input.out });
        case "NewTaskWithoutDueDateListed":
            return newTaskWithoutDueDateListedView({ out: input.out });
        case "OverdueOpenTaskHighlighted":
            return overdueOpenTaskHighlightedView({ out: input.out });
        case "DoneOrUndatedTaskNotHighlighted":
            return doneOrUndatedTaskNotHighlightedView({ out: input.out });
        case "HighlightRemovedAfterDueDateMoved":
            return highlightRemovedAfterDueDateMovedView({ out: input.out });
    }
};
