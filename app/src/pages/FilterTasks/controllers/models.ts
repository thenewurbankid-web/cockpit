import type { Task } from "../../../services/tasks.ts";

export type PageOpenedWithTasksListedIn = {
    event: "start";
    data: {};
};

export type PageOpenedWithTasksListedOut = {
    next: "openFilterChosen" | "doneFilterChosen" | "allFilterChosen" | "stay";
    shows: {
        tasks: Task[];
    };
};

export type OpenFilterShowsOnlyOpenTasksIn = {
    event: "openFilterChosen";
    data: {
        tasks: Task[];
    };
};

export type OpenFilterShowsOnlyOpenTasksOut = {
    next: "stay";
    shows: {
        filter: "open";
        tasks: Task[];
    };
};

export type DoneFilterShowsOnlyDoneTasksIn = {
    event: "doneFilterChosen";
    data: {
        tasks: Task[];
    };
};

export type DoneFilterShowsOnlyDoneTasksOut = {
    next: "stay";
    shows: {
        filter: "done";
        tasks: Task[];
    };
};

export type AllFilterShowsOpenAndDoneTasksIn = {
    event: "allFilterChosen";
    data: {
        tasks: Task[];
    };
};

export type AllFilterShowsOpenAndDoneTasksOut = {
    next: "stay";
    shows: {
        filter: "all";
        tasks: Task[];
    };
};

export const filterTasksStateNames = [
    "PageOpenedWithTasksListed",
    "OpenFilterShowsOnlyOpenTasks",
    "DoneFilterShowsOnlyDoneTasks",
    "AllFilterShowsOpenAndDoneTasks",
] as const;
