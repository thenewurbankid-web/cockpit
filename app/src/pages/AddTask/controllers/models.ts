import type { Priority, Task } from '../../../services/tasks.ts'

type TaskDraft = { text: string; dueDate: string | null; priority: Priority }

export type EmptyTaskTextBoxIn = { event: 'start'; data: {} }
export type EmptyTaskTextBoxOut = { next: 'taskTextTyped' | 'taskAddedInOneStep' | 'stay'; shows: TaskDraft }

export type TaskTextTypedInBoxIn = { event: 'taskTextTyped'; data: TaskDraft }
export type TaskTextTypedInBoxOut = { next: 'addTaskRequested' | 'stay'; shows: TaskDraft }

export type NewOpenTaskInTaskListIn =
  | { event: 'taskAddedInOneStep'; data: TaskDraft }
  | { event: 'addTaskRequested'; data: TaskDraft }
export type NewOpenTaskInTaskListOut = { next: 'stay'; shows: { task: Task } }

export const addTaskStates = ['EmptyTaskTextBox', 'TaskTextTypedInBox', 'NewOpenTaskInTaskList'] as const
