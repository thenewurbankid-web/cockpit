import { useMachine } from '@xstate/react'
import { completeTasksWorkflow } from './workflow.ts'
import { toViewModel, type ViewModelInput } from './viewModels.ts'
import { PageTitle } from '../../components/PageTitle.tsx'
import { TaskFilter } from './components/TaskFilter.tsx'
import { TaskList } from '../../components/TaskList.tsx'

type View = 'all' | 'open' | 'done'
type TickInput = { id: string; checked: boolean }
type TickEventInput = { state: string; checked: boolean }
type ViewEventInput = { state: string; view: View }
type ChooseViewInput = { view: View }

const tickEventFor = ({ state, checked }: TickEventInput): string | null => {
  if (checked && state === 'AllViewListingTasks') return 'taskTickedDone'
  if (checked && state === 'OpenViewListingOpenTasks') return 'openTaskTickedDone'
  if (!checked && state === 'AllViewWithADoneTask') return 'doneTaskUntickedInAll'
  if (!checked && state === 'DoneViewListingDoneTasks') return 'doneTaskUntickedInDone'
  return null
}

const viewEventFor = ({ state, view }: ViewEventInput): string | null => {
  if (state !== 'AllViewListingTasks') return null
  if (view === 'open') return 'openViewChosen'
  if (view === 'done') return 'doneViewChosen'
  return null
}

const onTickTaskFor = ({ state, send }: { state: string; send: (event: { type: string; id: string }) => void }) =>
  ({ id, checked }: TickInput) => {
    const type = tickEventFor({ state, checked })
    if (type) send({ type, id })
  }

const onChooseViewFor = ({ state, send }: { state: string; send: (event: { type: string }) => void }) =>
  ({ view }: ChooseViewInput) => {
    const type = viewEventFor({ state, view })
    if (type) send({ type })
  }

export function CompleteTasks() {
  const [snapshot, send] = useMachine(completeTasksWorkflow)
  const state: string = snapshot.value
  const { title, view, filters, rows } = toViewModel({
    state,
    out: snapshot.context.out,
  } as ViewModelInput)

  const onTickTask = onTickTaskFor({ state, send })
  const onChooseView = (chosen: View) => onChooseViewFor({ state, send })({ view: chosen })

  return (
    <>
      <PageTitle title={title} />
      <TaskFilter filters={filters} onChooseView={onChooseView} />
      <TaskList rows={rows} view={view} onTickTask={onTickTask} />
    </>
  )
}
