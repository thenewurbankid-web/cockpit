import type { CurrentDueDateShownIn, CurrentDueDateShownOut } from "./models.ts";
import { handleCurrentDueDateShown } from "./handleCurrentDueDateShown.ts";

async function runCurrentDueDateShownTest(): Promise<void> {
    const input: CurrentDueDateShownIn = { event: "start", data: {} };
    const out: CurrentDueDateShownOut = await handleCurrentDueDateShown(input);
    if (out.next !== "stay") {
        throw new Error(`expected next to be "stay", got "${out.next}"`);
    }
    if (out.shows.message !== null) {
        throw new Error(`expected shows.message to be null, got "${out.shows.message}"`);
    }
}

await runCurrentDueDateShownTest();
