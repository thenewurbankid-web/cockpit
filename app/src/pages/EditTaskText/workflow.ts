import { assign, fromPromise, raise, setup } from 'xstate';
import type { EditFormShowingCurrentTaskTextIn, EditFormShowingCurrentTaskTextOut, EditedTextEnteredUnsavedIn, EditedTextEnteredUnsavedOut, EmptyTextBlockedWithTextRequiredMessageIn, EmptyTextBlockedWithTextRequiredMessageOut, SavedTaskShowingNewTextIn, SavedTaskShowingNewTextOut, EditCancelledOriginalTextKeptIn, EditCancelledOriginalTextKeptOut } from './controllers/models.ts';
import { handleEditFormShowingCurrentTaskText } from './controllers/handleEditFormShowingCurrentTaskText.ts';
import { handleEditedTextEnteredUnsaved } from './controllers/handleEditedTextEnteredUnsaved.ts';
import { handleEmptyTextBlockedWithTextRequiredMessage } from './controllers/handleEmptyTextBlockedWithTextRequiredMessage.ts';
import { handleSavedTaskShowingNewText } from './controllers/handleSavedTaskShowingNewText.ts';
import { handleEditCancelledOriginalTextKept } from './controllers/handleEditCancelledOriginalTextKept.ts';

// The contract is controllers/models.ts: a controller takes its state's In, { event: the event's name, data: what it carries },
// and gives its Out, { next, shows }. An event the page sends carries its fields as data; an event a controller's next raises
// carries that controller's shows. Either way the event also carries the shows of the state it leaves, under its own fields,
// so a page event reaches the next controller with what the page showed. The page's start arrives as 'start', with data {}.
type Ev = { type: string; [k: string]: unknown };
type Done = { output: { next?: string; shows?: unknown } };
type Failed = { error: unknown };
const machineId = 'editTaskText';
const dataOf = (output: Done['output'] | null | undefined): Record<string, unknown> => (output?.shows && typeof output.shows === 'object' ? output.shows as Record<string, unknown> : {});
const inOf = <In extends { event: string }>(event: Ev, out: unknown): In => { const { type, ...sent } = event; return (type === 'xstate.init' ? { event: 'start', data: {} } : { event: type, data: { ...dataOf(out as Done['output'] | null), ...sent } }) as unknown as In; };
// a controller called only with what its state's In lists; anything else is refused by name
const takes = <In extends { event: string }>(state: string, arrives: readonly string[], input: In): In => { if (!(arrives as readonly string[]).includes(input.event)) throw new Error(`${machineId}: the controller of ${state} got the event ${input.event}, which its In does not list (it takes ${arrives.join(', ')})`); return input; };
// a failing controller is said, never only kept in context.error: on the console, and to the page as a window event
const say = (kind: string, state: string, says: string | null): void => { const w = globalThis as unknown as { dispatchEvent?: (e: Event) => boolean }; if (typeof w.dispatchEvent === 'function' && typeof CustomEvent === 'function') w.dispatchEvent(new CustomEvent(kind, { detail: { workflow: machineId, state, says } })); };
const failed = (state: string, error: unknown): string => { const says = error instanceof Error ? error.message : String(error); console.error(`${machineId}: the controller of ${state} failed: ${says}`); say('line:controller-error', state, says); return says; };
const EditFormShowingCurrentTaskTextArrives = ['start'] as const satisfies readonly EditFormShowingCurrentTaskTextIn['event'][];
const EditedTextEnteredUnsavedArrives = ['editTextTyped'] as const satisfies readonly EditedTextEnteredUnsavedIn['event'][];
const EmptyTextBlockedWithTextRequiredMessageArrives = ['emptyTextSubmitted'] as const satisfies readonly EmptyTextBlockedWithTextRequiredMessageIn['event'][];
const SavedTaskShowingNewTextArrives = ['editTextSavedDirectly', 'editTextSaved'] as const satisfies readonly SavedTaskShowingNewTextIn['event'][];
const EditCancelledOriginalTextKeptArrives = ['editTextCancelled'] as const satisfies readonly EditCancelledOriginalTextKeptIn['event'][];

export const editTaskTextWorkflow = setup({
  types: {} as { context: { out: unknown; error: string | null }; events: Ev },
  actors: { EditFormShowingCurrentTaskText: fromPromise<EditFormShowingCurrentTaskTextOut, EditFormShowingCurrentTaskTextIn>(({ input }) => handleEditFormShowingCurrentTaskText(takes<EditFormShowingCurrentTaskTextIn>('EditFormShowingCurrentTaskText', EditFormShowingCurrentTaskTextArrives, input))),
    EditedTextEnteredUnsaved: fromPromise<EditedTextEnteredUnsavedOut, EditedTextEnteredUnsavedIn>(({ input }) => handleEditedTextEnteredUnsaved(takes<EditedTextEnteredUnsavedIn>('EditedTextEnteredUnsaved', EditedTextEnteredUnsavedArrives, input))),
    EmptyTextBlockedWithTextRequiredMessage: fromPromise<EmptyTextBlockedWithTextRequiredMessageOut, EmptyTextBlockedWithTextRequiredMessageIn>(({ input }) => handleEmptyTextBlockedWithTextRequiredMessage(takes<EmptyTextBlockedWithTextRequiredMessageIn>('EmptyTextBlockedWithTextRequiredMessage', EmptyTextBlockedWithTextRequiredMessageArrives, input))),
    SavedTaskShowingNewText: fromPromise<SavedTaskShowingNewTextOut, SavedTaskShowingNewTextIn>(({ input }) => handleSavedTaskShowingNewText(takes<SavedTaskShowingNewTextIn>('SavedTaskShowingNewText', SavedTaskShowingNewTextArrives, input))),
    EditCancelledOriginalTextKept: fromPromise<EditCancelledOriginalTextKeptOut, EditCancelledOriginalTextKeptIn>(({ input }) => handleEditCancelledOriginalTextKept(takes<EditCancelledOriginalTextKeptIn>('EditCancelledOriginalTextKept', EditCancelledOriginalTextKeptArrives, input))) },
}).createMachine({
  id: 'editTaskText', initial: 'EditFormShowingCurrentTaskText', context: { out: null, error: null },
  states: {
    EditFormShowingCurrentTaskText: {
      meta: { says: "Edit form showing current task text", calls: null },
      invoke: { src: 'EditFormShowingCurrentTaskText', input: ({ event, context }: { event: Ev; context: { out: unknown } }) => inOf<EditFormShowingCurrentTaskTextIn>(event, context.out), onDone: { actions: [assign({ out: ({ event }) => (event as unknown as Done).output, error: null }), () => say('line:controller-done', 'EditFormShowingCurrentTaskText', null), raise(({ event }) => ({ type: (event as unknown as Done).output.next ?? 'stay', ...dataOf((event as unknown as Done).output) }))] }, onError: { actions: assign({ error: ({ event }) => failed('EditFormShowingCurrentTaskText', (event as unknown as Failed).error) }) } },
      on: { editTextTyped: 'EditedTextEnteredUnsaved', emptyTextSubmitted: 'EmptyTextBlockedWithTextRequiredMessage', editTextSavedDirectly: 'SavedTaskShowingNewText' },
    },
    EditedTextEnteredUnsaved: {
      meta: { says: "Edited text entered, unsaved", calls: null },
      invoke: { src: 'EditedTextEnteredUnsaved', input: ({ event, context }: { event: Ev; context: { out: unknown } }) => inOf<EditedTextEnteredUnsavedIn>(event, context.out), onDone: { actions: [assign({ out: ({ event }) => (event as unknown as Done).output, error: null }), () => say('line:controller-done', 'EditedTextEnteredUnsaved', null), raise(({ event }) => ({ type: (event as unknown as Done).output.next ?? 'stay', ...dataOf((event as unknown as Done).output) }))] }, onError: { actions: assign({ error: ({ event }) => failed('EditedTextEnteredUnsaved', (event as unknown as Failed).error) }) } },
      on: { editTextSaved: 'SavedTaskShowingNewText', editTextCancelled: 'EditCancelledOriginalTextKept', editTextTyped: { target: 'EditedTextEnteredUnsaved', reenter: true } },
    },
    EmptyTextBlockedWithTextRequiredMessage: {
      meta: { says: "Empty text blocked with text required message", calls: null },
      invoke: { src: 'EmptyTextBlockedWithTextRequiredMessage', input: ({ event, context }: { event: Ev; context: { out: unknown } }) => inOf<EmptyTextBlockedWithTextRequiredMessageIn>(event, context.out), onDone: { actions: [assign({ out: ({ event }) => (event as unknown as Done).output, error: null }), () => say('line:controller-done', 'EmptyTextBlockedWithTextRequiredMessage', null), raise(({ event }) => ({ type: (event as unknown as Done).output.next ?? 'stay', ...dataOf((event as unknown as Done).output) }))] }, onError: { actions: assign({ error: ({ event }) => failed('EmptyTextBlockedWithTextRequiredMessage', (event as unknown as Failed).error) }) } },
      on: { emptyTextSubmitted: { target: 'EmptyTextBlockedWithTextRequiredMessage', reenter: true } },
    },
    SavedTaskShowingNewText: {
      meta: { says: "Saved task showing new text", calls: "Edit task text" },
      invoke: { src: 'SavedTaskShowingNewText', input: ({ event, context }: { event: Ev; context: { out: unknown } }) => inOf<SavedTaskShowingNewTextIn>(event, context.out), onDone: { actions: [assign({ out: ({ event }) => (event as unknown as Done).output, error: null }), () => say('line:controller-done', 'SavedTaskShowingNewText', null), raise(({ event }) => ({ type: (event as unknown as Done).output.next ?? 'stay', ...dataOf((event as unknown as Done).output) }))] }, onError: { actions: assign({ error: ({ event }) => failed('SavedTaskShowingNewText', (event as unknown as Failed).error) }) } },
      on: { editTextSavedDirectly: { target: 'SavedTaskShowingNewText', reenter: true }, editTextSaved: { target: 'SavedTaskShowingNewText', reenter: true } },
    },
    EditCancelledOriginalTextKept: {
      meta: { says: "Edit cancelled, original text kept", calls: "Edit task text" },
      invoke: { src: 'EditCancelledOriginalTextKept', input: ({ event, context }: { event: Ev; context: { out: unknown } }) => inOf<EditCancelledOriginalTextKeptIn>(event, context.out), onDone: { actions: [assign({ out: ({ event }) => (event as unknown as Done).output, error: null }), () => say('line:controller-done', 'EditCancelledOriginalTextKept', null), raise(({ event }) => ({ type: (event as unknown as Done).output.next ?? 'stay', ...dataOf((event as unknown as Done).output) }))] }, onError: { actions: assign({ error: ({ event }) => failed('EditCancelledOriginalTextKept', (event as unknown as Failed).error) }) } },
      on: { editTextCancelled: { target: 'EditCancelledOriginalTextKept', reenter: true } },
    },
  },
});
