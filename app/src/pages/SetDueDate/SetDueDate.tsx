import type { HighlightView, SetDueDateStateAndOut, SetDueDateViewModel, TaskRowView } from './viewModels.ts'

type OutRecord = Record<string, unknown>
type SnapshotInput = { snapshot: { value: unknown; context?: unknown } }
type SendEvent = { type: string }
type EmptyFieldBodyProps = { viewModel: SetDueDateViewModel; send: (event: SendEvent) => void }
type HighlightBodyProps = { viewModel: HighlightView }
type TaskRowsProps = { taskRows: TaskRowView[] }

const noop = (): void => {}

const emptyViewModel: SetDueDateViewModel = { fieldIsEmpty: true, taskRows: [] }

export function contextOf({ snapshot }: SnapshotInput): Record<string, unknown> {
  return typeof snapshot.context === 'object' && snapshot.context !== null
    ? (snapshot.context as Record<string, unknown>)
    : {}
}

export function outOf({ snapshot }: SnapshotInput): null | OutRecord {
  const out = contextOf({ snapshot }).out
  return typeof out === 'object' && out !== null ? (out as OutRecord) : null
}

export function stateAndOutOf({ snapshot }: SnapshotInput): SetDueDateStateAndOut {
  const state = typeof snapshot.value === 'string' ? snapshot.value : 'emptyDueDateField'
  return { state, out: outOf({ snapshot }) } as SetDueDateStateAndOut
}

export function TaskRows({ taskRows }: TaskRowsProps) {
  return (
    <ul data-test-id="task-rows">
      {taskRows.map((row) => (
        <li key={row.id} data-test-id="task-row" data-highlighted={String(row.highlighted)}>
          {row.text}
        </li>
      ))}
    </ul>
  )
}

export function EmptyFieldBody({ send }: EmptyFieldBodyProps) {
  return (
    <section data-test-id="empty-due-date-field">
      <button type="button" data-test-id="add-task-button" onClick={() => send({ type: 'taskSavedWithNoDate' })}>
        Add
      </button>
    </section>
  )
}

export function HighlightBody({ viewModel }: HighlightBodyProps) {
  return <section data-test-id="highlight-body" data-highlighted={String(viewModel.highlighted)} />
}

export function SetDueDate() {
  return (
    <main data-test-id="set-due-date-page">
      <EmptyFieldBody viewModel={emptyViewModel} send={noop} />
      <TaskRows taskRows={[]} />
    </main>
  )
}
