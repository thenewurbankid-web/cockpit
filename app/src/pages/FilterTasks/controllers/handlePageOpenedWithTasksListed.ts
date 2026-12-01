import type { Task } from "../../../services/tasks.ts";
import type { PageOpenedWithTasksListedIn, PageOpenedWithTasksListedOut } from "./models.ts";

const tasksFor = ({ input }: { input: PageOpenedWithTasksListedIn }): Task[] => (input.data as { tasks: Task[] }).tasks;

export async function handlePageOpenedWithTasksListed(input: PageOpenedWithTasksListedIn): Promise<PageOpenedWithTasksListedOut> {
    return {
        next: "stay",
        shows: { tasks: tasksFor({ input }) },
    };
}
