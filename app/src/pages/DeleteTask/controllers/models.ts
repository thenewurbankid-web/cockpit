import type { Priority } from "../../../services/tasks.ts";

type TaskShow = {
    id: string;
    text: string;
    dueDate: string | null;
    priority: Priority;
    done: boolean;
};

type TaskListShows = {
    tasks: TaskShow[];
};

type RemovedTaskShows = {
    removedTaskId: string;
    tasks: TaskShow[];
};

type RemovedTaskIn = TaskListShows & {
    removedTaskId?: string;
};

export type TaskListWithOpenTaskIn = {
    event: 'start';
    data: {};
};

export type TaskListWithOpenTaskOut = {
    next: 'openTaskDeleted' | 'taskTicked' | 'stay';
    shows: TaskListShows;
};

export type TaskListWithDoneTaskIn = {
    event: 'taskTicked';
    data: TaskListShows;
};

export type TaskListWithDoneTaskOut = {
    next: 'doneTaskDeleted' | 'stay';
    shows: TaskListShows;
};

export type OpenTaskRemovedFromListIn = {
    event: 'openTaskDeleted';
    data: RemovedTaskIn;
};

export type OpenTaskRemovedFromListOut = {
    next: 'stay';
    shows: RemovedTaskShows;
};

export type DoneTaskRemovedFromListIn = {
    event: 'doneTaskDeleted';
    data: RemovedTaskIn;
};

export type DoneTaskRemovedFromListOut = {
    next: 'stay';
    shows: RemovedTaskShows;
};

export const pageStateNames = [
    'TaskListWithOpenTask',
    'TaskListWithDoneTask',
    'OpenTaskRemovedFromList',
    'DoneTaskRemovedFromList',
] as const;
