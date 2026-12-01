import { useMachine } from '@xstate/react'
import { filterTasksWorkflow } from './workflow.ts'
import { toViewModel } from './viewModels.ts'
import type { FilterTasksViewModelInput } from './viewModels.ts'
import { FilterTasksPageFrame } from './components/FilterTasksPageFrame.tsx'
import { TaskFilterNav } from './components/TaskFilterNav.tsx'

export function FilterTasks() {
  const [snapshot, send] = useMachine(filterTasksWorkflow)
  const viewModel = toViewModel(inputOf({ snapshot }))

  return (
    <>
      <FilterTasksPageFrame {...viewModel} />
      <TaskFilterNav
        filterPressed={viewModel.filterPressed}
        onChooseOpen={chooseOpen({ send })}
        onChooseDone={chooseDone({ send })}
        onChooseAll={chooseAll({ send })}
      />
    </>
  )
}

function inputOf({ snapshot }: { snapshot: { value: unknown; context: { out: unknown } } }): FilterTasksViewModelInput {
  return { state: snapshot.value, out: snapshot.context.out } as FilterTasksViewModelInput
}

function chooseOpen({ send }: { send: (event: { type: string }) => void }) {
  return () => send({ type: 'openFilterChosen' })
}

function chooseDone({ send }: { send: (event: { type: string }) => void }) {
  return () => send({ type: 'doneFilterChosen' })
}

function chooseAll({ send }: { send: (event: { type: string }) => void }) {
  return () => send({ type: 'allFilterChosen' })
}
