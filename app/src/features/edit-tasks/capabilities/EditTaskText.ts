import { assign, createActor, fromPromise, setup, toPromise } from "xstate";
import { TaskChange } from "../../../kinds/TaskChange.ts";
import { type Task, type TaskPatch } from "../../../services/tasks.ts";
import { normalizeTaskText } from "../../../atoms/normalizeTaskText.ts";
import { checkTaskTextBlank } from "../../../molecules/checkTaskTextBlank.ts";

export type EditTaskTextInput = { id: string; newText: string };
export type EditTaskTextResult = unknown;
export type UpdateTaskFn = ({ id, patch }: { id: string; patch: TaskPatch }) => Promise<Task>;
export type EditTaskTextRequest = { input: EditTaskTextInput; updateTask: UpdateTaskFn };
export type EditTaskTextContext = EditTaskTextRequest & { last: unknown };

export const saveTaskText = fromPromise(async ({ input: ctx }: { input: EditTaskTextContext }): Promise<unknown> => {
    const { id, newText } = ctx.input;
    const text = normalizeTaskText({ text: newText });
    if (checkTaskTextBlank({ text })) return { saved: false, message: "text is required" };
    return ctx.updateTask({ id, patch: { text } });
});

export const editTaskTextMachine = setup({
    types: { input: {} as EditTaskTextRequest, context: {} as EditTaskTextContext, output: {} as EditTaskTextResult },
    actors: { saveTaskText },
}).createMachine({
    id: "editTaskText",
    context: ({ input }) => ({ ...input, last: undefined }),
    initial: "saving",
    states: {
        saving: {
            invoke: {
                src: "saveTaskText",
                input: ({ context }) => context,
                onDone: { target: "done", actions: assign({ last: ({ event }) => event.output }) },
            },
        },
        done: { type: "final", output: ({ context }) => context.last as EditTaskTextResult },
    },
});

export class EditTaskText extends TaskChange {
    static kind = "EditTaskText";
    async run(input: EditTaskTextInput): Promise<EditTaskTextResult> {
        const actor = createActor(editTaskTextMachine, { input: { input, updateTask: this.services.updateTask } });
        actor.start();
        return toPromise(actor);
    }
}
