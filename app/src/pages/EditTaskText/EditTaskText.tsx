import { useMachine } from '@xstate/react'
import { editTaskTextWorkflow } from './workflow.ts'
import { toViewModel } from './viewModels.ts'
import type { EditTaskTextStateInput, EditTaskTextViewModel } from './viewModels.ts'
import { EditTaskForm } from './components/EditTaskForm.tsx'
import { TaskListItem } from './components/TaskListItem.tsx'
import { PageHeading } from '../../components/PageHeading.tsx'

const settledStates = ['SavedTaskShowingNewText', 'EditCancelledOriginalTextKept']

export function EditTaskText() {
  const [snapshot, send] = useMachine(editTaskTextWorkflow)
  const viewModel: EditTaskTextViewModel = toViewModel({
    state: snapshot.value,
    out: snapshot.context.out,
  } as EditTaskTextStateInput)

  const handleTextChange = ({ text }: { text: string }) => send({ type: 'editTextTyped', text })

  const handleSave = ({ taskId }: { taskId: string }) =>
    send({
      type: viewModel.state === 'EditedTextEnteredUnsaved' ? 'editTextSaved' : 'editTextSavedDirectly',
      taskId,
    })

  const handleCancel = ({ taskId }: { taskId: string }) => send({ type: 'editTextCancelled', taskId })

  return (
    <main>
      <PageHeading title="Edit task text" state={viewModel.state} />
      {settledStates.includes(viewModel.state) ? (
        <TaskListItem {...viewModel} />
      ) : (
        <EditTaskForm
          {...viewModel}
          onTextChange={handleTextChange}
          onSave={handleSave}
          onCancel={handleCancel}
        />
      )}
    </main>
  )
}
