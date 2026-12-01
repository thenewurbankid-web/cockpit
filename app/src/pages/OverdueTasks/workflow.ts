import { assign, fromPromise, raise, setup } from 'xstate';
import type { OverdueListOnOpenIn, OverdueListOnOpenOut, NewTaskWithDueDateListedIn, NewTaskWithDueDateListedOut, NewTaskWithoutDueDateListedIn, NewTaskWithoutDueDateListedOut, OverdueOpenTaskHighlightedIn, OverdueOpenTaskHighlightedOut, DoneOrUndatedTaskNotHighlightedIn, DoneOrUndatedTaskNotHighlightedOut, HighlightRemovedAfterDueDateMovedIn, HighlightRemovedAfterDueDateMovedOut } from './controllers/models.ts';
import { handleOverdueListOnOpen } from './controllers/handleOverdueListOnOpen.ts';
import { handleNewTaskWithDueDateListed } from './controllers/handleNewTaskWithDueDateListed.ts';
import { handleNewTaskWithoutDueDateListed } from './controllers/handleNewTaskWithoutDueDateListed.ts';
import { handleOverdueOpenTaskHighlighted } from './controllers/handleOverdueOpenTaskHighlighted.ts';
import { handleDoneOrUndatedTaskNotHighlighted } from './controllers/handleDoneOrUndatedTaskNotHighlighted.ts';
import { handleHighlightRemovedAfterDueDateMoved } from './controllers/handleHighlightRemovedAfterDueDateMoved.ts';

// The contract is controllers/models.ts: a controller takes its state's In, { event: the event's name, data: what it carries },
// and gives its Out, { next, shows }. An event the page sends carries its fields as data; an event a controller's next raises
// carries that controller's shows. Either way the event also carries the shows of the state it leaves, under its own fields,
// so a page event reaches the next controller with what the page showed. The page's start arrives as 'start', with data {}.
type Ev = { type: string; [k: string]: unknown };
type Done = { output: { next?: string; shows?: unknown } };
type Failed = { error: unknown };
const machineId = 'overdueTasks';
const dataOf = (output: Done['output'] | null | undefined): Record<string, unknown> => (output?.shows && typeof output.shows === 'object' ? output.shows as Record<string, unknown> : {});
const inOf = <In extends { event: string }>(event: Ev, out: unknown): In => { const { type, ...sent } = event; return (type === 'xstate.init' ? { event: 'start', data: {} } : { event: type, data: { ...dataOf(out as Done['output'] | null), ...sent } }) as unknown as In; };
// a controller called only with what its state's In lists; anything else is refused by name
const takes = <In extends { event: string }>(state: string, arrives: readonly string[], input: In): In => { if (!(arrives as readonly string[]).includes(input.event)) throw new Error(`${machineId}: the controller of ${state} got the event ${input.event}, which its In does not list (it takes ${arrives.join(', ')})`); return input; };
// a failing controller is said, never only kept in context.error: on the console, and to the page as a window event
const say = (kind: string, state: string, says: string | null): void => { const w = globalThis as unknown as { dispatchEvent?: (e: Event) => boolean }; if (typeof w.dispatchEvent === 'function' && typeof CustomEvent === 'function') w.dispatchEvent(new CustomEvent(kind, { detail: { workflow: machineId, state, says } })); };
const failed = (state: string, error: unknown): string => { const says = error instanceof Error ? error.message : String(error); console.error(`${machineId}: the controller of ${state} failed: ${says}`); say('line:controller-error', state, says); return says; };
const OverdueListOnOpenArrives = ['start'] as const satisfies readonly OverdueListOnOpenIn['event'][];
const NewTaskWithDueDateListedArrives = [] as const satisfies readonly NewTaskWithDueDateListedIn['event'][];
const NewTaskWithoutDueDateListedArrives = [] as const satisfies readonly NewTaskWithoutDueDateListedIn['event'][];
const OverdueOpenTaskHighlightedArrives = ['overdueOpenTaskFound'] as const satisfies readonly OverdueOpenTaskHighlightedIn['event'][];
const DoneOrUndatedTaskNotHighlightedArrives = ['doneOrUndatedTaskFound'] as const satisfies readonly DoneOrUndatedTaskNotHighlightedIn['event'][];
const HighlightRemovedAfterDueDateMovedArrives = ['dueDateMoved'] as const satisfies readonly HighlightRemovedAfterDueDateMovedIn['event'][];

export const overdueTasksWorkflow = setup({
  types: {} as { context: { out: unknown; error: string | null }; events: Ev },
  actors: { OverdueListOnOpen: fromPromise<OverdueListOnOpenOut, OverdueListOnOpenIn>(({ input }) => handleOverdueListOnOpen(takes<OverdueListOnOpenIn>('OverdueListOnOpen', OverdueListOnOpenArrives, input))),
    NewTaskWithDueDateListed: fromPromise<NewTaskWithDueDateListedOut, NewTaskWithDueDateListedIn>(({ input }) => handleNewTaskWithDueDateListed(takes<NewTaskWithDueDateListedIn>('NewTaskWithDueDateListed', NewTaskWithDueDateListedArrives, input))),
    NewTaskWithoutDueDateListed: fromPromise<NewTaskWithoutDueDateListedOut, NewTaskWithoutDueDateListedIn>(({ input }) => handleNewTaskWithoutDueDateListed(takes<NewTaskWithoutDueDateListedIn>('NewTaskWithoutDueDateListed', NewTaskWithoutDueDateListedArrives, input))),
    OverdueOpenTaskHighlighted: fromPromise<OverdueOpenTaskHighlightedOut, OverdueOpenTaskHighlightedIn>(({ input }) => handleOverdueOpenTaskHighlighted(takes<OverdueOpenTaskHighlightedIn>('OverdueOpenTaskHighlighted', OverdueOpenTaskHighlightedArrives, input))),
    DoneOrUndatedTaskNotHighlighted: fromPromise<DoneOrUndatedTaskNotHighlightedOut, DoneOrUndatedTaskNotHighlightedIn>(({ input }) => handleDoneOrUndatedTaskNotHighlighted(takes<DoneOrUndatedTaskNotHighlightedIn>('DoneOrUndatedTaskNotHighlighted', DoneOrUndatedTaskNotHighlightedArrives, input))),
    HighlightRemovedAfterDueDateMoved: fromPromise<HighlightRemovedAfterDueDateMovedOut, HighlightRemovedAfterDueDateMovedIn>(({ input }) => handleHighlightRemovedAfterDueDateMoved(takes<HighlightRemovedAfterDueDateMovedIn>('HighlightRemovedAfterDueDateMoved', HighlightRemovedAfterDueDateMovedArrives, input))) },
}).createMachine({
  id: 'overdueTasks', initial: 'OverdueListOnOpen', context: { out: null, error: null },
  states: {
    OverdueListOnOpen: {
      meta: { says: "Overdue list on open", calls: null },
      invoke: { src: 'OverdueListOnOpen', input: ({ event, context }: { event: Ev; context: { out: unknown } }) => inOf<OverdueListOnOpenIn>(event, context.out), onDone: { actions: [assign({ out: ({ event }) => (event as unknown as Done).output, error: null }), () => say('line:controller-done', 'OverdueListOnOpen', null), raise(({ event }) => ({ type: (event as unknown as Done).output.next ?? 'stay', ...dataOf((event as unknown as Done).output) }))] }, onError: { actions: assign({ error: ({ event }) => failed('OverdueListOnOpen', (event as unknown as Failed).error) }) } },
      on: { overdueOpenTaskFound: 'OverdueOpenTaskHighlighted', doneOrUndatedTaskFound: 'DoneOrUndatedTaskNotHighlighted' },
    },
    NewTaskWithDueDateListed: {
      meta: { says: "New task with due date listed", calls: null },
      invoke: { src: 'NewTaskWithDueDateListed', input: ({ event, context }: { event: Ev; context: { out: unknown } }) => inOf<NewTaskWithDueDateListedIn>(event, context.out), onDone: { actions: [assign({ out: ({ event }) => (event as unknown as Done).output, error: null }), () => say('line:controller-done', 'NewTaskWithDueDateListed', null), raise(({ event }) => ({ type: (event as unknown as Done).output.next ?? 'stay', ...dataOf((event as unknown as Done).output) }))] }, onError: { actions: assign({ error: ({ event }) => failed('NewTaskWithDueDateListed', (event as unknown as Failed).error) }) } },
      on: {  },
    },
    NewTaskWithoutDueDateListed: {
      meta: { says: "New task without due date listed", calls: null },
      invoke: { src: 'NewTaskWithoutDueDateListed', input: ({ event, context }: { event: Ev; context: { out: unknown } }) => inOf<NewTaskWithoutDueDateListedIn>(event, context.out), onDone: { actions: [assign({ out: ({ event }) => (event as unknown as Done).output, error: null }), () => say('line:controller-done', 'NewTaskWithoutDueDateListed', null), raise(({ event }) => ({ type: (event as unknown as Done).output.next ?? 'stay', ...dataOf((event as unknown as Done).output) }))] }, onError: { actions: assign({ error: ({ event }) => failed('NewTaskWithoutDueDateListed', (event as unknown as Failed).error) }) } },
      on: {  },
    },
    OverdueOpenTaskHighlighted: {
      meta: { says: "Overdue open task highlighted", calls: "Highlight open tasks past due date" },
      invoke: { src: 'OverdueOpenTaskHighlighted', input: ({ event, context }: { event: Ev; context: { out: unknown } }) => inOf<OverdueOpenTaskHighlightedIn>(event, context.out), onDone: { actions: [assign({ out: ({ event }) => (event as unknown as Done).output, error: null }), () => say('line:controller-done', 'OverdueOpenTaskHighlighted', null), raise(({ event }) => ({ type: (event as unknown as Done).output.next ?? 'stay', ...dataOf((event as unknown as Done).output) }))] }, onError: { actions: assign({ error: ({ event }) => failed('OverdueOpenTaskHighlighted', (event as unknown as Failed).error) }) } },
      on: { dueDateMoved: 'HighlightRemovedAfterDueDateMoved', overdueOpenTaskFound: { target: 'OverdueOpenTaskHighlighted', reenter: true } },
    },
    DoneOrUndatedTaskNotHighlighted: {
      meta: { says: "Done or undated task not highlighted", calls: null },
      invoke: { src: 'DoneOrUndatedTaskNotHighlighted', input: ({ event, context }: { event: Ev; context: { out: unknown } }) => inOf<DoneOrUndatedTaskNotHighlightedIn>(event, context.out), onDone: { actions: [assign({ out: ({ event }) => (event as unknown as Done).output, error: null }), () => say('line:controller-done', 'DoneOrUndatedTaskNotHighlighted', null), raise(({ event }) => ({ type: (event as unknown as Done).output.next ?? 'stay', ...dataOf((event as unknown as Done).output) }))] }, onError: { actions: assign({ error: ({ event }) => failed('DoneOrUndatedTaskNotHighlighted', (event as unknown as Failed).error) }) } },
      on: { doneOrUndatedTaskFound: { target: 'DoneOrUndatedTaskNotHighlighted', reenter: true } },
    },
    HighlightRemovedAfterDueDateMoved: {
      meta: { says: "Highlight removed after due date moved", calls: null },
      invoke: { src: 'HighlightRemovedAfterDueDateMoved', input: ({ event, context }: { event: Ev; context: { out: unknown } }) => inOf<HighlightRemovedAfterDueDateMovedIn>(event, context.out), onDone: { actions: [assign({ out: ({ event }) => (event as unknown as Done).output, error: null }), () => say('line:controller-done', 'HighlightRemovedAfterDueDateMoved', null), raise(({ event }) => ({ type: (event as unknown as Done).output.next ?? 'stay', ...dataOf((event as unknown as Done).output) }))] }, onError: { actions: assign({ error: ({ event }) => failed('HighlightRemovedAfterDueDateMoved', (event as unknown as Failed).error) }) } },
      on: { dueDateMoved: { target: 'HighlightRemovedAfterDueDateMoved', reenter: true } },
    },
  },
});
