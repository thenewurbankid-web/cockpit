import { useMachine } from '@xstate/react'
import { editTaskDueDateWorkflow } from './workflow.ts'
import { toViewModel } from './viewModels.ts'
import { DueDateForm } from '../../components/DueDateForm.tsx'
import { PageHeading } from '../../components/PageHeading.tsx'
import { StatusLine } from './components/StatusLine.tsx'
import { DueDateError } from './components/DueDateError.tsx'

type ViewModelInput = Parameters<typeof toViewModel>[0]

const stateFrom = ({ value }: { value: unknown }): ViewModelInput['state'] => value as ViewModelInput['state']

const outFrom = ({ out }: { out: unknown }): ViewModelInput['out'] => out as ViewModelInput['out']

export function EditTaskDueDate() {
  const [snapshot, send] = useMachine(editTaskDueDateWorkflow)
  const viewModel = toViewModel({
    state: stateFrom({ value: snapshot.value }),
    out: outFrom({ out: snapshot.context.out }),
  })
  const stateTestId = viewModel.state.replace(/([a-z])([A-Z])/g, '$1-$2').toLowerCase()

  return (
    <main data-test-id="edit-task-due-date-page">
      <PageHeading title="Edit Task Due Date" state={viewModel.state} />
      <section data-test-id={stateTestId}>
        <DueDateForm
          dueDate={viewModel.dueDate}
          message={viewModel.message}
          hasDueDate={viewModel.hasDueDate}
          hasMessage={viewModel.hasMessage}
          onDueDateChange={({ value }) => send({ type: 'dueDatePicked', value })}
          onSave={() => send({ type: 'dueDateSaved' })}
          onClear={() => send({ type: 'dueDateCleared' })}
        />
        <StatusLine
          state={viewModel.state}
          message={viewModel.message}
          hasMessage={viewModel.hasMessage}
        />
        <DueDateError
          state={viewModel.state}
          message={viewModel.message}
          hasMessage={viewModel.hasMessage}
        />
      </section>
    </main>
  )
}
