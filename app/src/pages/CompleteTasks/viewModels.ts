import type { Priority, Task } from "../../services/tasks.ts";
import type {
    AllViewListingTasksOut,
    AllViewWithADoneTaskOut,
    DoneTaskUntickedBackToOpenInAllViewOut,
    DoneTaskUntickedRemovedFromDoneListOut,
    DoneViewListingDoneTasksOut,
    OpenTaskTickedDoneInAllViewOut,
    OpenTaskTickedDoneRemovedFromOpenListOut,
    OpenViewListingOpenTasksOut,
} from "./controllers/models.ts";

type View = "all" | "open" | "done";

export type Row = {
    id: string;
    text: string;
    dueDateText: string;
    priority: Priority;
    statusText: string;
    checked: boolean;
    checkboxLabel: string;
    highlighted: boolean;
};

export type Filters = {
    all: boolean;
    open: boolean;
    done: boolean;
};

export type TasksViewModel = {
    title: string;
    view: View;
    filters: Filters;
    rows: Row[];
};

export type AllViewListingTasksViewModel = TasksViewModel;
export type OpenTaskTickedDoneInAllViewViewModel = TasksViewModel;
export type OpenViewListingOpenTasksViewModel = TasksViewModel;
export type OpenTaskTickedDoneRemovedFromOpenListViewModel = TasksViewModel;
export type AllViewWithADoneTaskViewModel = TasksViewModel;
export type DoneTaskUntickedBackToOpenInAllViewViewModel = TasksViewModel;
export type DoneViewListingDoneTasksViewModel = TasksViewModel;
export type DoneTaskUntickedRemovedFromDoneListViewModel = TasksViewModel;

export type CompleteTasksViewModel =
    | AllViewListingTasksViewModel
    | OpenTaskTickedDoneInAllViewViewModel
    | OpenViewListingOpenTasksViewModel
    | OpenTaskTickedDoneRemovedFromOpenListViewModel
    | AllViewWithADoneTaskViewModel
    | DoneTaskUntickedBackToOpenInAllViewViewModel
    | DoneViewListingDoneTasksViewModel
    | DoneTaskUntickedRemovedFromDoneListViewModel;

export type ViewModelInput =
    | { state: "AllViewListingTasks"; out: AllViewListingTasksOut | null }
    | { state: "OpenTaskTickedDoneInAllView"; out: OpenTaskTickedDoneInAllViewOut | null }
    | { state: "OpenViewListingOpenTasks"; out: OpenViewListingOpenTasksOut | null }
    | { state: "OpenTaskTickedDoneRemovedFromOpenList"; out: OpenTaskTickedDoneRemovedFromOpenListOut | null }
    | { state: "AllViewWithADoneTask"; out: AllViewWithADoneTaskOut | null }
    | { state: "DoneTaskUntickedBackToOpenInAllView"; out: DoneTaskUntickedBackToOpenInAllViewOut | null }
    | { state: "DoneViewListingDoneTasks"; out: DoneViewListingDoneTasksOut | null }
    | { state: "DoneTaskUntickedRemovedFromDoneList"; out: DoneTaskUntickedRemovedFromDoneListOut | null };

const toDateText = ({ date }: { date: Date }): string =>
    `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, "0")}-${String(date.getDate()).padStart(2, "0")}`;

const isOverdueOpen = ({ task, today }: { task: Task; today: string }): boolean =>
    !task.done && task.dueDate !== null && task.dueDate < today;

const toRow = ({ task, highlightedTaskId, today }: { task: Task; highlightedTaskId: string | null; today: string }): Row => ({
    id: task.id,
    text: task.text,
    dueDateText: task.dueDate ?? "No due date",
    priority: task.priority,
    statusText: task.done ? "Done" : "Open",
    checked: task.done,
    checkboxLabel: task.done ? `Mark ${task.text} as open` : `Mark ${task.text} as done`,
    highlighted: task.id === highlightedTaskId || isOverdueOpen({ task, today }),
});

const buildViewModel = ({
    view,
    tasks,
    highlightedTaskId,
}: {
    view: View;
    tasks: Task[] | undefined;
    highlightedTaskId: string | null;
}): TasksViewModel => {
    const today = toDateText({ date: new Date() });
    return {
        title: "Task Tracker",
        view,
        filters: { all: view === "all", open: view === "open", done: view === "done" },
        rows: (tasks ?? []).map((task) => toRow({ task, highlightedTaskId, today })),
    };
};

const allViewListingTasksViewModel = ({ out }: { out: AllViewListingTasksOut | null }): AllViewListingTasksViewModel =>
    buildViewModel({ view: "all", tasks: out?.shows?.tasks, highlightedTaskId: null });

const openTaskTickedDoneInAllViewViewModel = ({
    out,
}: {
    out: OpenTaskTickedDoneInAllViewOut | null;
}): OpenTaskTickedDoneInAllViewViewModel =>
    buildViewModel({ view: "all", tasks: out?.shows?.tasks, highlightedTaskId: out?.shows?.changedTaskId ?? null });

const openViewListingOpenTasksViewModel = ({
    out,
}: {
    out: OpenViewListingOpenTasksOut | null;
}): OpenViewListingOpenTasksViewModel =>
    buildViewModel({ view: "open", tasks: out?.shows?.tasks, highlightedTaskId: null });

const openTaskTickedDoneRemovedFromOpenListViewModel = ({
    out,
}: {
    out: OpenTaskTickedDoneRemovedFromOpenListOut | null;
}): OpenTaskTickedDoneRemovedFromOpenListViewModel =>
    buildViewModel({ view: "open", tasks: out?.shows?.tasks, highlightedTaskId: null });

const allViewWithADoneTaskViewModel = ({ out }: { out: AllViewWithADoneTaskOut | null }): AllViewWithADoneTaskViewModel =>
    buildViewModel({ view: "all", tasks: out?.shows?.tasks, highlightedTaskId: null });

const doneTaskUntickedBackToOpenInAllViewViewModel = ({
    out,
}: {
    out: DoneTaskUntickedBackToOpenInAllViewOut | null;
}): DoneTaskUntickedBackToOpenInAllViewViewModel =>
    buildViewModel({ view: "all", tasks: out?.shows?.tasks, highlightedTaskId: out?.shows?.changedTaskId ?? null });

const doneViewListingDoneTasksViewModel = ({
    out,
}: {
    out: DoneViewListingDoneTasksOut | null;
}): DoneViewListingDoneTasksViewModel =>
    buildViewModel({ view: "done", tasks: out?.shows?.tasks, highlightedTaskId: null });

const doneTaskUntickedRemovedFromDoneListViewModel = ({
    out,
}: {
    out: DoneTaskUntickedRemovedFromDoneListOut | null;
}): DoneTaskUntickedRemovedFromDoneListViewModel =>
    buildViewModel({ view: "done", tasks: out?.shows?.tasks, highlightedTaskId: null });

export const toViewModel = (input: ViewModelInput): CompleteTasksViewModel => {
    switch (input.state) {
        case "AllViewListingTasks":
            return allViewListingTasksViewModel({ out: input.out });
        case "OpenTaskTickedDoneInAllView":
            return openTaskTickedDoneInAllViewViewModel({ out: input.out });
        case "OpenViewListingOpenTasks":
            return openViewListingOpenTasksViewModel({ out: input.out });
        case "OpenTaskTickedDoneRemovedFromOpenList":
            return openTaskTickedDoneRemovedFromOpenListViewModel({ out: input.out });
        case "AllViewWithADoneTask":
            return allViewWithADoneTaskViewModel({ out: input.out });
        case "DoneTaskUntickedBackToOpenInAllView":
            return doneTaskUntickedBackToOpenInAllViewViewModel({ out: input.out });
        case "DoneViewListingDoneTasks":
            return doneViewListingDoneTasksViewModel({ out: input.out });
        case "DoneTaskUntickedRemovedFromDoneList":
            return doneTaskUntickedRemovedFromDoneListViewModel({ out: input.out });
    }
};
