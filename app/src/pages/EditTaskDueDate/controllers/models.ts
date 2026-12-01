export const editTaskDueDateStates = [
  "CurrentDueDateShown",
  "NewDueDatePicked",
  "EditSavedWithNewDueDate",
  "DueDateClearedNoDueDate",
  "InvalidDateRefusedOldDateKept",
] as const;

export type EditTaskDueDateStateName = (typeof editTaskDueDateStates)[number];

export type DueDateView = {
  dueDate: string | null;
  message: string | null;
};

export type CurrentDueDateShownIn = {
  event: "start";
  data: {};
};

export type CurrentDueDateShownOut = {
  next: "dueDatePicked" | "dueDateCleared" | "invalidDueDateEntered" | "stay";
  shows: DueDateView;
};

export type NewDueDatePickedIn = {
  event: "dueDatePicked";
  data: {
    dueDate: string | null;
    message?: string | null;
  };
};

export type NewDueDatePickedOut = {
  next: "dueDateSaved" | "stay";
  shows: DueDateView;
};

export type EditSavedWithNewDueDateIn = {
  event: "dueDateSaved";
  data: {
    dueDate: string | null;
    message?: string | null;
  };
};

export type EditSavedWithNewDueDateOut = {
  next: "stay";
  shows: DueDateView;
};

export type DueDateClearedNoDueDateIn = {
  event: "dueDateCleared";
  data: {};
};

export type DueDateClearedNoDueDateOut = {
  next: "stay";
  shows: DueDateView;
};

export type InvalidDateRefusedOldDateKeptIn = {
  event: "invalidDueDateEntered";
  data: {
    dueDate: string | null;
    message?: string | null;
  };
};

export type InvalidDateRefusedOldDateKeptOut = {
  next: "stay";
  shows: DueDateView;
};
