import type { PriorityOption, PriorityView } from '../viewModels.ts'

type TaskListRowProps = PriorityView & {
  onPriorityPick: (value: PriorityOption['value']) => void
}

export const TaskListRow = ({ priorityText, options, onPriorityPick }: TaskListRowProps) => (
  <section data-test-id="task-list" aria-label="Tasks">
    <ul>
      <li data-test-id="task-item-task-2">
        <span data-test-id="task-text-task-2">{priorityText}</span>
        <time data-test-id="task-due-task-2" dateTime="">
          <span data-test-id="task-due-date-task-2" />
        </time>
        <span data-test-id="task-task-2" />
        <span data-test-id="task-status-task-2" />
        <span data-test-id="task-priority-task-2">{priorityText}</span>
        <fieldset>
          {options.map((option) => (
            <label key={option.value}>
              <input
                type="radio"
                name="task-priority-task-2"
                value={option.value}
                checked={option.checked}
                onChange={() => onPriorityPick(option.value)}
              />
              {option.label}
            </label>
          ))}
        </fieldset>
      </li>
      <li data-test-id="task-task-1">
        <span data-test-id="task-text-task-1" />
        <span data-test-id="task-status-task-1" />
        <span data-test-id="task-due-task-1" />
        <span data-test-id="task-priority-task-1" />
      </li>
      <li data-test-id="task-task-3">
        <span data-test-id="task-text-task-3" />
        <span data-test-id="task-status-task-3" />
        <span data-test-id="task-due-task-3" />
      </li>
    </ul>
  </section>
)
