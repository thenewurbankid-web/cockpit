import type { OpenFilterShowsOnlyOpenTasksIn, OpenFilterShowsOnlyOpenTasksOut } from "./models.ts";
import { listTasks } from "../../../services/tasks.ts";

export async function handleOpenFilterShowsOnlyOpenTasks(input: OpenFilterShowsOnlyOpenTasksIn): Promise<OpenFilterShowsOnlyOpenTasksOut> {
    const tasks = await listTasks({ filter: { done: false } });
    return {
        next: "stay",
        shows: {
            filter: "open",
            tasks,
        },
    };
}
