// made by code from the linked IR of "View open, done, or all tasks"; HOLE lines were filled by Claude, each tied to requirement words
import { assign, createActor, fromPromise, setup, toPromise } from "xstate";
import { TaskListing } from "../../../kinds/TaskListing.ts";
import { listTasks } from "../../../services/tasks.ts";
import { isDateBefore } from "../../../atoms/isDateBefore.ts";
import { isTaskInView } from "../../../atoms/isTaskInView.ts";

export type ViewOpenDoneOrAllTasksInput = Parameters<TaskListing["run"]>[0];
export type ViewOpenDoneOrAllTasksResult = Awaited<ReturnType<TaskListing["run"]>>;
export type ViewOpenDoneOrAllTasksDeps = { listTasks: TaskListing["listTasks"]; };
export type ViewOpenDoneOrAllTasksContext = { input: ViewOpenDoneOrAllTasksInput; deps: ViewOpenDoneOrAllTasksDeps; results: Record<string, unknown>; last: unknown; taskfilter: string };

export const filterTasks = fromPromise(async ({ input: ctx }: { input: ViewOpenDoneOrAllTasksContext }): Promise<unknown> => {
    const tasks = await listTasks({});
    return tasks.filter((task) => isTaskInView({ task, view: ctx.input.view })).map((task) => ({ task, overdue: task.dueDate !== null && !task.done && isDateBefore({ date: task.dueDate, other: ctx.input.today }) }));
});

export const viewOpenDoneOrAllTasksMachine = setup({
    types: { input: {} as ViewOpenDoneOrAllTasksContext, context: {} as ViewOpenDoneOrAllTasksContext, output: {} as ViewOpenDoneOrAllTasksResult },
    actors: { filterTasks },
}).createMachine({
    id: "viewOpenDoneOrAllTasks",
    context: ({ input }) => input,
    initial: "filterTasks",
    output: ({ context }) => context.last as ViewOpenDoneOrAllTasksResult,
    states: {
        filterTasks: { invoke: { src: "filterTasks", input: ({ context }) => context, onDone: { target: "done", actions: assign({ last: ({ event }) => event.output, results: ({ context, event }) => ({ ...context.results, filterTasks: event.output }) }) } } },
        done: { type: "final" },
    },
});

export class ViewOpenDoneOrAllTasks extends TaskListing {
    static kind = "ViewOpenDoneOrAllTasks";
    async run(input: ViewOpenDoneOrAllTasksInput): Promise<ViewOpenDoneOrAllTasksResult> {
        const actor = createActor(viewOpenDoneOrAllTasksMachine, { input: { input, deps: { listTasks: this.listTasks }, results: {}, last: undefined, taskfilter: "open" } });
        actor.start();
        return toPromise(actor);
    }
}
