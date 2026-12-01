import type {
    CurrentDueDateShownOut,
    NewDueDatePickedOut,
    EditSavedWithNewDueDateOut,
    DueDateClearedNoDueDateOut,
    InvalidDateRefusedOldDateKeptOut,
    EditTaskDueDateStateName,
    DueDateView,
} from "./controllers/models.ts";

type EditTaskDueDateOut =
    | CurrentDueDateShownOut
    | NewDueDatePickedOut
    | EditSavedWithNewDueDateOut
    | DueDateClearedNoDueDateOut
    | InvalidDateRefusedOldDateKeptOut;

type DueDateFields = {
    dueDate: string;
    message: string;
    hasDueDate: boolean;
    hasMessage: boolean;
};

export type CurrentDueDateShownViewModel = DueDateFields & { state: "CurrentDueDateShown" };
export type NewDueDatePickedViewModel = DueDateFields & { state: "NewDueDatePicked" };
export type EditSavedWithNewDueDateViewModel = DueDateFields & { state: "EditSavedWithNewDueDate" };
export type DueDateClearedNoDueDateViewModel = DueDateFields & { state: "DueDateClearedNoDueDate" };
export type InvalidDateRefusedOldDateKeptViewModel = DueDateFields & { state: "InvalidDateRefusedOldDateKept" };

export type EditTaskDueDateViewModel =
    | CurrentDueDateShownViewModel
    | NewDueDatePickedViewModel
    | EditSavedWithNewDueDateViewModel
    | DueDateClearedNoDueDateViewModel
    | InvalidDateRefusedOldDateKeptViewModel;

const dueDateFields = ({ shows }: { shows: DueDateView | undefined }): DueDateFields => {
    const dueDate = shows?.dueDate ?? "";
    const message = shows?.message ?? "";
    return {
        dueDate,
        message,
        hasDueDate: dueDate !== "",
        hasMessage: message !== "",
    };
};

const currentDueDateShownViewModel = ({ out }: { out: EditTaskDueDateOut | null }): CurrentDueDateShownViewModel => ({
    state: "CurrentDueDateShown",
    ...dueDateFields({ shows: out?.shows }),
});

const newDueDatePickedViewModel = ({ out }: { out: EditTaskDueDateOut | null }): NewDueDatePickedViewModel => ({
    state: "NewDueDatePicked",
    ...dueDateFields({ shows: out?.shows }),
});

const editSavedWithNewDueDateViewModel = ({ out }: { out: EditTaskDueDateOut | null }): EditSavedWithNewDueDateViewModel => ({
    state: "EditSavedWithNewDueDate",
    ...dueDateFields({ shows: out?.shows }),
});

const dueDateClearedNoDueDateViewModel = ({ out }: { out: EditTaskDueDateOut | null }): DueDateClearedNoDueDateViewModel => ({
    state: "DueDateClearedNoDueDate",
    ...dueDateFields({ shows: out?.shows }),
});

const invalidDateRefusedOldDateKeptViewModel = ({ out }: { out: EditTaskDueDateOut | null }): InvalidDateRefusedOldDateKeptViewModel => ({
    state: "InvalidDateRefusedOldDateKept",
    ...dueDateFields({ shows: out?.shows }),
});

const viewModelByState: Record<
    EditTaskDueDateStateName,
    ({ out }: { out: EditTaskDueDateOut | null }) => EditTaskDueDateViewModel
> = {
    CurrentDueDateShown: currentDueDateShownViewModel,
    NewDueDatePicked: newDueDatePickedViewModel,
    EditSavedWithNewDueDate: editSavedWithNewDueDateViewModel,
    DueDateClearedNoDueDate: dueDateClearedNoDueDateViewModel,
    InvalidDateRefusedOldDateKept: invalidDateRefusedOldDateKeptViewModel,
};

export const toViewModel = ({
    state,
    out,
}: {
    state: EditTaskDueDateStateName;
    out: EditTaskDueDateOut | null;
}): EditTaskDueDateViewModel => viewModelByState[state]({ out });
