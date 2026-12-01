import type { SavedPriorityRestoredAfterReopenIn, SavedPriorityRestoredAfterReopenOut } from "./models.ts";

export async function handleSavedPriorityRestoredAfterReopen(input: SavedPriorityRestoredAfterReopenIn): Promise<SavedPriorityRestoredAfterReopenOut> {
    return {
        next: "stay",
        shows: { priority: input.data.priority },
    };
}
