import { EditTaskText, type EditTaskTextInput } from "./EditTaskText.ts";
import { type NewTask, type Task, type TaskFilter, type TaskPatch } from "../../../services/tasks.ts";

const savedTask: Task = { id: "1", text: "Buy milk", dueDate: null, priority: "normal", done: false };

const services = {
  addTask: async ({ task }: { task: NewTask }): Promise<Task> => ({ ...task, id: "2", done: false }),
  getTask: async ({ id }: { id: string }): Promise<Task> => ({ ...savedTask, id }),
  listTasks: async (_args: { filter?: TaskFilter }): Promise<Task[]> => [savedTask],
  updateTask: async ({ id, patch }: { id: string; patch: TaskPatch }): Promise<Task> => ({ ...savedTask, ...patch, id }),
  deleteTask: async (_args: { id: string }): Promise<void> => {},
};

const capability = new EditTaskText(services);
const input: EditTaskTextInput = { id: "1", newText: "Buy oat milk" };
const result = capability.run(input);
if (result === undefined) throw new Error("EditTaskText.run must return a promise");
