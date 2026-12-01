import { assign, fromPromise, raise, setup } from 'xstate';
import type { PageOpenedWithTasksListedIn, PageOpenedWithTasksListedOut, OpenFilterShowsOnlyOpenTasksIn, OpenFilterShowsOnlyOpenTasksOut, DoneFilterShowsOnlyDoneTasksIn, DoneFilterShowsOnlyDoneTasksOut, AllFilterShowsOpenAndDoneTasksIn, AllFilterShowsOpenAndDoneTasksOut } from './controllers/models.ts';
import { handlePageOpenedWithTasksListed } from './controllers/handlePageOpenedWithTasksListed.ts';
import { handleOpenFilterShowsOnlyOpenTasks } from './controllers/handleOpenFilterShowsOnlyOpenTasks.ts';
import { handleDoneFilterShowsOnlyDoneTasks } from './controllers/handleDoneFilterShowsOnlyDoneTasks.ts';
import { handleAllFilterShowsOpenAndDoneTasks } from './controllers/handleAllFilterShowsOpenAndDoneTasks.ts';

// The contract is controllers/models.ts: a controller takes its state's In, { event: the event's name, data: what it carries },
// and gives its Out, { next, shows }. An event the page sends carries its fields as data; an event a controller's next raises
// carries that controller's shows. Either way the event also carries the shows of the state it leaves, under its own fields,
// so a page event reaches the next controller with what the page showed. The page's start arrives as 'start', with data {}.
type Ev = { type: string; [k: string]: unknown };
type Done = { output: { next?: string; shows?: unknown } };
type Failed = { error: unknown };
const machineId = 'filterTasks';
const dataOf = (output: Done['output'] | null | undefined): Record<string, unknown> => (output?.shows && typeof output.shows === 'object' ? output.shows as Record<string, unknown> : {});
const inOf = <In extends { event: string }>(event: Ev, out: unknown): In => { const { type, ...sent } = event; return (type === 'xstate.init' ? { event: 'start', data: {} } : { event: type, data: { ...dataOf(out as Done['output'] | null), ...sent } }) as unknown as In; };
// a controller called only with what its state's In lists; anything else is refused by name
const takes = <In extends { event: string }>(state: string, arrives: readonly string[], input: In): In => { if (!(arrives as readonly string[]).includes(input.event)) throw new Error(`${machineId}: the controller of ${state} got the event ${input.event}, which its In does not list (it takes ${arrives.join(', ')})`); return input; };
// a failing controller is said, never only kept in context.error: on the console, and to the page as a window event
const say = (kind: string, state: string, says: string | null): void => { const w = globalThis as unknown as { dispatchEvent?: (e: Event) => boolean }; if (typeof w.dispatchEvent === 'function' && typeof CustomEvent === 'function') w.dispatchEvent(new CustomEvent(kind, { detail: { workflow: machineId, state, says } })); };
const failed = (state: string, error: unknown): string => { const says = error instanceof Error ? error.message : String(error); console.error(`${machineId}: the controller of ${state} failed: ${says}`); say('line:controller-error', state, says); return says; };
const PageOpenedWithTasksListedArrives = ['start'] as const satisfies readonly PageOpenedWithTasksListedIn['event'][];
const OpenFilterShowsOnlyOpenTasksArrives = ['openFilterChosen'] as const satisfies readonly OpenFilterShowsOnlyOpenTasksIn['event'][];
const DoneFilterShowsOnlyDoneTasksArrives = ['doneFilterChosen'] as const satisfies readonly DoneFilterShowsOnlyDoneTasksIn['event'][];
const AllFilterShowsOpenAndDoneTasksArrives = ['allFilterChosen'] as const satisfies readonly AllFilterShowsOpenAndDoneTasksIn['event'][];

export const filterTasksWorkflow = setup({
  types: {} as { context: { out: unknown; error: string | null }; events: Ev },
  actors: { PageOpenedWithTasksListed: fromPromise<PageOpenedWithTasksListedOut, PageOpenedWithTasksListedIn>(({ input }) => handlePageOpenedWithTasksListed(takes<PageOpenedWithTasksListedIn>('PageOpenedWithTasksListed', PageOpenedWithTasksListedArrives, input))),
    OpenFilterShowsOnlyOpenTasks: fromPromise<OpenFilterShowsOnlyOpenTasksOut, OpenFilterShowsOnlyOpenTasksIn>(({ input }) => handleOpenFilterShowsOnlyOpenTasks(takes<OpenFilterShowsOnlyOpenTasksIn>('OpenFilterShowsOnlyOpenTasks', OpenFilterShowsOnlyOpenTasksArrives, input))),
    DoneFilterShowsOnlyDoneTasks: fromPromise<DoneFilterShowsOnlyDoneTasksOut, DoneFilterShowsOnlyDoneTasksIn>(({ input }) => handleDoneFilterShowsOnlyDoneTasks(takes<DoneFilterShowsOnlyDoneTasksIn>('DoneFilterShowsOnlyDoneTasks', DoneFilterShowsOnlyDoneTasksArrives, input))),
    AllFilterShowsOpenAndDoneTasks: fromPromise<AllFilterShowsOpenAndDoneTasksOut, AllFilterShowsOpenAndDoneTasksIn>(({ input }) => handleAllFilterShowsOpenAndDoneTasks(takes<AllFilterShowsOpenAndDoneTasksIn>('AllFilterShowsOpenAndDoneTasks', AllFilterShowsOpenAndDoneTasksArrives, input))) },
}).createMachine({
  id: 'filterTasks', initial: 'PageOpenedWithTasksListed', context: { out: null, error: null },
  states: {
    PageOpenedWithTasksListed: {
      meta: { says: "Page opened with tasks listed", calls: null },
      invoke: { src: 'PageOpenedWithTasksListed', input: ({ event, context }: { event: Ev; context: { out: unknown } }) => inOf<PageOpenedWithTasksListedIn>(event, context.out), onDone: { actions: [assign({ out: ({ event }) => (event as unknown as Done).output, error: null }), () => say('line:controller-done', 'PageOpenedWithTasksListed', null), raise(({ event }) => ({ type: (event as unknown as Done).output.next ?? 'stay', ...dataOf((event as unknown as Done).output) }))] }, onError: { actions: assign({ error: ({ event }) => failed('PageOpenedWithTasksListed', (event as unknown as Failed).error) }) } },
      on: { openFilterChosen: 'OpenFilterShowsOnlyOpenTasks', doneFilterChosen: 'DoneFilterShowsOnlyDoneTasks', allFilterChosen: 'AllFilterShowsOpenAndDoneTasks' },
    },
    OpenFilterShowsOnlyOpenTasks: {
      meta: { says: "Open filter shows only open tasks", calls: "View open, done, or all tasks" },
      invoke: { src: 'OpenFilterShowsOnlyOpenTasks', input: ({ event, context }: { event: Ev; context: { out: unknown } }) => inOf<OpenFilterShowsOnlyOpenTasksIn>(event, context.out), onDone: { actions: [assign({ out: ({ event }) => (event as unknown as Done).output, error: null }), () => say('line:controller-done', 'OpenFilterShowsOnlyOpenTasks', null), raise(({ event }) => ({ type: (event as unknown as Done).output.next ?? 'stay', ...dataOf((event as unknown as Done).output) }))] }, onError: { actions: assign({ error: ({ event }) => failed('OpenFilterShowsOnlyOpenTasks', (event as unknown as Failed).error) }) } },
      on: { openFilterChosen: { target: 'OpenFilterShowsOnlyOpenTasks', reenter: true } },
    },
    DoneFilterShowsOnlyDoneTasks: {
      meta: { says: "Done filter shows only done tasks", calls: "View open, done, or all tasks" },
      invoke: { src: 'DoneFilterShowsOnlyDoneTasks', input: ({ event, context }: { event: Ev; context: { out: unknown } }) => inOf<DoneFilterShowsOnlyDoneTasksIn>(event, context.out), onDone: { actions: [assign({ out: ({ event }) => (event as unknown as Done).output, error: null }), () => say('line:controller-done', 'DoneFilterShowsOnlyDoneTasks', null), raise(({ event }) => ({ type: (event as unknown as Done).output.next ?? 'stay', ...dataOf((event as unknown as Done).output) }))] }, onError: { actions: assign({ error: ({ event }) => failed('DoneFilterShowsOnlyDoneTasks', (event as unknown as Failed).error) }) } },
      on: { doneFilterChosen: { target: 'DoneFilterShowsOnlyDoneTasks', reenter: true } },
    },
    AllFilterShowsOpenAndDoneTasks: {
      meta: { says: "All filter shows open and done tasks", calls: "View open, done, or all tasks" },
      invoke: { src: 'AllFilterShowsOpenAndDoneTasks', input: ({ event, context }: { event: Ev; context: { out: unknown } }) => inOf<AllFilterShowsOpenAndDoneTasksIn>(event, context.out), onDone: { actions: [assign({ out: ({ event }) => (event as unknown as Done).output, error: null }), () => say('line:controller-done', 'AllFilterShowsOpenAndDoneTasks', null), raise(({ event }) => ({ type: (event as unknown as Done).output.next ?? 'stay', ...dataOf((event as unknown as Done).output) }))] }, onError: { actions: assign({ error: ({ event }) => failed('AllFilterShowsOpenAndDoneTasks', (event as unknown as Failed).error) }) } },
      on: { allFilterChosen: { target: 'AllFilterShowsOpenAndDoneTasks', reenter: true } },
    },
  },
});
