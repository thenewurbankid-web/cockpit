import { SetPriority } from './SetPriority.tsx'
import type { PriorityOption } from './viewModels.ts'

type Priority = PriorityOption['value']

const eventByPriority: Record<Priority, string> = {
  low: 'lowPriorityPicked',
  normal: 'priorityLeftAtDefault',
  high: 'highPriorityPicked',
}

export { SetPriority, eventByPriority }
