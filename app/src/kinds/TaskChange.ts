import type { Task, TaskPatch } from "../services/tasks.ts";
import type { TaskServices } from "./TaskPersistence.ts";

type RunArgs = { id: string; patch?: TaskPatch; remove?: boolean };

export class TaskChange {
  static kind = "TaskChange";
  services: TaskServices;
  constructor(services: TaskServices) {
    this.services = services;
  }
  async run(_args: RunArgs): Promise<unknown> {
    throw new Error("run is not implemented");
  }
}
