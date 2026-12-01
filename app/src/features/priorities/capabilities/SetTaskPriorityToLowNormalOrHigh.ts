import { createActor, setup, toPromise } from "xstate";
import { pickPriorityOrNormal } from "../../../atoms/pickPriorityOrNormal.ts";

export type SetTaskPriorityToLowNormalOrHighInput = { priority?: unknown };
export type SetTaskPriorityToLowNormalOrHighResult = { priority: string; display?: string };
export type SetTaskPriorityToLowNormalOrHighContext = {
    input: { priority: string };
    priority: string;
};

const priorityChoices: string[] = ["low", "normal", "high"];

export const isChosenPriority = ({ priority }: { priority: unknown }): boolean =>
    typeof priority === "string" && priorityChoices.includes(priority);

export const pickPriorityFromInput = ({ input }: { input: SetTaskPriorityToLowNormalOrHighInput }): string =>
    isChosenPriority({ priority: input.priority })
        ? (input.priority as string)
        : pickPriorityOrNormal({ priority: input.priority });

export const priorityResultFor = ({ priority }: { priority: string }): SetTaskPriorityToLowNormalOrHighResult => ({
    priority,
    display: `Task shows priority ${priority}`,
});

export const setTaskPriorityToLowNormalOrHighMachine = setup({
    types: {
        context: {} as SetTaskPriorityToLowNormalOrHighContext,
        input: {} as { priority: string },
        output: {} as SetTaskPriorityToLowNormalOrHighResult,
    },
}).createMachine({
    id: "setTaskPriorityToLowNormalOrHigh",
    context: ({ input }) => ({ input, priority: input.priority }),
    initial: "showing",
    states: {
        showing: {
            type: "final",
            output: ({ context }) => priorityResultFor({ priority: context.priority }),
        },
    },
});

export const readPriorityResult = async ({ priority }: { priority: string }): Promise<SetTaskPriorityToLowNormalOrHighResult> => {
    const actor = createActor(setTaskPriorityToLowNormalOrHighMachine, { input: { priority } });
    const done = toPromise(actor);
    actor.start();
    return done;
};

export class SetTaskPriorityToLowNormalOrHigh {
    static kind = "SetTaskPriorityToLowNormalOrHigh";
    run(input: SetTaskPriorityToLowNormalOrHighInput = {}): Promise<SetTaskPriorityToLowNormalOrHighResult> {
        const safeInput: SetTaskPriorityToLowNormalOrHighInput = input ?? {};
        return readPriorityResult({ priority: pickPriorityFromInput({ input: safeInput }) });
    }
}
