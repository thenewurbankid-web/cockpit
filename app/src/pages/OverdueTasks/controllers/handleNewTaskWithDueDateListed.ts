import type { NewTaskWithDueDateListedIn, NewTaskWithDueDateListedOut, NewTaskShows } from './models.ts';

export async function handleNewTaskWithDueDateListed(input: NewTaskWithDueDateListedIn): Promise<NewTaskWithDueDateListedOut> {
    const data = input.data as NewTaskShows;
    return {
        next: 'stay',
        shows: {
            tasks: data.tasks,
            overdueCount: data.overdueCount,
            newTask: data.newTask,
        },
    };
}
