import { assign, fromPromise, raise, setup } from 'xstate';
import type { AllViewListingTasksIn, AllViewListingTasksOut, OpenTaskTickedDoneInAllViewIn, OpenTaskTickedDoneInAllViewOut, OpenViewListingOpenTasksIn, OpenViewListingOpenTasksOut, OpenTaskTickedDoneRemovedFromOpenListIn, OpenTaskTickedDoneRemovedFromOpenListOut, AllViewWithADoneTaskIn, AllViewWithADoneTaskOut, DoneTaskUntickedBackToOpenInAllViewIn, DoneTaskUntickedBackToOpenInAllViewOut, DoneViewListingDoneTasksIn, DoneViewListingDoneTasksOut, DoneTaskUntickedRemovedFromDoneListIn, DoneTaskUntickedRemovedFromDoneListOut } from './controllers/models.ts';
import { handleAllViewListingTasks } from './controllers/handleAllViewListingTasks.ts';
import { handleOpenTaskTickedDoneInAllView } from './controllers/handleOpenTaskTickedDoneInAllView.ts';
import { handleOpenViewListingOpenTasks } from './controllers/handleOpenViewListingOpenTasks.ts';
import { handleOpenTaskTickedDoneRemovedFromOpenList } from './controllers/handleOpenTaskTickedDoneRemovedFromOpenList.ts';
import { handleAllViewWithADoneTask } from './controllers/handleAllViewWithADoneTask.ts';
import { handleDoneTaskUntickedBackToOpenInAllView } from './controllers/handleDoneTaskUntickedBackToOpenInAllView.ts';
import { handleDoneViewListingDoneTasks } from './controllers/handleDoneViewListingDoneTasks.ts';
import { handleDoneTaskUntickedRemovedFromDoneList } from './controllers/handleDoneTaskUntickedRemovedFromDoneList.ts';

// The contract is controllers/models.ts: a controller takes its state's In, { event: the event's name, data: what it carries },
// and gives its Out, { next, shows }. An event the page sends carries its fields as data; an event a controller's next raises
// carries that controller's shows. Either way the event also carries the shows of the state it leaves, under its own fields,
// so a page event reaches the next controller with what the page showed. The page's start arrives as 'start', with data {}.
type Ev = { type: string; [k: string]: unknown };
type Done = { output: { next?: string; shows?: unknown } };
type Failed = { error: unknown };
const machineId = 'completeTasks';
const dataOf = (output: Done['output'] | null | undefined): Record<string, unknown> => (output?.shows && typeof output.shows === 'object' ? output.shows as Record<string, unknown> : {});
const inOf = <In extends { event: string }>(event: Ev, out: unknown): In => { const { type, ...sent } = event; return (type === 'xstate.init' ? { event: 'start', data: {} } : { event: type, data: { ...dataOf(out as Done['output'] | null), ...sent } }) as unknown as In; };
// a controller called only with what its state's In lists; anything else is refused by name
const takes = <In extends { event: string }>(state: string, arrives: readonly string[], input: In): In => { if (!(arrives as readonly string[]).includes(input.event)) throw new Error(`${machineId}: the controller of ${state} got the event ${input.event}, which its In does not list (it takes ${arrives.join(', ')})`); return input; };
// a failing controller is said, never only kept in context.error: on the console, and to the page as a window event
const say = (kind: string, state: string, says: string | null): void => { const w = globalThis as unknown as { dispatchEvent?: (e: Event) => boolean }; if (typeof w.dispatchEvent === 'function' && typeof CustomEvent === 'function') w.dispatchEvent(new CustomEvent(kind, { detail: { workflow: machineId, state, says } })); };
const failed = (state: string, error: unknown): string => { const says = error instanceof Error ? error.message : String(error); console.error(`${machineId}: the controller of ${state} failed: ${says}`); say('line:controller-error', state, says); return says; };
const AllViewListingTasksArrives = ['start'] as const satisfies readonly AllViewListingTasksIn['event'][];
const OpenTaskTickedDoneInAllViewArrives = ['taskTickedDone'] as const satisfies readonly OpenTaskTickedDoneInAllViewIn['event'][];
const OpenViewListingOpenTasksArrives = ['openViewChosen'] as const satisfies readonly OpenViewListingOpenTasksIn['event'][];
const OpenTaskTickedDoneRemovedFromOpenListArrives = ['openTaskTickedDone'] as const satisfies readonly OpenTaskTickedDoneRemovedFromOpenListIn['event'][];
const AllViewWithADoneTaskArrives = ['doneTaskShownInAll'] as const satisfies readonly AllViewWithADoneTaskIn['event'][];
const DoneTaskUntickedBackToOpenInAllViewArrives = ['doneTaskUntickedInAll'] as const satisfies readonly DoneTaskUntickedBackToOpenInAllViewIn['event'][];
const DoneViewListingDoneTasksArrives = ['doneViewChosen'] as const satisfies readonly DoneViewListingDoneTasksIn['event'][];
const DoneTaskUntickedRemovedFromDoneListArrives = ['doneTaskUntickedInDone'] as const satisfies readonly DoneTaskUntickedRemovedFromDoneListIn['event'][];

export const completeTasksWorkflow = setup({
  types: {} as { context: { out: unknown; error: string | null }; events: Ev },
  actors: { AllViewListingTasks: fromPromise<AllViewListingTasksOut, AllViewListingTasksIn>(({ input }) => handleAllViewListingTasks(takes<AllViewListingTasksIn>('AllViewListingTasks', AllViewListingTasksArrives, input))),
    OpenTaskTickedDoneInAllView: fromPromise<OpenTaskTickedDoneInAllViewOut, OpenTaskTickedDoneInAllViewIn>(({ input }) => handleOpenTaskTickedDoneInAllView(takes<OpenTaskTickedDoneInAllViewIn>('OpenTaskTickedDoneInAllView', OpenTaskTickedDoneInAllViewArrives, input))),
    OpenViewListingOpenTasks: fromPromise<OpenViewListingOpenTasksOut, OpenViewListingOpenTasksIn>(({ input }) => handleOpenViewListingOpenTasks(takes<OpenViewListingOpenTasksIn>('OpenViewListingOpenTasks', OpenViewListingOpenTasksArrives, input))),
    OpenTaskTickedDoneRemovedFromOpenList: fromPromise<OpenTaskTickedDoneRemovedFromOpenListOut, OpenTaskTickedDoneRemovedFromOpenListIn>(({ input }) => handleOpenTaskTickedDoneRemovedFromOpenList(takes<OpenTaskTickedDoneRemovedFromOpenListIn>('OpenTaskTickedDoneRemovedFromOpenList', OpenTaskTickedDoneRemovedFromOpenListArrives, input))),
    AllViewWithADoneTask: fromPromise<AllViewWithADoneTaskOut, AllViewWithADoneTaskIn>(({ input }) => handleAllViewWithADoneTask(takes<AllViewWithADoneTaskIn>('AllViewWithADoneTask', AllViewWithADoneTaskArrives, input))),
    DoneTaskUntickedBackToOpenInAllView: fromPromise<DoneTaskUntickedBackToOpenInAllViewOut, DoneTaskUntickedBackToOpenInAllViewIn>(({ input }) => handleDoneTaskUntickedBackToOpenInAllView(takes<DoneTaskUntickedBackToOpenInAllViewIn>('DoneTaskUntickedBackToOpenInAllView', DoneTaskUntickedBackToOpenInAllViewArrives, input))),
    DoneViewListingDoneTasks: fromPromise<DoneViewListingDoneTasksOut, DoneViewListingDoneTasksIn>(({ input }) => handleDoneViewListingDoneTasks(takes<DoneViewListingDoneTasksIn>('DoneViewListingDoneTasks', DoneViewListingDoneTasksArrives, input))),
    DoneTaskUntickedRemovedFromDoneList: fromPromise<DoneTaskUntickedRemovedFromDoneListOut, DoneTaskUntickedRemovedFromDoneListIn>(({ input }) => handleDoneTaskUntickedRemovedFromDoneList(takes<DoneTaskUntickedRemovedFromDoneListIn>('DoneTaskUntickedRemovedFromDoneList', DoneTaskUntickedRemovedFromDoneListArrives, input))) },
}).createMachine({
  id: 'completeTasks', initial: 'AllViewListingTasks', context: { out: null, error: null },
  states: {
    AllViewListingTasks: {
      meta: { says: "All view listing tasks", calls: null },
      invoke: { src: 'AllViewListingTasks', input: ({ event, context }: { event: Ev; context: { out: unknown } }) => inOf<AllViewListingTasksIn>(event, context.out), onDone: { actions: [assign({ out: ({ event }) => (event as unknown as Done).output, error: null }), () => say('line:controller-done', 'AllViewListingTasks', null), raise(({ event }) => ({ type: (event as unknown as Done).output.next ?? 'stay', ...dataOf((event as unknown as Done).output) }))] }, onError: { actions: assign({ error: ({ event }) => failed('AllViewListingTasks', (event as unknown as Failed).error) }) } },
      on: { taskTickedDone: 'OpenTaskTickedDoneInAllView', openViewChosen: 'OpenViewListingOpenTasks', doneTaskShownInAll: 'AllViewWithADoneTask', doneViewChosen: 'DoneViewListingDoneTasks' },
    },
    OpenTaskTickedDoneInAllView: {
      meta: { says: "Open task ticked done in All view", calls: "Tick a task done" },
      invoke: { src: 'OpenTaskTickedDoneInAllView', input: ({ event, context }: { event: Ev; context: { out: unknown } }) => inOf<OpenTaskTickedDoneInAllViewIn>(event, context.out), onDone: { actions: [assign({ out: ({ event }) => (event as unknown as Done).output, error: null }), () => say('line:controller-done', 'OpenTaskTickedDoneInAllView', null), raise(({ event }) => ({ type: (event as unknown as Done).output.next ?? 'stay', ...dataOf((event as unknown as Done).output) }))] }, onError: { actions: assign({ error: ({ event }) => failed('OpenTaskTickedDoneInAllView', (event as unknown as Failed).error) }) } },
      on: { taskTickedDone: { target: 'OpenTaskTickedDoneInAllView', reenter: true } },
    },
    OpenViewListingOpenTasks: {
      meta: { says: "Open view listing open tasks", calls: null },
      invoke: { src: 'OpenViewListingOpenTasks', input: ({ event, context }: { event: Ev; context: { out: unknown } }) => inOf<OpenViewListingOpenTasksIn>(event, context.out), onDone: { actions: [assign({ out: ({ event }) => (event as unknown as Done).output, error: null }), () => say('line:controller-done', 'OpenViewListingOpenTasks', null), raise(({ event }) => ({ type: (event as unknown as Done).output.next ?? 'stay', ...dataOf((event as unknown as Done).output) }))] }, onError: { actions: assign({ error: ({ event }) => failed('OpenViewListingOpenTasks', (event as unknown as Failed).error) }) } },
      on: { openTaskTickedDone: 'OpenTaskTickedDoneRemovedFromOpenList', openViewChosen: { target: 'OpenViewListingOpenTasks', reenter: true } },
    },
    OpenTaskTickedDoneRemovedFromOpenList: {
      meta: { says: "Open task ticked done removed from Open list", calls: "Tick a task done" },
      invoke: { src: 'OpenTaskTickedDoneRemovedFromOpenList', input: ({ event, context }: { event: Ev; context: { out: unknown } }) => inOf<OpenTaskTickedDoneRemovedFromOpenListIn>(event, context.out), onDone: { actions: [assign({ out: ({ event }) => (event as unknown as Done).output, error: null }), () => say('line:controller-done', 'OpenTaskTickedDoneRemovedFromOpenList', null), raise(({ event }) => ({ type: (event as unknown as Done).output.next ?? 'stay', ...dataOf((event as unknown as Done).output) }))] }, onError: { actions: assign({ error: ({ event }) => failed('OpenTaskTickedDoneRemovedFromOpenList', (event as unknown as Failed).error) }) } },
      on: { openTaskTickedDone: { target: 'OpenTaskTickedDoneRemovedFromOpenList', reenter: true } },
    },
    AllViewWithADoneTask: {
      meta: { says: "All view with a done task", calls: null },
      invoke: { src: 'AllViewWithADoneTask', input: ({ event, context }: { event: Ev; context: { out: unknown } }) => inOf<AllViewWithADoneTaskIn>(event, context.out), onDone: { actions: [assign({ out: ({ event }) => (event as unknown as Done).output, error: null }), () => say('line:controller-done', 'AllViewWithADoneTask', null), raise(({ event }) => ({ type: (event as unknown as Done).output.next ?? 'stay', ...dataOf((event as unknown as Done).output) }))] }, onError: { actions: assign({ error: ({ event }) => failed('AllViewWithADoneTask', (event as unknown as Failed).error) }) } },
      on: { doneTaskUntickedInAll: 'DoneTaskUntickedBackToOpenInAllView', doneTaskShownInAll: { target: 'AllViewWithADoneTask', reenter: true } },
    },
    DoneTaskUntickedBackToOpenInAllView: {
      meta: { says: "Done task unticked back to open in All view", calls: "Untick a done task back to open" },
      invoke: { src: 'DoneTaskUntickedBackToOpenInAllView', input: ({ event, context }: { event: Ev; context: { out: unknown } }) => inOf<DoneTaskUntickedBackToOpenInAllViewIn>(event, context.out), onDone: { actions: [assign({ out: ({ event }) => (event as unknown as Done).output, error: null }), () => say('line:controller-done', 'DoneTaskUntickedBackToOpenInAllView', null), raise(({ event }) => ({ type: (event as unknown as Done).output.next ?? 'stay', ...dataOf((event as unknown as Done).output) }))] }, onError: { actions: assign({ error: ({ event }) => failed('DoneTaskUntickedBackToOpenInAllView', (event as unknown as Failed).error) }) } },
      on: { doneTaskUntickedInAll: { target: 'DoneTaskUntickedBackToOpenInAllView', reenter: true } },
    },
    DoneViewListingDoneTasks: {
      meta: { says: "Done view listing done tasks", calls: null },
      invoke: { src: 'DoneViewListingDoneTasks', input: ({ event, context }: { event: Ev; context: { out: unknown } }) => inOf<DoneViewListingDoneTasksIn>(event, context.out), onDone: { actions: [assign({ out: ({ event }) => (event as unknown as Done).output, error: null }), () => say('line:controller-done', 'DoneViewListingDoneTasks', null), raise(({ event }) => ({ type: (event as unknown as Done).output.next ?? 'stay', ...dataOf((event as unknown as Done).output) }))] }, onError: { actions: assign({ error: ({ event }) => failed('DoneViewListingDoneTasks', (event as unknown as Failed).error) }) } },
      on: { doneTaskUntickedInDone: 'DoneTaskUntickedRemovedFromDoneList', doneViewChosen: { target: 'DoneViewListingDoneTasks', reenter: true } },
    },
    DoneTaskUntickedRemovedFromDoneList: {
      meta: { says: "Done task unticked removed from Done list", calls: "Untick a done task back to open" },
      invoke: { src: 'DoneTaskUntickedRemovedFromDoneList', input: ({ event, context }: { event: Ev; context: { out: unknown } }) => inOf<DoneTaskUntickedRemovedFromDoneListIn>(event, context.out), onDone: { actions: [assign({ out: ({ event }) => (event as unknown as Done).output, error: null }), () => say('line:controller-done', 'DoneTaskUntickedRemovedFromDoneList', null), raise(({ event }) => ({ type: (event as unknown as Done).output.next ?? 'stay', ...dataOf((event as unknown as Done).output) }))] }, onError: { actions: assign({ error: ({ event }) => failed('DoneTaskUntickedRemovedFromDoneList', (event as unknown as Failed).error) }) } },
      on: { doneTaskUntickedInDone: { target: 'DoneTaskUntickedRemovedFromDoneList', reenter: true } },
    },
  },
});
