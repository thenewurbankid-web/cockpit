import type { TaskRow } from '../viewModels.ts'

export function RemovedTaskCard({ id, text, dueDate, priority, done }: TaskRow) {
  return (
    <section data-test-id="removed-task">
      <h2>Removed task</h2>
      <dl>
        <dt>Id</dt>
        <dd data-test-id="task-id">
          <span data-test-id="removed-task-id">{id}</span>
        </dd>
        <dt>Text</dt>
        <dd data-test-id="task-text">
          <span data-test-id="removed-task-text">{text}</span>
        </dd>
        <dt>Due date</dt>
        <dd data-test-id="task-due-date">
          <span data-test-id="removed-task-due">{dueDate ? dueDate : 'No due date'}</span>
        </dd>
        <dt>Priority</dt>
        <dd data-test-id="task-priority">
          <span data-test-id="removed-task-priority">{priority}</span>
        </dd>
        <dt>Done</dt>
        <dd data-test-id="task-done">{String(done)}</dd>
      </dl>
    </section>
  )
}
