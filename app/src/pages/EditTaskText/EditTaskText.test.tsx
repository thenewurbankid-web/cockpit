import { createActor } from 'xstate'
import { editTaskTextWorkflow } from './workflow.ts'
import { toViewModel } from './viewModels.ts'
import { EditTaskText } from './EditTaskText.tsx'

function expectEqual({ actual, expected }: { actual: unknown; expected: unknown }) {
  if (actual !== expected) throw new Error(`expected ${String(expected)} got ${String(actual)}`)
}

function checksPageComponentIsFunction() {
  expectEqual({ actual: typeof EditTaskText, expected: 'function' })
}

function checksWorkflowStartsWithViewModel() {
  const actor = createActor(editTaskTextWorkflow)
  actor.start()
  const snapshot = actor.getSnapshot()
  const viewModel = toViewModel({ state: snapshot.value, out: snapshot.context.out } as never)
  expectEqual({ actual: typeof viewModel.state, expected: 'string' })
  actor.stop()
}

checksPageComponentIsFunction()
checksWorkflowStartsWithViewModel()
