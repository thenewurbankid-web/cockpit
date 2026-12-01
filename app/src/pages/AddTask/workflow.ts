import { assign, fromPromise, raise, setup } from 'xstate';
import type { EmptyTaskTextBoxIn, EmptyTaskTextBoxOut, TaskTextTypedInBoxIn, TaskTextTypedInBoxOut, NewOpenTaskInTaskListIn, NewOpenTaskInTaskListOut } from './controllers/models.ts';
import { handleEmptyTaskTextBox } from './controllers/handleEmptyTaskTextBox.ts';
import { handleTaskTextTypedInBox } from './controllers/handleTaskTextTypedInBox.ts';
import { handleNewOpenTaskInTaskList } from './controllers/handleNewOpenTaskInTaskList.ts';

// The contract is controllers/models.ts: a controller takes its state's In, { event: the event's name, data: what it carries },
// and gives its Out, { next, shows }. An event the page sends carries its fields as data; an event a controller's next raises
// carries that controller's shows. Either way the event also carries the shows of the state it leaves, under its own fields,
// so a page event reaches the next controller with what the page showed. The page's start arrives as 'start', with data {}.
type Ev = { type: string; [k: string]: unknown };
type Done = { output: { next?: string; shows?: unknown } };
type Failed = { error: unknown };
const machineId = 'addTask';
const dataOf = (output: Done['output'] | null | undefined): Record<string, unknown> => (output?.shows && typeof output.shows === 'object' ? output.shows as Record<string, unknown> : {});
const inOf = <In extends { event: string }>(event: Ev, out: unknown): In => { const { type, ...sent } = event; return (type === 'xstate.init' ? { event: 'start', data: {} } : { event: type, data: { ...dataOf(out as Done['output'] | null), ...sent } }) as unknown as In; };
// a controller called only with what its state's In lists; anything else is refused by name
const takes = <In extends { event: string }>(state: string, arrives: readonly string[], input: In): In => { if (!(arrives as readonly string[]).includes(input.event)) throw new Error(`${machineId}: the controller of ${state} got the event ${input.event}, which its In does not list (it takes ${arrives.join(', ')})`); return input; };
// a failing controller is said, never only kept in context.error: on the console, and to the page as a window event
const say = (kind: string, state: string, says: string | null): void => { const w = globalThis as unknown as { dispatchEvent?: (e: Event) => boolean }; if (typeof w.dispatchEvent === 'function' && typeof CustomEvent === 'function') w.dispatchEvent(new CustomEvent(kind, { detail: { workflow: machineId, state, says } })); };
const failed = (state: string, error: unknown): string => { const says = error instanceof Error ? error.message : String(error); console.error(`${machineId}: the controller of ${state} failed: ${says}`); say('line:controller-error', state, says); return says; };
const EmptyTaskTextBoxArrives = ['start'] as const satisfies readonly EmptyTaskTextBoxIn['event'][];
const TaskTextTypedInBoxArrives = ['taskTextTyped'] as const satisfies readonly TaskTextTypedInBoxIn['event'][];
const NewOpenTaskInTaskListArrives = ['taskAddedInOneStep', 'addTaskRequested'] as const satisfies readonly NewOpenTaskInTaskListIn['event'][];

export const addTaskWorkflow = setup({
  types: {} as { context: { out: unknown; error: string | null }; events: Ev },
  actors: { EmptyTaskTextBox: fromPromise<EmptyTaskTextBoxOut, EmptyTaskTextBoxIn>(({ input }) => handleEmptyTaskTextBox(takes<EmptyTaskTextBoxIn>('EmptyTaskTextBox', EmptyTaskTextBoxArrives, input))),
    TaskTextTypedInBox: fromPromise<TaskTextTypedInBoxOut, TaskTextTypedInBoxIn>(({ input }) => handleTaskTextTypedInBox(takes<TaskTextTypedInBoxIn>('TaskTextTypedInBox', TaskTextTypedInBoxArrives, input))),
    NewOpenTaskInTaskList: fromPromise<NewOpenTaskInTaskListOut, NewOpenTaskInTaskListIn>(({ input }) => handleNewOpenTaskInTaskList(takes<NewOpenTaskInTaskListIn>('NewOpenTaskInTaskList', NewOpenTaskInTaskListArrives, input))) },
}).createMachine({
  id: 'addTask', initial: 'EmptyTaskTextBox', context: { out: null, error: null },
  states: {
    EmptyTaskTextBox: {
      meta: { says: "Empty task text box", calls: null },
      invoke: { src: 'EmptyTaskTextBox', input: ({ event, context }: { event: Ev; context: { out: unknown } }) => inOf<EmptyTaskTextBoxIn>(event, context.out), onDone: { actions: [assign({ out: ({ event }) => (event as unknown as Done).output, error: null }), () => say('line:controller-done', 'EmptyTaskTextBox', null), raise(({ event }) => ({ type: (event as unknown as Done).output.next ?? 'stay', ...dataOf((event as unknown as Done).output) }))] }, onError: { actions: assign({ error: ({ event }) => failed('EmptyTaskTextBox', (event as unknown as Failed).error) }) } },
      on: { taskTextTyped: 'TaskTextTypedInBox', taskAddedInOneStep: 'NewOpenTaskInTaskList' },
    },
    TaskTextTypedInBox: {
      meta: { says: "Task text typed in box", calls: null },
      invoke: { src: 'TaskTextTypedInBox', input: ({ event, context }: { event: Ev; context: { out: unknown } }) => inOf<TaskTextTypedInBoxIn>(event, context.out), onDone: { actions: [assign({ out: ({ event }) => (event as unknown as Done).output, error: null }), () => say('line:controller-done', 'TaskTextTypedInBox', null), raise(({ event }) => ({ type: (event as unknown as Done).output.next ?? 'stay', ...dataOf((event as unknown as Done).output) }))] }, onError: { actions: assign({ error: ({ event }) => failed('TaskTextTypedInBox', (event as unknown as Failed).error) }) } },
      on: { addTaskRequested: 'NewOpenTaskInTaskList', taskTextTyped: { target: 'TaskTextTypedInBox', reenter: true } },
    },
    NewOpenTaskInTaskList: {
      meta: { says: "New open task in task list", calls: "Add task by typing and pressing Enter" },
      invoke: { src: 'NewOpenTaskInTaskList', input: ({ event, context }: { event: Ev; context: { out: unknown } }) => inOf<NewOpenTaskInTaskListIn>(event, context.out), onDone: { actions: [assign({ out: ({ event }) => (event as unknown as Done).output, error: null }), () => say('line:controller-done', 'NewOpenTaskInTaskList', null), raise(({ event }) => ({ type: (event as unknown as Done).output.next ?? 'stay', ...dataOf((event as unknown as Done).output) }))] }, onError: { actions: assign({ error: ({ event }) => failed('NewOpenTaskInTaskList', (event as unknown as Failed).error) }) } },
      on: { taskAddedInOneStep: { target: 'NewOpenTaskInTaskList', reenter: true }, addTaskRequested: { target: 'NewOpenTaskInTaskList', reenter: true } },
    },
  },
});
