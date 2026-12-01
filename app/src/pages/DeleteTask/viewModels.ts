import type { Priority, Task } from "../../services/tasks.ts";
import type { pageStateNames } from "./controllers/models.ts";
import type {
    TaskListWithOpenTaskOut,
    TaskListWithDoneTaskOut,
    OpenTaskRemovedFromListOut,
    DoneTaskRemovedFromListOut,
} from "./controllers/models.ts";

export type DeleteTaskStateName = (typeof pageStateNames)[number];

export type DeleteTaskOut =
    | TaskListWithOpenTaskOut
    | TaskListWithDoneTaskOut
    | OpenTaskRemovedFromListOut
    | DoneTaskRemovedFromListOut;

export type TaskRow = {
    id: string;
    text: string;
    dueDate: string;
    priority: Priority;
    done: boolean;
};

export type TaskListWithOpenTaskViewModel = {
    title: string;
    stateLabel: "Task list with open task";
    rows: TaskRow[];
};

export type TaskListWithDoneTaskViewModel = {
    title: string;
    stateLabel: "Task list with done task";
    rows: TaskRow[];
};

export type OpenTaskRemovedFromListViewModel = {
    title: string;
    stateLabel: "Open task removed from list";
    rows: TaskRow[];
};

export type DoneTaskRemovedFromListViewModel = {
    title: string;
    stateLabel: "Done task removed from list";
    rows: TaskRow[];
};

export type DeleteTaskViewModel =
    | TaskListWithOpenTaskViewModel
    | TaskListWithDoneTaskViewModel
    | OpenTaskRemovedFromListViewModel
    | DoneTaskRemovedFromListViewModel;

export const toTaskRow = ({ task }: { task: Task }): TaskRow => ({
    id: task.id,
    text: task.text,
    dueDate: task.dueDate ?? "",
    priority: task.priority,
    done: task.done,
});

export const toTaskRows = ({ tasks }: { tasks: Task[] }): TaskRow[] =>
    tasks.map((task) => toTaskRow({ task }));

export const toTaskListWithOpenTaskViewModel = ({
    out,
}: {
    out: DeleteTaskOut | null;
}): TaskListWithOpenTaskViewModel => ({
    title: "Delete Task",
    stateLabel: "Task list with open task",
    rows: toTaskRows({ tasks: out?.shows?.tasks ?? [] }),
});

export const toTaskListWithDoneTaskViewModel = ({
    out,
}: {
    out: DeleteTaskOut | null;
}): TaskListWithDoneTaskViewModel => ({
    title: "Delete Task",
    stateLabel: "Task list with done task",
    rows: toTaskRows({ tasks: out?.shows?.tasks ?? [] }),
});

export const toOpenTaskRemovedFromListViewModel = ({
    out,
}: {
    out: DeleteTaskOut | null;
}): OpenTaskRemovedFromListViewModel => ({
    title: "Delete Task",
    stateLabel: "Open task removed from list",
    rows: toTaskRows({ tasks: out?.shows?.tasks ?? [] }),
});

export const toDoneTaskRemovedFromListViewModel = ({
    out,
}: {
    out: DeleteTaskOut | null;
}): DoneTaskRemovedFromListViewModel => ({
    title: "Delete Task",
    stateLabel: "Done task removed from list",
    rows: toTaskRows({ tasks: out?.shows?.tasks ?? [] }),
});

export const toViewModel = ({
    state,
    out,
}: {
    state: DeleteTaskStateName;
    out: DeleteTaskOut | null;
}): DeleteTaskViewModel => {
    switch (state) {
        case "TaskListWithOpenTask":
            return toTaskListWithOpenTaskViewModel({ out });
        case "TaskListWithDoneTask":
            return toTaskListWithDoneTaskViewModel({ out });
        case "OpenTaskRemovedFromList":
            return toOpenTaskRemovedFromListViewModel({ out });
        case "DoneTaskRemovedFromList":
            return toDoneTaskRemovedFromListViewModel({ out });
    }
};
