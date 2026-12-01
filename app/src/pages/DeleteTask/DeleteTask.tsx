import { useMachine } from '@xstate/react'
import { toViewModel } from './viewModels.ts'
import type { DeleteTaskStateName, TaskRow as TaskRowData } from './viewModels.ts'
import { deleteTaskWorkflow } from './workflow.ts'
import { PageTitle } from '../../components/PageTitle.tsx'
import { TaskRow } from '../../components/TaskRow.tsx'
import { StateLabel } from './components/StateLabel.tsx'
import { RemovalDate } from './components/RemovalDate.tsx'
import { RemainingTaskRow } from './components/RemainingTaskRow.tsx'

type ViewModelInput = Parameters<typeof toViewModel>[0]

const stateFrom = ({ value }: { value: unknown }): ViewModelInput['state'] =>
  value as ViewModelInput['state']

const outFrom = ({ out }: { out: unknown }): ViewModelInput['out'] =>
  out as ViewModelInput['out']

const isRemovedState = ({ state }: { state: DeleteTaskStateName }) =>
  state === 'OpenTaskRemovedFromList' || state === 'DoneTaskRemovedFromList'

const isOpenListState = ({ state }: { state: DeleteTaskStateName }) =>
  state === 'TaskListWithOpenTask'

const statusTextOf = ({ done }: { done: boolean }) => (done ? 'Done' : 'Open')

const dueDateTextOf = ({ dueDate }: { dueDate: string }) =>
  dueDate === '' ? 'No due date' : dueDate

const toRowProps = ({ row }: { row: TaskRowData }) => ({
  ...row,
  statusText: statusTextOf({ done: row.done }),
  dueDateText: dueDateTextOf({ dueDate: row.dueDate }),
  priorityText: row.priority,
  checkboxLabel: `Mark ${row.text} done`,
})

export function DeleteTask() {
  const [snapshot, send] = useMachine(deleteTaskWorkflow)
  const state = stateFrom({ value: snapshot.value })
  const viewModel = toViewModel({
    state,
    out: outFrom({ out: snapshot.context.out }),
  })
  const isRemoved = isRemovedState({ state })
  const isOpenList = isOpenListState({ state })

  const onToggleDone = ({ id }: { id: string; done: boolean }) =>
    send({ type: 'taskTicked', id })

  const onDelete = ({ id }: { id: string }) =>
    send({ type: isOpenList ? 'openTaskDeleted' : 'doneTaskDeleted', id })

  return (
    <main>
      <PageTitle title={viewModel.title} stateLabel={viewModel.stateLabel} />
      <StateLabel stateLabel={viewModel.stateLabel} />
      {isRemoved ? <RemovalDate stateLabel={viewModel.stateLabel} /> : null}
      {isRemoved
        ? viewModel.rows.map((row) => <RemainingTaskRow key={row.id} row={row} />)
        : viewModel.rows.map((row) => (
            <TaskRow
              key={row.id}
              {...toRowProps({ row })}
              onToggleDone={onToggleDone}
              onDelete={onDelete}
            />
          ))}
    </main>
  )
}
