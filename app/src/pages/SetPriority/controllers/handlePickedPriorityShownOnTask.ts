import type { PickedPriorityShownOnTaskIn, PickedPriorityShownOnTaskOut } from "./models.ts";

export async function handlePickedPriorityShownOnTask(input: PickedPriorityShownOnTaskIn): Promise<PickedPriorityShownOnTaskOut> {
    const { priority } = input.data;
    return {
        next: "stay",
        shows: {
            priority,
        },
    };
}
