import type { NoPageNamedInThisPageSlotIn, NoPageNamedInThisPageSlotOut } from "./models.ts";

function pickNext({ event }: { event: NoPageNamedInThisPageSlotIn["event"] }): "stay" {
    return event === "start" ? "stay" : "stay";
}

export async function handleNoPageNamedInThisPageSlot(input: NoPageNamedInThisPageSlotIn): Promise<NoPageNamedInThisPageSlotOut> {
    const next = pickNext({ event: input.event });
    return {
        next,
        shows: { message: "No page named in This page slot" },
    };
}
