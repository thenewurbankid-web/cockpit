import { assign, fromPromise, raise, setup } from 'xstate';
import type { NoPageNamedInThisPageSlotIn, NoPageNamedInThisPageSlotOut } from './controllers/models.ts';
import { handleNoPageNamedInThisPageSlot } from './controllers/handleNoPageNamedInThisPageSlot.ts';

// The contract is controllers/models.ts: a controller takes its state's In, { event: the event's name, data: what it carries },
// and gives its Out, { next, shows }. An event the page sends carries its fields as data; an event a controller's next raises
// carries that controller's shows. Either way the event also carries the shows of the state it leaves, under its own fields,
// so a page event reaches the next controller with what the page showed. The page's start arrives as 'start', with data {}.
type Ev = { type: string; [k: string]: unknown };
type Done = { output: { next?: string; shows?: unknown } };
type Failed = { error: unknown };
const machineId = 'noPages';
const dataOf = (output: Done['output'] | null | undefined): Record<string, unknown> => (output?.shows && typeof output.shows === 'object' ? output.shows as Record<string, unknown> : {});
const inOf = <In extends { event: string }>(event: Ev, out: unknown): In => { const { type, ...sent } = event; return (type === 'xstate.init' ? { event: 'start', data: {} } : { event: type, data: { ...dataOf(out as Done['output'] | null), ...sent } }) as unknown as In; };
// a controller called only with what its state's In lists; anything else is refused by name
const takes = <In extends { event: string }>(state: string, arrives: readonly string[], input: In): In => { if (!(arrives as readonly string[]).includes(input.event)) throw new Error(`${machineId}: the controller of ${state} got the event ${input.event}, which its In does not list (it takes ${arrives.join(', ')})`); return input; };
// a failing controller is said, never only kept in context.error: on the console, and to the page as a window event
const say = (kind: string, state: string, says: string | null): void => { const w = globalThis as unknown as { dispatchEvent?: (e: Event) => boolean }; if (typeof w.dispatchEvent === 'function' && typeof CustomEvent === 'function') w.dispatchEvent(new CustomEvent(kind, { detail: { workflow: machineId, state, says } })); };
const failed = (state: string, error: unknown): string => { const says = error instanceof Error ? error.message : String(error); console.error(`${machineId}: the controller of ${state} failed: ${says}`); say('line:controller-error', state, says); return says; };
const NoPageNamedInThisPageSlotArrives = ['start'] as const satisfies readonly NoPageNamedInThisPageSlotIn['event'][];

export const noPagesWorkflow = setup({
  types: {} as { context: { out: unknown; error: string | null }; events: Ev },
  actors: { NoPageNamedInThisPageSlot: fromPromise<NoPageNamedInThisPageSlotOut, NoPageNamedInThisPageSlotIn>(({ input }) => handleNoPageNamedInThisPageSlot(takes<NoPageNamedInThisPageSlotIn>('NoPageNamedInThisPageSlot', NoPageNamedInThisPageSlotArrives, input))) },
}).createMachine({
  id: 'noPages', initial: 'NoPageNamedInThisPageSlot', context: { out: null, error: null },
  states: {
    NoPageNamedInThisPageSlot: {
      meta: { says: "No page named in This page slot", calls: null },
      invoke: { src: 'NoPageNamedInThisPageSlot', input: ({ event, context }: { event: Ev; context: { out: unknown } }) => inOf<NoPageNamedInThisPageSlotIn>(event, context.out), onDone: { actions: [assign({ out: ({ event }) => (event as unknown as Done).output, error: null }), () => say('line:controller-done', 'NoPageNamedInThisPageSlot', null), raise(({ event }) => ({ type: (event as unknown as Done).output.next ?? 'stay', ...dataOf((event as unknown as Done).output) }))] }, onError: { actions: assign({ error: ({ event }) => failed('NoPageNamedInThisPageSlot', (event as unknown as Failed).error) }) } },
      on: {  },
    },
  },
});
