import type { NewTaskShows, NewTaskWithoutDueDateListedIn, NewTaskWithoutDueDateListedOut } from './models.ts';

export async function handleNewTaskWithoutDueDateListed(input: NewTaskWithoutDueDateListedIn): Promise<NewTaskWithoutDueDateListedOut> {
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
