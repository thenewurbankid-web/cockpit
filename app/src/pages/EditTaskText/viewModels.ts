import type {
    EditFormShowingCurrentTaskTextOut,
    EditedTextEnteredUnsavedOut,
    EmptyTextBlockedWithTextRequiredMessageOut,
    SavedTaskShowingNewTextOut,
    EditCancelledOriginalTextKeptOut,
} from "./controllers/models.ts";

type ShownTextRead = {
    taskId: string;
    text: string;
    message?: string | null;
};

type ShowsOut = {
    shows: ShownTextRead;
};

export type ShownTextViewModel = {
    taskId: string;
    text: string;
    message: string | null;
    showsMessage: boolean;
};

export type EditFormShowingCurrentTaskTextViewModel = ShownTextViewModel & {
    state: "EditFormShowingCurrentTaskText";
};

export type EditedTextEnteredUnsavedViewModel = ShownTextViewModel & {
    state: "EditedTextEnteredUnsaved";
};

export type EmptyTextBlockedWithTextRequiredMessageViewModel = ShownTextViewModel & {
    state: "EmptyTextBlockedWithTextRequiredMessage";
};

export type SavedTaskShowingNewTextViewModel = ShownTextViewModel & {
    state: "SavedTaskShowingNewText";
};

export type EditCancelledOriginalTextKeptViewModel = ShownTextViewModel & {
    state: "EditCancelledOriginalTextKept";
};

export type EditTaskTextViewModel =
    | EditFormShowingCurrentTaskTextViewModel
    | EditedTextEnteredUnsavedViewModel
    | EmptyTextBlockedWithTextRequiredMessageViewModel
    | SavedTaskShowingNewTextViewModel
    | EditCancelledOriginalTextKeptViewModel;

export type EditTaskTextStateInput =
    | { state: "EditFormShowingCurrentTaskText"; out: EditFormShowingCurrentTaskTextOut | null }
    | { state: "EditedTextEnteredUnsaved"; out: EditedTextEnteredUnsavedOut | null }
    | { state: "EmptyTextBlockedWithTextRequiredMessage"; out: EmptyTextBlockedWithTextRequiredMessageOut | null }
    | { state: "SavedTaskShowingNewText"; out: SavedTaskShowingNewTextOut | null }
    | { state: "EditCancelledOriginalTextKept"; out: EditCancelledOriginalTextKeptOut | null };

const toShownText = ({ out }: { out: ShowsOut | null }): ShownTextViewModel => ({
    taskId: out?.shows.taskId ?? "",
    text: out?.shows.text ?? "",
    message: out?.shows.message ?? null,
    showsMessage: Boolean(out?.shows.message),
});

export const toViewModel = ({ state, out }: EditTaskTextStateInput): EditTaskTextViewModel => {
    switch (state) {
        case "EditFormShowingCurrentTaskText":
            return { state, ...toShownText({ out }) };
        case "EditedTextEnteredUnsaved":
            return { state, ...toShownText({ out }) };
        case "EmptyTextBlockedWithTextRequiredMessage":
            return { state, ...toShownText({ out }) };
        case "SavedTaskShowingNewText":
            return { state, ...toShownText({ out }) };
        case "EditCancelledOriginalTextKept":
            return { state, ...toShownText({ out }) };
    }
};
