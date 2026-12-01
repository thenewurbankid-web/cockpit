import { assign, fromPromise, raise, setup } from 'xstate';
import type { TaskListWithOpenTaskIn, TaskListWithOpenTaskOut, TaskListWithDoneTaskIn, TaskListWithDoneTaskOut, OpenTaskRemovedFromListIn, OpenTaskRemovedFromListOut, DoneTaskRemovedFromListIn, DoneTaskRemovedFromListOut } from './controllers/models.ts';
import { handleTaskListWithOpenTask } from './controllers/handleTaskListWithOpenTask.ts';
import { handleTaskListWithDoneTask } from './controllers/handleTaskListWithDoneTask.ts';
import { handleOpenTaskRemovedFromList } from './controllers/handleOpenTaskRemovedFromList.ts';
import { handleDoneTaskRemovedFromList } from './controllers/handleDoneTaskRemovedFromList.ts';

// The contract is controllers/models.ts: a controller takes its state's In, { event: the event's name, data: what it carries },
// and gives its Out, { next, shows }. An event the page sends carries its fields as data; an event a controller's next raises
// carries that controller's shows. Either way the event also carries the shows of the state it leaves, under its own fields,
// so a page event reaches the next controller with what the page showed. The page's start arrives as 'start', with data {}.
type Ev = { type: string; [k: string]: unknown };
type Done = { output: { next?: string; shows?: unknown } };
type Failed = { error: unknown };
const machineId = 'deleteTask';
const dataOf = (output: Done['output'] | null | undefined): Record<string, unknown> => (output?.shows && typeof output.shows === 'object' ? output.shows as Record<string, unknown> : {});
const inOf = <In extends { event: string }>(event: Ev, out: unknown): In => { const { type, ...sent } = event; return (type === 'xstate.init' ? { event: 'start', data: {} } : { event: type, data: { ...dataOf(out as Done['output'] | null), ...sent } }) as unknown as In; };
// a controller called only with what its state's In lists; anything else is refused by name
const takes = <In extends { event: string }>(state: string, arrives: readonly string[], input: In): In => { if (!(arrives as readonly string[]).includes(input.event)) throw new Error(`${machineId}: the controller of ${state} got the event ${input.event}, which its In does not list (it takes ${arrives.join(', ')})`); return input; };
// a failing controller is said, never only kept in context.error: on the console, and to the page as a window event
const say = (kind: string, state: string, says: string | null): void => { const w = globalThis as unknown as { dispatchEvent?: (e: Event) => boolean }; if (typeof w.dispatchEvent === 'function' && typeof CustomEvent === 'function') w.dispatchEvent(new CustomEvent(kind, { detail: { workflow: machineId, state, says } })); };
const failed = (state: string, error: unknown): string => { const says = error instanceof Error ? error.message : String(error); console.error(`${machineId}: the controller of ${state} failed: ${says}`); say('line:controller-error', state, says); return says; };
const TaskListWithOpenTaskArrives = ['start'] as const satisfies readonly TaskListWithOpenTaskIn['event'][];
const TaskListWithDoneTaskArrives = ['taskTicked'] as const satisfies readonly TaskListWithDoneTaskIn['event'][];
const OpenTaskRemovedFromListArrives = ['openTaskDeleted'] as const satisfies readonly OpenTaskRemovedFromListIn['event'][];
const DoneTaskRemovedFromListArrives = ['doneTaskDeleted'] as const satisfies readonly DoneTaskRemovedFromListIn['event'][];

export const deleteTaskWorkflow = setup({
  types: {} as { context: { out: unknown; error: string | null }; events: Ev },
  actors: { TaskListWithOpenTask: fromPromise<TaskListWithOpenTaskOut, TaskListWithOpenTaskIn>(({ input }) => handleTaskListWithOpenTask(takes<TaskListWithOpenTaskIn>('TaskListWithOpenTask', TaskListWithOpenTaskArrives, input))),
    TaskListWithDoneTask: fromPromise<TaskListWithDoneTaskOut, TaskListWithDoneTaskIn>(({ input }) => handleTaskListWithDoneTask(takes<TaskListWithDoneTaskIn>('TaskListWithDoneTask', TaskListWithDoneTaskArrives, input))),
    OpenTaskRemovedFromList: fromPromise<OpenTaskRemovedFromListOut, OpenTaskRemovedFromListIn>(({ input }) => handleOpenTaskRemovedFromList(takes<OpenTaskRemovedFromListIn>('OpenTaskRemovedFromList', OpenTaskRemovedFromListArrives, input))),
    DoneTaskRemovedFromList: fromPromise<DoneTaskRemovedFromListOut, DoneTaskRemovedFromListIn>(({ input }) => handleDoneTaskRemovedFromList(takes<DoneTaskRemovedFromListIn>('DoneTaskRemovedFromList', DoneTaskRemovedFromListArrives, input))) },
}).createMachine({
  id: 'deleteTask', initial: 'TaskListWithOpenTask', context: { out: null, error: null },
  states: {
    TaskListWithOpenTask: {
      meta: { says: "Task list with open task", calls: null },
      invoke: { src: 'TaskListWithOpenTask', input: ({ event, context }: { event: Ev; context: { out: unknown } }) => inOf<TaskListWithOpenTaskIn>(event, context.out), onDone: { actions: [assign({ out: ({ event }) => (event as unknown as Done).output, error: null }), () => say('line:controller-done', 'TaskListWithOpenTask', null), raise(({ event }) => ({ type: (event as unknown as Done).output.next ?? 'stay', ...dataOf((event as unknown as Done).output) }))] }, onError: { actions: assign({ error: ({ event }) => failed('TaskListWithOpenTask', (event as unknown as Failed).error) }) } },
      on: { openTaskDeleted: 'OpenTaskRemovedFromList', taskTicked: 'TaskListWithDoneTask' },
    },
    TaskListWithDoneTask: {
      meta: { says: "Task list with done task", calls: null },
      invoke: { src: 'TaskListWithDoneTask', input: ({ event, context }: { event: Ev; context: { out: unknown } }) => inOf<TaskListWithDoneTaskIn>(event, context.out), onDone: { actions: [assign({ out: ({ event }) => (event as unknown as Done).output, error: null }), () => say('line:controller-done', 'TaskListWithDoneTask', null), raise(({ event }) => ({ type: (event as unknown as Done).output.next ?? 'stay', ...dataOf((event as unknown as Done).output) }))] }, onError: { actions: assign({ error: ({ event }) => failed('TaskListWithDoneTask', (event as unknown as Failed).error) }) } },
      on: { doneTaskDeleted: 'DoneTaskRemovedFromList', taskTicked: { target: 'TaskListWithDoneTask', reenter: true } },
    },
    OpenTaskRemovedFromList: {
      meta: { says: "Open task removed from list", calls: "Delete a task" },
      invoke: { src: 'OpenTaskRemovedFromList', input: ({ event, context }: { event: Ev; context: { out: unknown } }) => inOf<OpenTaskRemovedFromListIn>(event, context.out), onDone: { actions: [assign({ out: ({ event }) => (event as unknown as Done).output, error: null }), () => say('line:controller-done', 'OpenTaskRemovedFromList', null), raise(({ event }) => ({ type: (event as unknown as Done).output.next ?? 'stay', ...dataOf((event as unknown as Done).output) }))] }, onError: { actions: assign({ error: ({ event }) => failed('OpenTaskRemovedFromList', (event as unknown as Failed).error) }) } },
      on: { openTaskDeleted: { target: 'OpenTaskRemovedFromList', reenter: true } },
    },
    DoneTaskRemovedFromList: {
      meta: { says: "Done task removed from list", calls: "Delete a task" },
      invoke: { src: 'DoneTaskRemovedFromList', input: ({ event, context }: { event: Ev; context: { out: unknown } }) => inOf<DoneTaskRemovedFromListIn>(event, context.out), onDone: { actions: [assign({ out: ({ event }) => (event as unknown as Done).output, error: null }), () => say('line:controller-done', 'DoneTaskRemovedFromList', null), raise(({ event }) => ({ type: (event as unknown as Done).output.next ?? 'stay', ...dataOf((event as unknown as Done).output) }))] }, onError: { actions: assign({ error: ({ event }) => failed('DoneTaskRemovedFromList', (event as unknown as Failed).error) }) } },
      on: { doneTaskDeleted: { target: 'DoneTaskRemovedFromList', reenter: true } },
    },
  },
});
