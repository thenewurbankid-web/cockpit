import { assign, fromPromise, raise, setup } from 'xstate';
import type { EmptyDueDateFieldIn, EmptyDueDateFieldOut, DueDatePickedIn, DueDatePickedOut, TaskSavedWithDueDateIn, TaskSavedWithDueDateOut, TaskSavedWithNoDateIn, TaskSavedWithNoDateOut, OverdueHighlightShownIn, OverdueHighlightShownOut, NoHighlightShownIn, NoHighlightShownOut, HighlightRemovedIn, HighlightRemovedOut } from './controllers/models.ts';
import { handleEmptyDueDateField } from './controllers/handleEmptyDueDateField.ts';
import { handleDueDatePicked } from './controllers/handleDueDatePicked.ts';
import { handleTaskSavedWithDueDate } from './controllers/handleTaskSavedWithDueDate.ts';
import { handleTaskSavedWithNoDate } from './controllers/handleTaskSavedWithNoDate.ts';
import { handleOverdueHighlightShown } from './controllers/handleOverdueHighlightShown.ts';
import { handleNoHighlightShown } from './controllers/handleNoHighlightShown.ts';
import { handleHighlightRemoved } from './controllers/handleHighlightRemoved.ts';

// The contract is controllers/models.ts: a controller takes its state's In, { event: the event's name, data: what it carries },
// and gives its Out, { next, shows }. An event the page sends carries its fields as data; an event a controller's next raises
// carries that controller's shows. Either way the event also carries the shows of the state it leaves, under its own fields,
// so a page event reaches the next controller with what the page showed. The page's start arrives as 'start', with data {}.
type Ev = { type: string; [k: string]: unknown };
type Done = { output: { next?: string; shows?: unknown } };
type Failed = { error: unknown };
const machineId = 'setDueDate';
const dataOf = (output: Done['output'] | null | undefined): Record<string, unknown> => (output?.shows && typeof output.shows === 'object' ? output.shows as Record<string, unknown> : {});
const inOf = <In extends { event: string }>(event: Ev, out: unknown): In => { const { type, ...sent } = event; return (type === 'xstate.init' ? { event: 'start', data: {} } : { event: type, data: { ...dataOf(out as Done['output'] | null), ...sent } }) as unknown as In; };
// a controller called only with what its state's In lists; anything else is refused by name
const takes = <In extends { event: string }>(state: string, arrives: readonly string[], input: In): In => { if (!(arrives as readonly string[]).includes(input.event)) throw new Error(`${machineId}: the controller of ${state} got the event ${input.event}, which its In does not list (it takes ${arrives.join(', ')})`); return input; };
// a failing controller is said, never only kept in context.error: on the console, and to the page as a window event
const say = (kind: string, state: string, says: string | null): void => { const w = globalThis as unknown as { dispatchEvent?: (e: Event) => boolean }; if (typeof w.dispatchEvent === 'function' && typeof CustomEvent === 'function') w.dispatchEvent(new CustomEvent(kind, { detail: { workflow: machineId, state, says } })); };
const failed = (state: string, error: unknown): string => { const says = error instanceof Error ? error.message : String(error); console.error(`${machineId}: the controller of ${state} failed: ${says}`); say('line:controller-error', state, says); return says; };
const EmptyDueDateFieldArrives = ['start'] as const satisfies readonly EmptyDueDateFieldIn['event'][];
const DueDatePickedArrives = ['dueDatePicked'] as const satisfies readonly DueDatePickedIn['event'][];
const TaskSavedWithDueDateArrives = ['taskSavedWithDueDate'] as const satisfies readonly TaskSavedWithDueDateIn['event'][];
const TaskSavedWithNoDateArrives = ['taskSavedWithNoDate'] as const satisfies readonly TaskSavedWithNoDateIn['event'][];
const OverdueHighlightShownArrives = ['overdueHighlightShown'] as const satisfies readonly OverdueHighlightShownIn['event'][];
const NoHighlightShownArrives = ['noHighlightShown'] as const satisfies readonly NoHighlightShownIn['event'][];
const HighlightRemovedArrives = [] as const satisfies readonly HighlightRemovedIn['event'][];

export const setDueDateWorkflow = setup({
  types: {} as { context: { out: unknown; error: string | null }; events: Ev },
  actors: { EmptyDueDateField: fromPromise<EmptyDueDateFieldOut, EmptyDueDateFieldIn>(({ input }) => handleEmptyDueDateField(takes<EmptyDueDateFieldIn>('EmptyDueDateField', EmptyDueDateFieldArrives, input))),
    DueDatePicked: fromPromise<DueDatePickedOut, DueDatePickedIn>(({ input }) => handleDueDatePicked(takes<DueDatePickedIn>('DueDatePicked', DueDatePickedArrives, input))),
    TaskSavedWithDueDate: fromPromise<TaskSavedWithDueDateOut, TaskSavedWithDueDateIn>(({ input }) => handleTaskSavedWithDueDate(takes<TaskSavedWithDueDateIn>('TaskSavedWithDueDate', TaskSavedWithDueDateArrives, input))),
    TaskSavedWithNoDate: fromPromise<TaskSavedWithNoDateOut, TaskSavedWithNoDateIn>(({ input }) => handleTaskSavedWithNoDate(takes<TaskSavedWithNoDateIn>('TaskSavedWithNoDate', TaskSavedWithNoDateArrives, input))),
    OverdueHighlightShown: fromPromise<OverdueHighlightShownOut, OverdueHighlightShownIn>(({ input }) => handleOverdueHighlightShown(takes<OverdueHighlightShownIn>('OverdueHighlightShown', OverdueHighlightShownArrives, input))),
    NoHighlightShown: fromPromise<NoHighlightShownOut, NoHighlightShownIn>(({ input }) => handleNoHighlightShown(takes<NoHighlightShownIn>('NoHighlightShown', NoHighlightShownArrives, input))),
    HighlightRemoved: fromPromise<HighlightRemovedOut, HighlightRemovedIn>(({ input }) => handleHighlightRemoved(takes<HighlightRemovedIn>('HighlightRemoved', HighlightRemovedArrives, input))) },
}).createMachine({
  id: 'setDueDate', initial: 'EmptyDueDateField', context: { out: null, error: null },
  states: {
    EmptyDueDateField: {
      meta: { says: "Empty due date field", calls: null },
      invoke: { src: 'EmptyDueDateField', input: ({ event, context }: { event: Ev; context: { out: unknown } }) => inOf<EmptyDueDateFieldIn>(event, context.out), onDone: { actions: [assign({ out: ({ event }) => (event as unknown as Done).output, error: null }), () => say('line:controller-done', 'EmptyDueDateField', null), raise(({ event }) => ({ type: (event as unknown as Done).output.next ?? 'stay', ...dataOf((event as unknown as Done).output) }))] }, onError: { actions: assign({ error: ({ event }) => failed('EmptyDueDateField', (event as unknown as Failed).error) }) } },
      on: { dueDatePicked: 'DueDatePicked', taskSavedWithNoDate: 'TaskSavedWithNoDate', overdueHighlightShown: 'OverdueHighlightShown', noHighlightShown: 'NoHighlightShown' },
    },
    DueDatePicked: {
      meta: { says: "Due date picked", calls: null },
      invoke: { src: 'DueDatePicked', input: ({ event, context }: { event: Ev; context: { out: unknown } }) => inOf<DueDatePickedIn>(event, context.out), onDone: { actions: [assign({ out: ({ event }) => (event as unknown as Done).output, error: null }), () => say('line:controller-done', 'DueDatePicked', null), raise(({ event }) => ({ type: (event as unknown as Done).output.next ?? 'stay', ...dataOf((event as unknown as Done).output) }))] }, onError: { actions: assign({ error: ({ event }) => failed('DueDatePicked', (event as unknown as Failed).error) }) } },
      on: { taskSavedWithDueDate: 'TaskSavedWithDueDate', dueDatePicked: { target: 'DueDatePicked', reenter: true } },
    },
    TaskSavedWithDueDate: {
      meta: { says: "Task saved with due date", calls: "Set optional due date on task" },
      invoke: { src: 'TaskSavedWithDueDate', input: ({ event, context }: { event: Ev; context: { out: unknown } }) => inOf<TaskSavedWithDueDateIn>(event, context.out), onDone: { actions: [assign({ out: ({ event }) => (event as unknown as Done).output, error: null }), () => say('line:controller-done', 'TaskSavedWithDueDate', null), raise(({ event }) => ({ type: (event as unknown as Done).output.next ?? 'stay', ...dataOf((event as unknown as Done).output) }))] }, onError: { actions: assign({ error: ({ event }) => failed('TaskSavedWithDueDate', (event as unknown as Failed).error) }) } },
      on: { taskSavedWithDueDate: { target: 'TaskSavedWithDueDate', reenter: true } },
    },
    TaskSavedWithNoDate: {
      meta: { says: "Task saved with no date", calls: "Set optional due date on task" },
      invoke: { src: 'TaskSavedWithNoDate', input: ({ event, context }: { event: Ev; context: { out: unknown } }) => inOf<TaskSavedWithNoDateIn>(event, context.out), onDone: { actions: [assign({ out: ({ event }) => (event as unknown as Done).output, error: null }), () => say('line:controller-done', 'TaskSavedWithNoDate', null), raise(({ event }) => ({ type: (event as unknown as Done).output.next ?? 'stay', ...dataOf((event as unknown as Done).output) }))] }, onError: { actions: assign({ error: ({ event }) => failed('TaskSavedWithNoDate', (event as unknown as Failed).error) }) } },
      on: { taskSavedWithNoDate: { target: 'TaskSavedWithNoDate', reenter: true } },
    },
    OverdueHighlightShown: {
      meta: { says: "Overdue highlight shown", calls: "Highlight open tasks past due date" },
      invoke: { src: 'OverdueHighlightShown', input: ({ event, context }: { event: Ev; context: { out: unknown } }) => inOf<OverdueHighlightShownIn>(event, context.out), onDone: { actions: [assign({ out: ({ event }) => (event as unknown as Done).output, error: null }), () => say('line:controller-done', 'OverdueHighlightShown', null), raise(({ event }) => ({ type: (event as unknown as Done).output.next ?? 'stay', ...dataOf((event as unknown as Done).output) }))] }, onError: { actions: assign({ error: ({ event }) => failed('OverdueHighlightShown', (event as unknown as Failed).error) }) } },
      on: { overdueHighlightShown: { target: 'OverdueHighlightShown', reenter: true } },
    },
    NoHighlightShown: {
      meta: { says: "No highlight shown", calls: "Highlight open tasks past due date" },
      invoke: { src: 'NoHighlightShown', input: ({ event, context }: { event: Ev; context: { out: unknown } }) => inOf<NoHighlightShownIn>(event, context.out), onDone: { actions: [assign({ out: ({ event }) => (event as unknown as Done).output, error: null }), () => say('line:controller-done', 'NoHighlightShown', null), raise(({ event }) => ({ type: (event as unknown as Done).output.next ?? 'stay', ...dataOf((event as unknown as Done).output) }))] }, onError: { actions: assign({ error: ({ event }) => failed('NoHighlightShown', (event as unknown as Failed).error) }) } },
      on: { noHighlightShown: { target: 'NoHighlightShown', reenter: true } },
    },
    HighlightRemoved: {
      meta: { says: "Highlight removed", calls: null },
      invoke: { src: 'HighlightRemoved', input: ({ event, context }: { event: Ev; context: { out: unknown } }) => inOf<HighlightRemovedIn>(event, context.out), onDone: { actions: [assign({ out: ({ event }) => (event as unknown as Done).output, error: null }), () => say('line:controller-done', 'HighlightRemoved', null), raise(({ event }) => ({ type: (event as unknown as Done).output.next ?? 'stay', ...dataOf((event as unknown as Done).output) }))] }, onError: { actions: assign({ error: ({ event }) => failed('HighlightRemoved', (event as unknown as Failed).error) }) } },
      on: {  },
    },
  },
});
