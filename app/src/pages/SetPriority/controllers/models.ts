import type { Priority } from "../../../services/tasks.ts";

export const setPriorityStateNames = [
    "NormalSelectedByDefault",
    "LowPriorityPicked",
    "HighPriorityPicked",
    "PickedPriorityShownOnTask",
    "SavedPriorityRestoredAfterReopen",
] as const;

export type NormalSelectedByDefaultIn = {
    event: "start";
    data: { priority?: Priority };
};

export type NormalSelectedByDefaultOut = {
    next: "priorityLeftAtDefault" | "lowPriorityPicked" | "normalRestoredAfterReopen" | "stay";
    shows: { priority: "normal" };
};

export type LowPriorityPickedIn = {
    event: "lowPriorityPicked";
    data: { priority?: Priority };
};

export type LowPriorityPickedOut = {
    next: "highPriorityPicked" | "priorityRestoredAfterReopen" | "stay";
    shows: { priority: "low" };
};

export type HighPriorityPickedIn = {
    event: "highPriorityPicked";
    data: { priority?: Priority };
};

export type HighPriorityPickedOut = {
    next: "pickedPriorityShown" | "stay";
    shows: { priority: "high" };
};

export type PickedPriorityShownOnTaskIn = {
    event: "priorityLeftAtDefault" | "pickedPriorityShown";
    data: { priority: Priority };
};

export type PickedPriorityShownOnTaskOut = {
    next: "stay";
    shows: { priority: Priority };
};

export type SavedPriorityRestoredAfterReopenIn = {
    event: "normalRestoredAfterReopen" | "priorityRestoredAfterReopen";
    data: { priority: Priority };
};

export type SavedPriorityRestoredAfterReopenOut = {
    next: "stay";
    shows: { priority: Priority };
};
