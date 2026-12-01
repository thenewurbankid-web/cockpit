import type { NormalSelectedByDefaultIn, NormalSelectedByDefaultOut } from "./models.ts";

const pickNext = ({ event }: { event: string }): NormalSelectedByDefaultOut["next"] =>
    event === "newTaskDefaulted" ? "priorityLeftAtDefault" : "normalRestoredAfterReopen";

export async function handleNormalSelectedByDefault(input: NormalSelectedByDefaultIn): Promise<NormalSelectedByDefaultOut> {
    return {
        next: pickNext({ event: input.event }),
        shows: { priority: "normal" },
    };
}
