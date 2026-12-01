import { assign, fromPromise, raise, setup } from 'xstate';
import type { CurrentDueDateShownIn, CurrentDueDateShownOut, NewDueDatePickedIn, NewDueDatePickedOut, EditSavedWithNewDueDateIn, EditSavedWithNewDueDateOut, DueDateClearedNoDueDateIn, DueDateClearedNoDueDateOut, InvalidDateRefusedOldDateKeptIn, InvalidDateRefusedOldDateKeptOut } from './controllers/models.ts';
import { handleCurrentDueDateShown } from './controllers/handleCurrentDueDateShown.ts';
import { handleNewDueDatePicked } from './controllers/handleNewDueDatePicked.ts';
import { handleEditSavedWithNewDueDate } from './controllers/handleEditSavedWithNewDueDate.ts';
import { handleDueDateClearedNoDueDate } from './controllers/handleDueDateClearedNoDueDate.ts';
import { handleInvalidDateRefusedOldDateKept } from './controllers/handleInvalidDateRefusedOldDateKept.ts';

// The contract is controllers/models.ts: a controller takes its state's In, { event: the event's name, data: what it carries },
// and gives its Out, { next, shows }. An event the page sends carries its fields as data; an event a controller's next raises
// carries that controller's shows. Either way the event also carries the shows of the state it leaves, under its own fields,
// so a page event reaches the next controller with what the page showed. The page's start arrives as 'start', with data {}.
type Ev = { type: string; [k: string]: unknown };
type Done = { output: { next?: string; shows?: unknown } };
type Failed = { error: unknown };
const machineId = 'editTaskDueDate';
const dataOf = (output: Done['output'] | null | undefined): Record<string, unknown> => (output?.shows && typeof output.shows === 'object' ? output.shows as Record<string, unknown> : {});
const inOf = <In extends { event: string }>(event: Ev, out: unknown): In => { const { type, ...sent } = event; return (type === 'xstate.init' ? { event: 'start', data: {} } : { event: type, data: { ...dataOf(out as Done['output'] | null), ...sent } }) as unknown as In; };
// a controller called only with what its state's In lists; anything else is refused by name
const takes = <In extends { event: string }>(state: string, arrives: readonly string[], input: In): In => { if (!(arrives as readonly string[]).includes(input.event)) throw new Error(`${machineId}: the controller of ${state} got the event ${input.event}, which its In does not list (it takes ${arrives.join(', ')})`); return input; };
// a failing controller is said, never only kept in context.error: on the console, and to the page as a window event
const say = (kind: string, state: string, says: string | null): void => { const w = globalThis as unknown as { dispatchEvent?: (e: Event) => boolean }; if (typeof w.dispatchEvent === 'function' && typeof CustomEvent === 'function') w.dispatchEvent(new CustomEvent(kind, { detail: { workflow: machineId, state, says } })); };
const failed = (state: string, error: unknown): string => { const says = error instanceof Error ? error.message : String(error); console.error(`${machineId}: the controller of ${state} failed: ${says}`); say('line:controller-error', state, says); return says; };
const CurrentDueDateShownArrives = ['start'] as const satisfies readonly CurrentDueDateShownIn['event'][];
const NewDueDatePickedArrives = ['dueDatePicked'] as const satisfies readonly NewDueDatePickedIn['event'][];
const EditSavedWithNewDueDateArrives = ['dueDateSaved'] as const satisfies readonly EditSavedWithNewDueDateIn['event'][];
const DueDateClearedNoDueDateArrives = ['dueDateCleared'] as const satisfies readonly DueDateClearedNoDueDateIn['event'][];
const InvalidDateRefusedOldDateKeptArrives = ['invalidDueDateEntered'] as const satisfies readonly InvalidDateRefusedOldDateKeptIn['event'][];

export const editTaskDueDateWorkflow = setup({
  types: {} as { context: { out: unknown; error: string | null }; events: Ev },
  actors: { CurrentDueDateShown: fromPromise<CurrentDueDateShownOut, CurrentDueDateShownIn>(({ input }) => handleCurrentDueDateShown(takes<CurrentDueDateShownIn>('CurrentDueDateShown', CurrentDueDateShownArrives, input))),
    NewDueDatePicked: fromPromise<NewDueDatePickedOut, NewDueDatePickedIn>(({ input }) => handleNewDueDatePicked(takes<NewDueDatePickedIn>('NewDueDatePicked', NewDueDatePickedArrives, input))),
    EditSavedWithNewDueDate: fromPromise<EditSavedWithNewDueDateOut, EditSavedWithNewDueDateIn>(({ input }) => handleEditSavedWithNewDueDate(takes<EditSavedWithNewDueDateIn>('EditSavedWithNewDueDate', EditSavedWithNewDueDateArrives, input))),
    DueDateClearedNoDueDate: fromPromise<DueDateClearedNoDueDateOut, DueDateClearedNoDueDateIn>(({ input }) => handleDueDateClearedNoDueDate(takes<DueDateClearedNoDueDateIn>('DueDateClearedNoDueDate', DueDateClearedNoDueDateArrives, input))),
    InvalidDateRefusedOldDateKept: fromPromise<InvalidDateRefusedOldDateKeptOut, InvalidDateRefusedOldDateKeptIn>(({ input }) => handleInvalidDateRefusedOldDateKept(takes<InvalidDateRefusedOldDateKeptIn>('InvalidDateRefusedOldDateKept', InvalidDateRefusedOldDateKeptArrives, input))) },
}).createMachine({
  id: 'editTaskDueDate', initial: 'CurrentDueDateShown', context: { out: null, error: null },
  states: {
    CurrentDueDateShown: {
      meta: { says: "Current due date shown", calls: null },
      invoke: { src: 'CurrentDueDateShown', input: ({ event, context }: { event: Ev; context: { out: unknown } }) => inOf<CurrentDueDateShownIn>(event, context.out), onDone: { actions: [assign({ out: ({ event }) => (event as unknown as Done).output, error: null }), () => say('line:controller-done', 'CurrentDueDateShown', null), raise(({ event }) => ({ type: (event as unknown as Done).output.next ?? 'stay', ...dataOf((event as unknown as Done).output) }))] }, onError: { actions: assign({ error: ({ event }) => failed('CurrentDueDateShown', (event as unknown as Failed).error) }) } },
      on: { dueDatePicked: 'NewDueDatePicked', dueDateCleared: 'DueDateClearedNoDueDate', invalidDueDateEntered: 'InvalidDateRefusedOldDateKept' },
    },
    NewDueDatePicked: {
      meta: { says: "New due date picked", calls: null },
      invoke: { src: 'NewDueDatePicked', input: ({ event, context }: { event: Ev; context: { out: unknown } }) => inOf<NewDueDatePickedIn>(event, context.out), onDone: { actions: [assign({ out: ({ event }) => (event as unknown as Done).output, error: null }), () => say('line:controller-done', 'NewDueDatePicked', null), raise(({ event }) => ({ type: (event as unknown as Done).output.next ?? 'stay', ...dataOf((event as unknown as Done).output) }))] }, onError: { actions: assign({ error: ({ event }) => failed('NewDueDatePicked', (event as unknown as Failed).error) }) } },
      on: { dueDateSaved: 'EditSavedWithNewDueDate', dueDatePicked: { target: 'NewDueDatePicked', reenter: true } },
    },
    EditSavedWithNewDueDate: {
      meta: { says: "Edit saved with new due date", calls: "Edit task due date" },
      invoke: { src: 'EditSavedWithNewDueDate', input: ({ event, context }: { event: Ev; context: { out: unknown } }) => inOf<EditSavedWithNewDueDateIn>(event, context.out), onDone: { actions: [assign({ out: ({ event }) => (event as unknown as Done).output, error: null }), () => say('line:controller-done', 'EditSavedWithNewDueDate', null), raise(({ event }) => ({ type: (event as unknown as Done).output.next ?? 'stay', ...dataOf((event as unknown as Done).output) }))] }, onError: { actions: assign({ error: ({ event }) => failed('EditSavedWithNewDueDate', (event as unknown as Failed).error) }) } },
      on: { dueDateSaved: { target: 'EditSavedWithNewDueDate', reenter: true } },
    },
    DueDateClearedNoDueDate: {
      meta: { says: "Due date cleared, no due date", calls: "Edit task due date" },
      invoke: { src: 'DueDateClearedNoDueDate', input: ({ event, context }: { event: Ev; context: { out: unknown } }) => inOf<DueDateClearedNoDueDateIn>(event, context.out), onDone: { actions: [assign({ out: ({ event }) => (event as unknown as Done).output, error: null }), () => say('line:controller-done', 'DueDateClearedNoDueDate', null), raise(({ event }) => ({ type: (event as unknown as Done).output.next ?? 'stay', ...dataOf((event as unknown as Done).output) }))] }, onError: { actions: assign({ error: ({ event }) => failed('DueDateClearedNoDueDate', (event as unknown as Failed).error) }) } },
      on: { dueDateCleared: { target: 'DueDateClearedNoDueDate', reenter: true } },
    },
    InvalidDateRefusedOldDateKept: {
      meta: { says: "Invalid date refused, old date kept", calls: "Edit task due date" },
      invoke: { src: 'InvalidDateRefusedOldDateKept', input: ({ event, context }: { event: Ev; context: { out: unknown } }) => inOf<InvalidDateRefusedOldDateKeptIn>(event, context.out), onDone: { actions: [assign({ out: ({ event }) => (event as unknown as Done).output, error: null }), () => say('line:controller-done', 'InvalidDateRefusedOldDateKept', null), raise(({ event }) => ({ type: (event as unknown as Done).output.next ?? 'stay', ...dataOf((event as unknown as Done).output) }))] }, onError: { actions: assign({ error: ({ event }) => failed('InvalidDateRefusedOldDateKept', (event as unknown as Failed).error) }) } },
      on: { invalidDueDateEntered: { target: 'InvalidDateRefusedOldDateKept', reenter: true } },
    },
  },
});
