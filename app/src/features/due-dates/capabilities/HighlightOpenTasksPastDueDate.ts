import { assign, createActor, fromPromise, setup, toPromise } from "xstate";
import { TaskListing } from "../../../kinds/TaskListing.ts";
import type { TaskListingInput, TaskListingRow } from "../../../kinds/TaskListing.ts";
import { isTaskDone } from "../../../atoms/isTaskDone.ts";
import { isTaskInView } from "../../../atoms/isTaskInView.ts";
import { isDateBefore } from "../../../atoms/isDateBefore.ts";
import type { Task } from "../../../services/tasks.ts";

export type HighlightOpenTasksPastDueDateInput = TaskListingInput;
export type HighlightOpenTasksPastDueDateResult = TaskListingRow[];
export type HighlightOpenTasksPastDueDateDeps = { listTasks: TaskListing["listTasks"] };
export type HighlightOpenTasksPastDueDateContext = { input: HighlightOpenTasksPastDueDateInput; deps: HighlightOpenTasksPastDueDateDeps; results: Record<string, unknown>; last: unknown; dueDateThreshold: string };

const isOverdue = ({ task, today }: { task: Task; today: string }): boolean =>
    !isTaskDone({ task }) && task.dueDate !== null && isDateBefore({ date: task.dueDate, other: today });

const toRow = ({ task, today }: { task: Task; today: string }): TaskListingRow =>
    ({ task, overdue: isOverdue({ task, today }) });

const listRows = async ({ ctx }: { ctx: HighlightOpenTasksPastDueDateContext }): Promise<TaskListingRow[]> => {
    const tasks = await ctx.deps.listTasks({});
    return tasks
        .filter((task) => isTaskInView({ task, view: ctx.input.view }))
        .map((task) => toRow({ task, today: ctx.input.today }));
};

const clearDoneHighlights = ({ rows }: { rows: TaskListingRow[] }): TaskListingRow[] =>
    rows.map((row) => ({ ...row, overdue: row.overdue && !isTaskDone({ task: row.task }) }));

export const highlightOpenTasks = fromPromise(async ({ input: ctx }: { input: HighlightOpenTasksPastDueDateContext }): Promise<TaskListingRow[]> =>
    listRows({ ctx }));

export const removeHighlight = fromPromise(async ({ input: ctx }: { input: HighlightOpenTasksPastDueDateContext }): Promise<TaskListingRow[]> =>
    clearDoneHighlights({ rows: ctx.last as TaskListingRow[] }));

export const highlightOpenTasksPastDueDateMachine = setup({
    types: { input: {} as HighlightOpenTasksPastDueDateContext, context: {} as HighlightOpenTasksPastDueDateContext, output: {} as HighlightOpenTasksPastDueDateResult },
    actors: { highlightOpenTasks, removeHighlight },
}).createMachine({
    id: "highlightOpenTasksPastDueDate",
    context: ({ input }) => input,
    initial: "highlightOpenTasks",
    output: ({ context }) => context.last as HighlightOpenTasksPastDueDateResult,
    states: {
        highlightOpenTasks: { invoke: { src: "highlightOpenTasks", input: ({ context }) => context, onDone: { target: "removeHighlight", actions: assign({ last: ({ event }) => event.output, results: ({ context, event }) => ({ ...context.results, highlightOpenTasks: event.output }) }) } } },
        removeHighlight: { invoke: { src: "removeHighlight", input: ({ context }) => context, onDone: { target: "done", actions: assign({ last: ({ event }) => event.output, results: ({ context, event }) => ({ ...context.results, removeHighlight: event.output }) }) } } },
        done: { type: "final" },
    },
});

export class HighlightOpenTasksPastDueDate extends TaskListing {
    static kind = "HighlightOpenTasksPastDueDate";
    async run(input: HighlightOpenTasksPastDueDateInput): Promise<HighlightOpenTasksPastDueDateResult> {
        const actor = createActor(highlightOpenTasksPastDueDateMachine, {
            input: {
                input,
                deps: { listTasks: (arg: { filter?: Partial<Pick<Task, "done" | "priority">> }) => this.listTasks(arg) },
                results: {},
                last: undefined,
                dueDateThreshold: "today",
            },
        });
        actor.start();
        return toPromise(actor);
    }
}
