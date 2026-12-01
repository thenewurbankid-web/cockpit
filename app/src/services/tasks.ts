export type Priority = "low" | "normal" | "high";

export type Task = {
  id: string;
  text: string;
  dueDate: string | null;
  priority: Priority;
  done: boolean;
};

export type NewTask = {
  text: string;
  dueDate: string | null;
  priority: Priority;
};

export type TaskPatch = Partial<NewTask> & { done?: boolean };

export type TaskFilter = Partial<Pick<Task, "done" | "priority">>;

const baseUrl = (): string =>
  (globalThis as { LINE_API?: string }).LINE_API ?? process.env.LINE_API ?? "http://localhost:3999";

const toQuery = ({ filter }: { filter: TaskFilter }): string => {
  const params = new URLSearchParams(
    Object.entries(filter).map(([field, value]) => [field, String(value)]),
  );
  const text = params.toString();
  return text === "" ? "" : `?${text}`;
};

const request = async ({
  path,
  method,
  body,
}: {
  path: string;
  method: string;
  body?: unknown;
}): Promise<unknown> => {
  const response = await fetch(`${baseUrl()}${path}`, {
    method,
    headers: { "Content-Type": "application/json" },
    body: body === undefined ? undefined : JSON.stringify(body),
  });
  if (!response.ok) {
    throw new Error(`${method} ${path} failed with status ${response.status}`);
  }
  return response.json();
};

export const listTasks = async ({ filter = {} }: { filter?: TaskFilter }): Promise<Task[]> =>
  (await request({ path: `/tasks${toQuery({ filter })}`, method: "GET" })) as Task[];

export const getTask = async ({ id }: { id: string }): Promise<Task> =>
  (await request({ path: `/tasks/${encodeURIComponent(id)}`, method: "GET" })) as Task;

export const addTask = async ({ task }: { task: NewTask }): Promise<Task> =>
  (await request({
    path: "/tasks",
    method: "POST",
    body: { ...task, done: false },
  })) as Task;

export const updateTask = async ({
  id,
  patch,
}: {
  id: string;
  patch: TaskPatch;
}): Promise<Task> =>
  (await request({
    path: `/tasks/${encodeURIComponent(id)}`,
    method: "PATCH",
    body: patch,
  })) as Task;

export const deleteTask = async ({ id }: { id: string }): Promise<void> => {
  await request({ path: `/tasks/${encodeURIComponent(id)}`, method: "DELETE" });
};
