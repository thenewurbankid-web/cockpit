import type { Priority } from "../../../services/tasks.ts";

export type EmptyDueDateFieldShows = {
    dueDate: string | null;
    message: string;
};

export type DueDatePickedShows = {
    dueDate: string;
    message: string;
};

export type TaskSavedWithDueDateShows = {
    taskId: string;
    text: string;
    dueDate: string;
    priority: Priority;
    message: string;
};

export type TaskSavedWithNoDateShows = {
    taskId: string;
    text: string;
    dueDate: null;
    priority: Priority;
    message: string;
};

export type OverdueHighlightShownShows = {
    taskId: string;
    dueDate: string;
    highlighted: true;
};

export type NoHighlightShownShows = {
    taskId: string;
    dueDate: string | null;
    highlighted: false;
};

export type HighlightRemovedShows = {
    taskId: string;
    highlighted: false;
};

export type EmptyDueDateFieldIn = {
    event: "start";
    data: {};
};

export type EmptyDueDateFieldOut = {
    next: "dueDatePicked" | "taskSavedWithNoDate" | "overdueHighlightShown" | "noHighlightShown" | "stay";
    shows: EmptyDueDateFieldShows;
};

export type DueDatePickedIn = {
    event: "dueDatePicked";
    data: EmptyDueDateFieldShows & {
        pickedDate?: string;
    };
};

export type DueDatePickedOut = {
    next: "taskSavedWithDueDate" | "stay";
    shows: DueDatePickedShows;
};

export type TaskSavedWithDueDateIn = {
    event: "taskSavedWithDueDate";
    data: DueDatePickedShows;
};

export type TaskSavedWithDueDateOut = {
    next: "stay";
    shows: TaskSavedWithDueDateShows;
};

export type TaskSavedWithNoDateIn = {
    event: "taskSavedWithNoDate";
    data: EmptyDueDateFieldShows;
};

export type TaskSavedWithNoDateOut = {
    next: "stay";
    shows: TaskSavedWithNoDateShows;
};

export type OverdueHighlightShownIn = {
    event: "overdueHighlightShown";
    data: EmptyDueDateFieldShows;
};

export type OverdueHighlightShownOut = {
    next: "stay";
    shows: OverdueHighlightShownShows;
};

export type NoHighlightShownIn = {
    event: "noHighlightShown";
    data: EmptyDueDateFieldShows;
};

export type NoHighlightShownOut = {
    next: "stay";
    shows: NoHighlightShownShows;
};

export type HighlightRemovedIn = {
    event: "highlightRemoved";
    data: {};
};

export type HighlightRemovedOut = {
    next: "stay";
    shows: HighlightRemovedShows;
};

export const setDueDateStateNames = [
    "emptyDueDateField",
    "dueDatePicked",
    "taskSavedWithDueDate",
    "taskSavedWithNoDate",
    "overdueHighlightShown",
    "noHighlightShown",
    "highlightRemoved",
] as const;
