import type { Priority, Task } from "../../services/tasks.ts";
import type {
  AllFilterShowsOpenAndDoneTasksOut,
  DoneFilterShowsOnlyDoneTasksOut,
  OpenFilterShowsOnlyOpenTasksOut,
  PageOpenedWithTasksListedOut,
} from "./controllers/models.ts";

export type FilterName = "open" | "done" | "all";

export type FilterPressedView = {
  open: boolean;
  done: boolean;
  all: boolean;
};

export type TaskRowView = {
  id: string;
  text: string;
  done: boolean;
  dueDate: string;
  dueText: string;
  priority: Priority;
};

export type OpenTaskRowView = TaskRowView & {
  overdue: boolean;
};

export type AllTaskRowView = TaskRowView & {
  statusText: string;
};

export type PageOpenedWithTasksListedViewModel = {
  title: string;
  filterPressed: FilterPressedView;
  rows: TaskRowView[];
};

export type OpenFilterShowsOnlyOpenTasksViewModel = {
  title: string;
  stateLabel: string;
  filterPressed: FilterPressedView;
  rows: OpenTaskRowView[];
};

export type DoneFilterShowsOnlyDoneTasksViewModel = {
  title: string;
  filterPressed: FilterPressedView;
  rows: TaskRowView[];
};

export type AllFilterShowsOpenAndDoneTasksViewModel = {
  title: string;
  stateLabel: string;
  filterPressed: FilterPressedView;
  rows: AllTaskRowView[];
};

export type FilterTasksViewModel =
  | PageOpenedWithTasksListedViewModel
  | OpenFilterShowsOnlyOpenTasksViewModel
  | DoneFilterShowsOnlyDoneTasksViewModel
  | AllFilterShowsOpenAndDoneTasksViewModel;

export type FilterTasksViewModelInput =
  | { state: "PageOpenedWithTasksListed"; out: PageOpenedWithTasksListedOut | null }
  | { state: "OpenFilterShowsOnlyOpenTasks"; out: OpenFilterShowsOnlyOpenTasksOut | null }
  | { state: "DoneFilterShowsOnlyDoneTasks"; out: DoneFilterShowsOnlyDoneTasksOut | null }
  | { state: "AllFilterShowsOpenAndDoneTasks"; out: AllFilterShowsOpenAndDoneTasksOut | null };

const pageTitle = "Filter Tasks";
const openStateLabel = "Open filter shows only open tasks";
const allStateLabel = "All filter shows open and done tasks";
const noFilterPressed: FilterPressedView = { open: false, done: false, all: false };

export const filterPressedOf = ({ filter }: { filter: FilterName }): FilterPressedView => ({
  open: filter === "open",
  done: filter === "done",
  all: filter === "all",
});

export const filterPressedFor = ({
  out,
  filter,
}: {
  out: unknown;
  filter: FilterName;
}): FilterPressedView => (out === null ? noFilterPressed : filterPressedOf({ filter }));

export const labelFor = ({ out, label }: { out: unknown; label: string }): string =>
  out === null ? "" : label;

export const dueTextOf = ({ dueDate }: { dueDate: string | null }): string =>
  dueDate === null ? "No due date" : `Due ${dueDate}`;

export const isOverdue = ({ task }: { task: Task }): boolean =>
  !task.done && task.dueDate !== null && task.dueDate < new Date().toISOString().slice(0, 10);

export const toRow = ({ task }: { task: Task }): TaskRowView => ({
  id: task.id,
  text: task.text,
  done: task.done,
  dueDate: task.dueDate ?? "",
  dueText: dueTextOf({ dueDate: task.dueDate }),
  priority: task.priority,
});

export const toOpenRow = ({ task }: { task: Task }): OpenTaskRowView => ({
  ...toRow({ task }),
  overdue: isOverdue({ task }),
});

export const toAllRow = ({ task }: { task: Task }): AllTaskRowView => ({
  ...toRow({ task }),
  statusText: task.done ? "Done" : "Open",
});

export const toPageOpenedViewModel = ({
  out,
}: {
  out: PageOpenedWithTasksListedOut | null;
}): PageOpenedWithTasksListedViewModel => ({
  title: pageTitle,
  filterPressed: filterPressedFor({ out, filter: "all" }),
  rows: (out?.shows.tasks ?? []).map((task) => toRow({ task })),
});

export const toOpenViewModel = ({
  out,
}: {
  out: OpenFilterShowsOnlyOpenTasksOut | null;
}): OpenFilterShowsOnlyOpenTasksViewModel => ({
  title: pageTitle,
  stateLabel: labelFor({ out, label: openStateLabel }),
  filterPressed: filterPressedFor({ out, filter: "open" }),
  rows: (out?.shows.tasks ?? []).map((task) => toOpenRow({ task })),
});

export const toDoneViewModel = ({
  out,
}: {
  out: DoneFilterShowsOnlyDoneTasksOut | null;
}): DoneFilterShowsOnlyDoneTasksViewModel => ({
  title: pageTitle,
  filterPressed: filterPressedFor({ out, filter: "done" }),
  rows: (out?.shows.tasks ?? []).map((task) => toRow({ task })),
});

export const toAllViewModel = ({
  out,
}: {
  out: AllFilterShowsOpenAndDoneTasksOut | null;
}): AllFilterShowsOpenAndDoneTasksViewModel => ({
  title: pageTitle,
  stateLabel: labelFor({ out, label: allStateLabel }),
  filterPressed: filterPressedFor({ out, filter: "all" }),
  rows: (out?.shows.tasks ?? []).map((task) => toAllRow({ task })),
});

export const toViewModel = (input: FilterTasksViewModelInput): FilterTasksViewModel => {
  switch (input.state) {
    case "PageOpenedWithTasksListed":
      return toPageOpenedViewModel({ out: input.out });
    case "OpenFilterShowsOnlyOpenTasks":
      return toOpenViewModel({ out: input.out });
    case "DoneFilterShowsOnlyDoneTasks":
      return toDoneViewModel({ out: input.out });
    case "AllFilterShowsOpenAndDoneTasks":
      return toAllViewModel({ out: input.out });
  }
};
