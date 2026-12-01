import { toViewModel } from './viewModels.ts'

type ViewInput = Parameters<typeof toViewModel>[0]

const assertEqual = ({ actual, expected, label }: { actual: unknown; expected: unknown; label: string }) => {
  if (actual !== expected) {
    throw new Error(`${label}: expected ${String(expected)}, got ${String(actual)}`)
  }
}

const assertIsArray = ({ value, label }: { value: unknown; label: string }) => {
  if (!Array.isArray(value)) {
    throw new Error(`${label}: expected an array`)
  }
}

const states: ViewInput["state"][] = [
  'OverdueListOnOpen',
  'NewTaskWithDueDateListed',
  'NewTaskWithoutDueDateListed',
  'OverdueOpenTaskHighlighted',
  'DoneOrUndatedTaskNotHighlighted',
  'HighlightRemovedAfterDueDateMoved',
]

const checkStateView = ({ state }: { state: ViewInput["state"] }) => {
  const viewModel = toViewModel({ state, out: null } as ViewInput)
  assertEqual({ actual: viewModel.state, expected: state, label: 'state' })
  assertEqual({ actual: typeof viewModel.title, expected: 'string', label: 'title' })
  assertEqual({ actual: typeof viewModel.isEmpty, expected: 'boolean', label: 'isEmpty' })
  assertIsArray({ value: viewModel.rows, label: 'rows' })
}

export const runOverdueTasksChecks = () => {
  states.forEach((state) => checkStateView({ state }))
  return 'OverdueTasks checks passed'
}

runOverdueTasksChecks()
