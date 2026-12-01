import { listTasks } from "../../../services/tasks.ts";
import type { DoneFilterShowsOnlyDoneTasksIn, DoneFilterShowsOnlyDoneTasksOut } from "./models.ts";

const listDoneTasks = async () => listTasks({ filter: { done: true } });

export async function handleDoneFilterShowsOnlyDoneTasks(input: DoneFilterShowsOnlyDoneTasksIn): Promise<DoneFilterShowsOnlyDoneTasksOut> {
    const tasks = await listDoneTasks();
    return {
        next: "stay",
        shows: {
            filter: "done",
            tasks,
        },
    };
}
