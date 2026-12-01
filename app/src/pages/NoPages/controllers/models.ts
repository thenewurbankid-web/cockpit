export type NoPageNamedInThisPageSlotIn = {
    event: "start";
    data: {};
};

export type NoPageNamedInThisPageSlotOut = {
    next: "stay";
    shows: {
        message: "No page named in This page slot";
    };
};

export const pageStateNames = [
    "NoPageNamedInThisPageSlot",
] as const;

export type PageStateName = (typeof pageStateNames)[number];
