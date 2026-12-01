import { useMachine } from '@xstate/react'
import { addTaskWorkflow } from './workflow.ts'
import { toViewModel } from './viewModels.ts'
import type { EmptyTaskTextBoxViewModel, NewOpenTaskInTaskListViewModel, TaskTextTypedInBoxViewModel, ToViewModelIn } from './viewModels.ts'
import { PageHeader } from './components/PageHeader.tsx'
import { TaskTextForm } from './components/TaskTextForm.tsx'
import { DraftNote } from './components/DraftNote.tsx'
import { TaskListSection } from '../../components/TaskListSection.tsx'

const noToggle = () => undefined

function addSubmitEvent({ state, text }: { state: string; text: string }) {
  return state === 'EmptyTaskTextBox' ? { type: 'taskAddedInOneStep', text } : { type: 'addTaskRequested', text }
}

export function AddTask() {
  const [snapshot, send] = useMachine(addTaskWorkflow)
  const state = String(snapshot.value)
  const viewModel = toViewModel({ state, out: snapshot.context.out } as ToViewModelIn)
  const boxText = (viewModel as { boxText: string }).boxText
  const onTextChange = ({ text }: { text: string }) => send({ type: 'taskTextTyped', text })
  const onAddSubmit = ({ text }: { text: string }) => send(addSubmitEvent({ state, text }))

  return (
    <main>
      {state === 'EmptyTaskTextBox' && <PageHeader pageTitle={(viewModel as EmptyTaskTextBoxViewModel).pageTitle} />}
      <TaskTextForm boxText={boxText} onTextChange={onTextChange} onAddSubmit={onAddSubmit} />
      {state === 'TaskTextTypedInBox' && <DraftNote draftNote={(viewModel as TaskTextTypedInBoxViewModel).draftNote} />}
      {state === 'NewOpenTaskInTaskList' && <TaskListSection taskRows={(viewModel as NewOpenTaskInTaskListViewModel).taskRows} onToggleDone={noToggle} />}
    </main>
  )
}
