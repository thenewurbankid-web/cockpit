import type { TaskRowView } from "../viewModels.ts";

export function TaskCard(props: TaskRowView) {
  return (
    <section data-test-id="task-card">
      <p data-test-id="task-id">{props.id}</p>
      <article data-test-id="task-item" id={props.id} data-highlighted={props.highlighted ? "true" : "false"}>
        <h2 data-test-id="task-text">{props.text}</h2>
        <p>Priority: <span data-test-id="task-priority">{props.priorityText}</span></p>
        <p>Status: <span data-test-id="task-done">{props.statusText}</span></p>
        <p>Due: <time data-test-id="task-due-date" dateTime={props.dueDateText}>{props.dueDateText}</time></p>
      </article>
    </section>
  );
}
