export type EditFormShowingCurrentTaskTextIn = {
    event: 'start';
    data: {};
};

export type EditFormShowingCurrentTaskTextOut = {
    next: 'editTextTyped' | 'emptyTextSubmitted' | 'editTextSavedDirectly' | 'stay';
    shows: {
        taskId: string;
        text: string;
    };
};

export type EditedTextEnteredUnsavedIn = {
    event: 'editTextTyped';
    data: {
        taskId: string;
        text: string;
        typedText?: string;
    };
};

export type EditedTextEnteredUnsavedOut = {
    next: 'editTextSaved' | 'editTextCancelled' | 'stay';
    shows: {
        taskId: string;
        text: string;
        typedText: string;
    };
};

export type EmptyTextBlockedWithTextRequiredMessageIn = {
    event: 'emptyTextSubmitted';
    data: {
        taskId: string;
        text: string;
        typedText?: string;
    };
};

export type EmptyTextBlockedWithTextRequiredMessageOut = {
    next: 'stay';
    shows: {
        taskId: string;
        text: string;
        message: string;
    };
};

export type SavedTaskShowingNewTextIn =
    | {
        event: 'editTextSavedDirectly';
        data: {
            taskId: string;
            text: string;
            typedText?: string;
        };
    }
    | {
        event: 'editTextSaved';
        data: {
            taskId: string;
            text: string;
            typedText: string;
        };
    };

export type SavedTaskShowingNewTextOut = {
    next: 'stay';
    shows: {
        taskId: string;
        text: string;
    };
};

export type EditCancelledOriginalTextKeptIn = {
    event: 'editTextCancelled';
    data: {
        taskId: string;
        text: string;
        typedText: string;
    };
};

export type EditCancelledOriginalTextKeptOut = {
    next: 'stay';
    shows: {
        taskId: string;
        text: string;
    };
};

export const editTaskTextStates = [
    'EditFormShowingCurrentTaskText',
    'EditedTextEnteredUnsaved',
    'EmptyTextBlockedWithTextRequiredMessage',
    'SavedTaskShowingNewText',
    'EditCancelledOriginalTextKept',
] as const;
