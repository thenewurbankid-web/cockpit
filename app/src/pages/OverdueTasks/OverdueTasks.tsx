import { useMachine } from '@xstate/react'
import { overdueTasksWorkflow } from './workflow.ts'
import { toViewModel } from './viewModels.ts'
import type { TaskRow as OverdueRow } from './viewModels.ts'
import { TaskRow } from '../../components/TaskRow.tsx'
import { PageHeading } from '../../components/PageHeading.tsx'
import { TodayDate } from './components/TodayDate.tsx'

type ViewInput = Parameters<typeof toViewModel>[0]

const ignoreTaskAction = () => undefined

const toRowProps = ({ row }: { row: OverdueRow }) => ({
  ...row,
  dueDateText: row.dueText,
  priorityText: row.priority,
  done: false,
  checkboxLabel: `Mark ${row.text} done`,
  onToggleDone: ignoreTaskAction,
  onDelete: ignoreTaskAction,
})

export function OverdueTasks() {
  const [snapshot] = useMachine(overdueTasksWorkflow)
  const viewModel = toViewModel({
    state: snapshot.value,
    out: snapshot.context.out,
  } as ViewInput)

  return (
    <main data-test-id="overdue-tasks-page">
      <PageHeading title={viewModel.title} state={viewModel.state} />
      <TodayDate state={viewModel.state} />
      {viewModel.isEmpty ? (
        <p data-test-id="overdue-tasks-empty">No tasks</p>
      ) : (
        <section data-test-id="overdue-tasks-list">
          {viewModel.rows.map((row) => (
            <TaskRow key={row.id} {...toRowProps({ row })} />
          ))}
        </section>
      )}
    </main>
  )
}
