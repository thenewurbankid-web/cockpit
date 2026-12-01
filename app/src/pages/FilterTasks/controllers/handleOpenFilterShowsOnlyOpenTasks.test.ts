import { handleOpenFilterShowsOnlyOpenTasks } from "./handleOpenFilterShowsOnlyOpenTasks.ts";
import type { OpenFilterShowsOnlyOpenTasksIn } from "./models.ts";

export async function checkOpenFilterShowsOnlyOpenTasks(): Promise<void> {
    const input: OpenFilterShowsOnlyOpenTasksIn = { event: "openFilterChosen", data: { tasks: [] } };
    const out = await handleOpenFilterShowsOnlyOpenTasks(input);
    if (out.shows.filter !== "open") {
        throw new Error("open filter should report filter open");
    }
    if (out.shows.tasks.some((task) => task.done)) {
        throw new Error("open filter listed a done task");
    }
}

await checkOpenFilterShowsOnlyOpenTasks();
