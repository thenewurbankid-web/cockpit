import { assign, fromPromise, raise, setup } from 'xstate';
import type { NormalSelectedByDefaultIn, NormalSelectedByDefaultOut, LowPriorityPickedIn, LowPriorityPickedOut, HighPriorityPickedIn, HighPriorityPickedOut, PickedPriorityShownOnTaskIn, PickedPriorityShownOnTaskOut, SavedPriorityRestoredAfterReopenIn, SavedPriorityRestoredAfterReopenOut } from './controllers/models.ts';
import { handleNormalSelectedByDefault } from './controllers/handleNormalSelectedByDefault.ts';
import { handleLowPriorityPicked } from './controllers/handleLowPriorityPicked.ts';
import { handleHighPriorityPicked } from './controllers/handleHighPriorityPicked.ts';
import { handlePickedPriorityShownOnTask } from './controllers/handlePickedPriorityShownOnTask.ts';
import { handleSavedPriorityRestoredAfterReopen } from './controllers/handleSavedPriorityRestoredAfterReopen.ts';

// The contract is controllers/models.ts: a controller takes its state's In, { event: the event's name, data: what it carries },
// and gives its Out, { next, shows }. An event the page sends carries its fields as data; an event a controller's next raises
// carries that controller's shows. Either way the event also carries the shows of the state it leaves, under its own fields,
// so a page event reaches the next controller with what the page showed. The page's start arrives as 'start', with data {}.
type Ev = { type: string; [k: string]: unknown };
type Done = { output: { next?: string; shows?: unknown } };
type Failed = { error: unknown };
const machineId = 'setPriority';
const dataOf = (output: Done['output'] | null | undefined): Record<string, unknown> => (output?.shows && typeof output.shows === 'object' ? output.shows as Record<string, unknown> : {});
const inOf = <In extends { event: string }>(event: Ev, out: unknown): In => { const { type, ...sent } = event; return (type === 'xstate.init' ? { event: 'start', data: {} } : { event: type, data: { ...dataOf(out as Done['output'] | null), ...sent } }) as unknown as In; };
// a controller called only with what its state's In lists; anything else is refused by name
const takes = <In extends { event: string }>(state: string, arrives: readonly string[], input: In): In => { if (!(arrives as readonly string[]).includes(input.event)) throw new Error(`${machineId}: the controller of ${state} got the event ${input.event}, which its In does not list (it takes ${arrives.join(', ')})`); return input; };
// a failing controller is said, never only kept in context.error: on the console, and to the page as a window event
const say = (kind: string, state: string, says: string | null): void => { const w = globalThis as unknown as { dispatchEvent?: (e: Event) => boolean }; if (typeof w.dispatchEvent === 'function' && typeof CustomEvent === 'function') w.dispatchEvent(new CustomEvent(kind, { detail: { workflow: machineId, state, says } })); };
const failed = (state: string, error: unknown): string => { const says = error instanceof Error ? error.message : String(error); console.error(`${machineId}: the controller of ${state} failed: ${says}`); say('line:controller-error', state, says); return says; };
const NormalSelectedByDefaultArrives = ['start'] as const satisfies readonly NormalSelectedByDefaultIn['event'][];
const LowPriorityPickedArrives = ['lowPriorityPicked'] as const satisfies readonly LowPriorityPickedIn['event'][];
const HighPriorityPickedArrives = ['highPriorityPicked'] as const satisfies readonly HighPriorityPickedIn['event'][];
const PickedPriorityShownOnTaskArrives = ['priorityLeftAtDefault', 'pickedPriorityShown'] as const satisfies readonly PickedPriorityShownOnTaskIn['event'][];
const SavedPriorityRestoredAfterReopenArrives = ['normalRestoredAfterReopen', 'priorityRestoredAfterReopen'] as const satisfies readonly SavedPriorityRestoredAfterReopenIn['event'][];

export const setPriorityWorkflow = setup({
  types: {} as { context: { out: unknown; error: string | null }; events: Ev },
  actors: { NormalSelectedByDefault: fromPromise<NormalSelectedByDefaultOut, NormalSelectedByDefaultIn>(({ input }) => handleNormalSelectedByDefault(takes<NormalSelectedByDefaultIn>('NormalSelectedByDefault', NormalSelectedByDefaultArrives, input))),
    LowPriorityPicked: fromPromise<LowPriorityPickedOut, LowPriorityPickedIn>(({ input }) => handleLowPriorityPicked(takes<LowPriorityPickedIn>('LowPriorityPicked', LowPriorityPickedArrives, input))),
    HighPriorityPicked: fromPromise<HighPriorityPickedOut, HighPriorityPickedIn>(({ input }) => handleHighPriorityPicked(takes<HighPriorityPickedIn>('HighPriorityPicked', HighPriorityPickedArrives, input))),
    PickedPriorityShownOnTask: fromPromise<PickedPriorityShownOnTaskOut, PickedPriorityShownOnTaskIn>(({ input }) => handlePickedPriorityShownOnTask(takes<PickedPriorityShownOnTaskIn>('PickedPriorityShownOnTask', PickedPriorityShownOnTaskArrives, input))),
    SavedPriorityRestoredAfterReopen: fromPromise<SavedPriorityRestoredAfterReopenOut, SavedPriorityRestoredAfterReopenIn>(({ input }) => handleSavedPriorityRestoredAfterReopen(takes<SavedPriorityRestoredAfterReopenIn>('SavedPriorityRestoredAfterReopen', SavedPriorityRestoredAfterReopenArrives, input))) },
}).createMachine({
  id: 'setPriority', initial: 'NormalSelectedByDefault', context: { out: null, error: null },
  states: {
    NormalSelectedByDefault: {
      meta: { says: "Normal selected by default", calls: null },
      invoke: { src: 'NormalSelectedByDefault', input: ({ event, context }: { event: Ev; context: { out: unknown } }) => inOf<NormalSelectedByDefaultIn>(event, context.out), onDone: { actions: [assign({ out: ({ event }) => (event as unknown as Done).output, error: null }), () => say('line:controller-done', 'NormalSelectedByDefault', null), raise(({ event }) => ({ type: (event as unknown as Done).output.next ?? 'stay', ...dataOf((event as unknown as Done).output) }))] }, onError: { actions: assign({ error: ({ event }) => failed('NormalSelectedByDefault', (event as unknown as Failed).error) }) } },
      on: { priorityLeftAtDefault: 'PickedPriorityShownOnTask', lowPriorityPicked: 'LowPriorityPicked', normalRestoredAfterReopen: 'SavedPriorityRestoredAfterReopen' },
    },
    LowPriorityPicked: {
      meta: { says: "Low priority picked", calls: null },
      invoke: { src: 'LowPriorityPicked', input: ({ event, context }: { event: Ev; context: { out: unknown } }) => inOf<LowPriorityPickedIn>(event, context.out), onDone: { actions: [assign({ out: ({ event }) => (event as unknown as Done).output, error: null }), () => say('line:controller-done', 'LowPriorityPicked', null), raise(({ event }) => ({ type: (event as unknown as Done).output.next ?? 'stay', ...dataOf((event as unknown as Done).output) }))] }, onError: { actions: assign({ error: ({ event }) => failed('LowPriorityPicked', (event as unknown as Failed).error) }) } },
      on: { highPriorityPicked: 'HighPriorityPicked', priorityRestoredAfterReopen: 'SavedPriorityRestoredAfterReopen', lowPriorityPicked: { target: 'LowPriorityPicked', reenter: true } },
    },
    HighPriorityPicked: {
      meta: { says: "High priority picked", calls: null },
      invoke: { src: 'HighPriorityPicked', input: ({ event, context }: { event: Ev; context: { out: unknown } }) => inOf<HighPriorityPickedIn>(event, context.out), onDone: { actions: [assign({ out: ({ event }) => (event as unknown as Done).output, error: null }), () => say('line:controller-done', 'HighPriorityPicked', null), raise(({ event }) => ({ type: (event as unknown as Done).output.next ?? 'stay', ...dataOf((event as unknown as Done).output) }))] }, onError: { actions: assign({ error: ({ event }) => failed('HighPriorityPicked', (event as unknown as Failed).error) }) } },
      on: { pickedPriorityShown: 'PickedPriorityShownOnTask', highPriorityPicked: { target: 'HighPriorityPicked', reenter: true } },
    },
    PickedPriorityShownOnTask: {
      meta: { says: "Picked priority shown on task", calls: "Set task priority to low, normal, or high" },
      invoke: { src: 'PickedPriorityShownOnTask', input: ({ event, context }: { event: Ev; context: { out: unknown } }) => inOf<PickedPriorityShownOnTaskIn>(event, context.out), onDone: { actions: [assign({ out: ({ event }) => (event as unknown as Done).output, error: null }), () => say('line:controller-done', 'PickedPriorityShownOnTask', null), raise(({ event }) => ({ type: (event as unknown as Done).output.next ?? 'stay', ...dataOf((event as unknown as Done).output) }))] }, onError: { actions: assign({ error: ({ event }) => failed('PickedPriorityShownOnTask', (event as unknown as Failed).error) }) } },
      on: { priorityLeftAtDefault: { target: 'PickedPriorityShownOnTask', reenter: true }, pickedPriorityShown: { target: 'PickedPriorityShownOnTask', reenter: true } },
    },
    SavedPriorityRestoredAfterReopen: {
      meta: { says: "Saved priority restored after reopen", calls: "Set task priority to low, normal, or high" },
      invoke: { src: 'SavedPriorityRestoredAfterReopen', input: ({ event, context }: { event: Ev; context: { out: unknown } }) => inOf<SavedPriorityRestoredAfterReopenIn>(event, context.out), onDone: { actions: [assign({ out: ({ event }) => (event as unknown as Done).output, error: null }), () => say('line:controller-done', 'SavedPriorityRestoredAfterReopen', null), raise(({ event }) => ({ type: (event as unknown as Done).output.next ?? 'stay', ...dataOf((event as unknown as Done).output) }))] }, onError: { actions: assign({ error: ({ event }) => failed('SavedPriorityRestoredAfterReopen', (event as unknown as Failed).error) }) } },
      on: { normalRestoredAfterReopen: { target: 'SavedPriorityRestoredAfterReopen', reenter: true }, priorityRestoredAfterReopen: { target: 'SavedPriorityRestoredAfterReopen', reenter: true } },
    },
  },
});
