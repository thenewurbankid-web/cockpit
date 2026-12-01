import type { NoPageNamedInThisPageSlotOut, PageStateName } from "./controllers/models.ts";

export type NoPageNamedInThisPageSlotViewModel = {
    message: string;
};

export type NoPagesViewModels = {
    NoPageNamedInThisPageSlot: NoPageNamedInThisPageSlotViewModel;
};

export type NoPagesViewModel = NoPagesViewModels[PageStateName];

export const toViewModel = ({
    out,
}: {
    state: PageStateName;
    out: NoPageNamedInThisPageSlotOut | null;
}): NoPageNamedInThisPageSlotViewModel => ({
    message: out?.shows?.message ?? "",
});
