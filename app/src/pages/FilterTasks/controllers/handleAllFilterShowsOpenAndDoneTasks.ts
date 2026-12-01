import { listTasks } from "../../../services/tasks.ts";
import type { Task } from "../../../services/tasks.ts";
import type { AllFilterShowsOpenAndDoneTasksIn, AllFilterShowsOpenAndDoneTasksOut } from "./models.ts";

export async function handleAllFilterShowsOpenAndDoneTasks(_input: AllFilterShowsOpenAndDoneTasksIn): Promise<AllFilterShowsOpenAndDoneTasksOut> {
  const tasks = await readAllTasks({});
  return {
    next: pickNext({ result: tasks }),
    shows: { filter: "all", tasks },
  };
}

async function readAllTasks({}: Record<string, never>): Promise<Task[]> {
  return listTasks({});
}

function pickNext(_: { result: unknown }): "stay" {
  return "stay";
}
