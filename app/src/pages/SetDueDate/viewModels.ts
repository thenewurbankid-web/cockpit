import type {
  DueDatePickedOut,
  EmptyDueDateFieldOut,
  HighlightRemovedOut,
  NoHighlightShownOut,
  OverdueHighlightShownOut,
  TaskSavedWithDueDateOut,
  TaskSavedWithNoDateOut,
} from "./controllers/models.ts";

export type TaskRowView = {
  id: string;
  text: string;
  dueDateText: string;
  priorityText: string;
  statusText: string;
  highlighted: boolean;
};

export type EmptyDueDateFieldView = {
  fieldIsEmpty: boolean;
  taskRows: TaskRowView[];
};

export type DueDatePickedView = {
  fieldIsPicked: boolean;
  pickedDueDateText: string;
};

export type TaskListView = {
  taskRows: TaskRowView[];
};

export type HighlightView = {
  highlighted: boolean;
  taskRows: TaskRowView[];
};

export type SetDueDateViewModel =
  | EmptyDueDateFieldView
  | DueDatePickedView
  | TaskListView
  | HighlightView;

export type SetDueDateStateAndOut =
  | { state: "emptyDueDateField"; out: EmptyDueDateFieldOut | null }
  | { state: "dueDatePicked"; out: DueDatePickedOut | null }
  | { state: "taskSavedWithDueDate"; out: TaskSavedWithDueDateOut | null }
  | { state: "taskSavedWithNoDate"; out: TaskSavedWithNoDateOut | null }
  | { state: "overdueHighlightShown"; out: OverdueHighlightShownOut | null }
  | { state: "noHighlightShown"; out: NoHighlightShownOut | null }
  | { state: "highlightRemoved"; out: HighlightRemovedOut | null };

const toRow = ({
  id,
  text,
  dueDate,
  priority,
  statusText,
  highlighted,
}: {
  id: string;
  text: string;
  dueDate: string | null;
  priority: string;
  statusText: string;
  highlighted: boolean;
}): TaskRowView => ({
  id,
  text,
  dueDateText: dueDate ?? "No due date",
  priorityText: priority,
  statusText,
  highlighted,
});

const emptyDueDateFieldView = ({ out }: { out: EmptyDueDateFieldOut | null }): EmptyDueDateFieldView => ({
  fieldIsEmpty: out !== null && out.shows.dueDate === null,
  taskRows: [],
});

const dueDatePickedView = ({ out }: { out: DueDatePickedOut | null }): DueDatePickedView => ({
  fieldIsPicked: out !== null,
  pickedDueDateText: out ? out.shows.dueDate : "",
});

const taskSavedWithDueDateView = ({ out }: { out: TaskSavedWithDueDateOut | null }): TaskListView => ({
  taskRows: out
    ? [
        toRow({
          id: out.shows.taskId,
          text: out.shows.text,
          dueDate: out.shows.dueDate,
          priority: out.shows.priority,
          statusText: "open",
          highlighted: false,
        }),
      ]
    : [],
});

const taskSavedWithNoDateView = ({ out }: { out: TaskSavedWithNoDateOut | null }): TaskListView => ({
  taskRows: out
    ? [
        toRow({
          id: out.shows.taskId,
          text: out.shows.text,
          dueDate: null,
          priority: out.shows.priority,
          statusText: "open",
          highlighted: false,
        }),
      ]
    : [],
});

const overdueHighlightShownView = ({ out }: { out: OverdueHighlightShownOut | null }): HighlightView => ({
  highlighted: out ? out.shows.highlighted : false,
  taskRows: out
    ? [
        toRow({
          id: out.shows.taskId,
          text: "",
          dueDate: out.shows.dueDate,
          priority: "",
          statusText: "",
          highlighted: out.shows.highlighted,
        }),
      ]
    : [],
});

const noHighlightShownView = ({ out }: { out: NoHighlightShownOut | null }): HighlightView => ({
  highlighted: out ? out.shows.highlighted : false,
  taskRows: out
    ? [
        toRow({
          id: out.shows.taskId,
          text: "",
          dueDate: out.shows.dueDate,
          priority: "",
          statusText: "",
          highlighted: out.shows.highlighted,
        }),
      ]
    : [],
});

const highlightRemovedView = ({ out }: { out: HighlightRemovedOut | null }): HighlightView => ({
  highlighted: out ? out.shows.highlighted : false,
  taskRows: out
    ? [
        toRow({
          id: out.shows.taskId,
          text: "",
          dueDate: null,
          priority: "",
          statusText: "",
          highlighted: out.shows.highlighted,
        }),
      ]
    : [],
});

export const toViewModel = (input: SetDueDateStateAndOut): SetDueDateViewModel => {
  switch (input.state) {
    case "emptyDueDateField":
      return emptyDueDateFieldView({ out: input.out });
    case "dueDatePicked":
      return dueDatePickedView({ out: input.out });
    case "taskSavedWithDueDate":
      return taskSavedWithDueDateView({ out: input.out });
    case "taskSavedWithNoDate":
      return taskSavedWithNoDateView({ out: input.out });
    case "overdueHighlightShown":
      return overdueHighlightShownView({ out: input.out });
    case "noHighlightShown":
      return noHighlightShownView({ out: input.out });
    case "highlightRemoved":
      return highlightRemovedView({ out: input.out });
  }
};
