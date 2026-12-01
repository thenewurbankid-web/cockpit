import type { SetTaskPriorityToLowNormalOrHighInput } from "./SetTaskPriorityToLowNormalOrHigh.ts";
import { SetTaskPriorityToLowNormalOrHigh } from "./SetTaskPriorityToLowNormalOrHigh.ts";

const capability = new SetTaskPriorityToLowNormalOrHigh();

const priorityFor = async ({ priority }: { priority?: unknown }): Promise<string> => {
    const input: SetTaskPriorityToLowNormalOrHighInput = { priority };
    const result = await capability.run(input);
    return result.priority;
};

const expectPriority = async ({ priority, expected }: { priority?: unknown; expected: string }): Promise<void> => {
    const actual = await priorityFor({ priority });
    if (actual !== expected) {
        throw new Error(`expected ${expected} but got ${actual}`);
    }
};

await expectPriority({ priority: "low", expected: "low" });
await expectPriority({ priority: "normal", expected: "normal" });
await expectPriority({ priority: "high", expected: "high" });
await expectPriority({ priority: undefined, expected: "normal" });
await expectPriority({ priority: "urgent", expected: "normal" });
