import { useMachine } from '@xstate/react'
import { noPagesWorkflow } from './workflow.ts'
import { toViewModel } from './viewModels.ts'
import { NoPagesScreen } from './components/NoPagesScreen.tsx'

type ViewModelInput = Parameters<typeof toViewModel>[0]

const stateFrom = ({ value }: { value: unknown }): ViewModelInput['state'] => value as ViewModelInput['state']
const outFrom = ({ out }: { out: unknown }): ViewModelInput['out'] => out as ViewModelInput['out']

export function NoPages() {
  const [snapshot] = useMachine(noPagesWorkflow)
  const viewModel = toViewModel({
    state: stateFrom({ value: snapshot.value }),
    out: outFrom({ out: snapshot.context.out }),
  })
  return <NoPagesScreen {...viewModel} />
}
