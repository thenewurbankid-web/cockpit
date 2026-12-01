import type { Task } from "../services/tasks.ts";
import { listTasks as listTasksService } from "../services/tasks.ts";
import { isDateBefore } from "../atoms/isDateBefore.ts";
import { isTaskDone } from "../atoms/isTaskDone.ts";
import { isTaskInView } from "../atoms/isTaskInView.ts";

export type TaskListingView = "open" | "done" | "all";
export type TaskListingInput = { view: TaskListingView; today: string };
export type TaskListingRow = { task: Task; overdue: boolean };

const isOverdue = ({ task, today }: { task: Task; today: string }): boolean =>
  task.dueDate !== null && !isTaskDone({ task }) && isDateBefore({ date: task.dueDate, other: today });

export abstract class TaskListing {
  static kind = "TaskListing";
  listTasks: typeof listTasksService;

  constructor({ listTasks }: { listTasks: typeof listTasksService }) {
    this.listTasks = listTasks;
  }

  abstract run(input: TaskListingInput): Promise<TaskListingRow[]>;

  async select({ view, today }: TaskListingInput): Promise<TaskListingRow[]> {
    const tasks = await this.listTasks({});
    return tasks
      .filter((task) => isTaskInView({ task, view }))
      .map((task) => ({ task, overdue: isOverdue({ task, today }) }));
  }
}
