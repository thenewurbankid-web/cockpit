import { useMachine } from '@xstate/react'
import { PageHeading } from '../../components/PageHeading.tsx'
import { setPriorityWorkflow } from './workflow.ts'
import { toViewModel } from './viewModels.ts'
import { PriorityPicker } from './components/PriorityPicker.tsx'
import { PriorityReadout } from './components/PriorityReadout.tsx'

type SetPriorityInput = Parameters<typeof toViewModel>[0]
type PriorityValue = Parameters<typeof PriorityPicker>[0]['onPick'] extends (value: infer V) => void ? V : never

const eventForPick = ({ value }: { value: PriorityValue }) => {
  if (value === 'low') return { type: 'lowPriorityPicked' }
  if (value === 'high') return { type: 'highPriorityPicked' }
  return { type: 'priorityLeftAtDefault' }
}

const inputOf = ({ snapshot }: { snapshot: { value: unknown; context: { out: unknown } } }): SetPriorityInput => {
  return { state: snapshot.value, out: snapshot.context.out } as SetPriorityInput
}

export function SetPriority() {
  const [snapshot, send] = useMachine(setPriorityWorkflow)
  const viewModel = toViewModel(inputOf({ snapshot }))
  const onPriorityPick = (value: PriorityValue) => send(eventForPick({ value }))

  return (
    <main data-test-id="set-priority-page">
      <PageHeading title="Set Priority" state={String(snapshot.value)} />
      <div data-test-id="set-priority-picker">
        <PriorityPicker {...viewModel} onPick={onPriorityPick} />
      </div>
      <div data-test-id="set-priority-readout">
        <PriorityReadout {...viewModel} onPriorityPick={onPriorityPick} />
      </div>
    </main>
  )
}
