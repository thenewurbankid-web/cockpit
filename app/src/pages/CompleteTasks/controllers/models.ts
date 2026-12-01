import type { Task } from '../../../services/tasks.ts'

type TaskListShows = {
    view: 'all' | 'open' | 'done'
    tasks: Task[]
    changedTaskId: string | null
}

export type AllViewListingTasksIn = {
    event: 'start'
    data: {}
}

export type AllViewListingTasksOut = {
    next: 'taskTickedDone' | 'openViewChosen' | 'doneTaskShownInAll' | 'doneViewChosen' | 'stay'
    shows: TaskListShows
}

export type OpenTaskTickedDoneInAllViewIn = {
    event: 'taskTickedDone'
    data: TaskListShows
}

export type OpenTaskTickedDoneInAllViewOut = {
    next: 'stay'
    shows: TaskListShows
}

export type OpenViewListingOpenTasksIn = {
    event: 'openViewChosen'
    data: TaskListShows
}

export type OpenViewListingOpenTasksOut = {
    next: 'openTaskTickedDone' | 'stay'
    shows: TaskListShows
}

export type OpenTaskTickedDoneRemovedFromOpenListIn = {
    event: 'openTaskTickedDone'
    data: TaskListShows
}

export type OpenTaskTickedDoneRemovedFromOpenListOut = {
    next: 'stay'
    shows: TaskListShows
}

export type AllViewWithADoneTaskIn = {
    event: 'doneTaskShownInAll'
    data: TaskListShows
}

export type AllViewWithADoneTaskOut = {
    next: 'doneTaskUntickedInAll' | 'stay'
    shows: TaskListShows
}

export type DoneTaskUntickedBackToOpenInAllViewIn = {
    event: 'doneTaskUntickedInAll'
    data: TaskListShows
}

export type DoneTaskUntickedBackToOpenInAllViewOut = {
    next: 'stay'
    shows: TaskListShows
}

export type DoneViewListingDoneTasksIn = {
    event: 'doneViewChosen'
    data: TaskListShows
}

export type DoneViewListingDoneTasksOut = {
    next: 'doneTaskUntickedInDone' | 'stay'
    shows: TaskListShows
}

export type DoneTaskUntickedRemovedFromDoneListIn = {
    event: 'doneTaskUntickedInDone'
    data: TaskListShows
}

export type DoneTaskUntickedRemovedFromDoneListOut = {
    next: 'stay'
    shows: TaskListShows
}

export const completeTasksStateNames = [
    'AllViewListingTasks',
    'OpenTaskTickedDoneInAllView',
    'OpenViewListingOpenTasks',
    'OpenTaskTickedDoneRemovedFromOpenList',
    'AllViewWithADoneTask',
    'DoneTaskUntickedBackToOpenInAllView',
    'DoneViewListingDoneTasks',
    'DoneTaskUntickedRemovedFromDoneList',
] as const
