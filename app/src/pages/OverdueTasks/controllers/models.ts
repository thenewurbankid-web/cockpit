import type { Task } from "../../../services/tasks.ts";

export type OverdueListShows = {
    tasks: Task[];
    overdueCount: number;
};

export type OverdueHighlightShows = OverdueListShows & {
    highlightedTaskId: string;
};

export type PlainListShows = OverdueListShows & {
    highlightedTaskId: null;
};

export type NewTaskShows = OverdueListShows & {
    newTask: Task;
};

export type OverdueListOnOpenIn = {
    event: "start";
    data: {};
};

export type OverdueListOnOpenOut = {
    next: "overdueOpenTaskFound" | "doneOrUndatedTaskFound" | "stay";
    shows: OverdueListShows;
};

export type NewTaskWithDueDateListedIn = {
    event: never;
    data: never;
};

export type NewTaskWithDueDateListedOut = {
    next: "stay";
    shows: NewTaskShows;
};

export type NewTaskWithoutDueDateListedIn = {
    event: never;
    data: never;
};

export type NewTaskWithoutDueDateListedOut = {
    next: "stay";
    shows: NewTaskShows;
};

export type OverdueOpenTaskHighlightedIn = {
    event: "overdueOpenTaskFound";
    data: OverdueListShows & {
        overdueTask?: Task;
    };
};

export type OverdueOpenTaskHighlightedOut = {
    next: "dueDateMoved" | "stay";
    shows: OverdueHighlightShows;
};

export type DoneOrUndatedTaskNotHighlightedIn = {
    event: "doneOrUndatedTaskFound";
    data: OverdueListShows & {
        plainTask?: Task;
    };
};

export type DoneOrUndatedTaskNotHighlightedOut = {
    next: "stay";
    shows: PlainListShows;
};

export type HighlightRemovedAfterDueDateMovedIn = {
    event: "dueDateMoved";
    data: OverdueHighlightShows;
};

export type HighlightRemovedAfterDueDateMovedOut = {
    next: "stay";
    shows: PlainListShows;
};

export const overdueTasksStateNames = [
    "OverdueListOnOpen",
    "NewTaskWithDueDateListed",
    "NewTaskWithoutDueDateListed",
    "OverdueOpenTaskHighlighted",
    "DoneOrUndatedTaskNotHighlighted",
    "HighlightRemovedAfterDueDateMoved",
] as const;
