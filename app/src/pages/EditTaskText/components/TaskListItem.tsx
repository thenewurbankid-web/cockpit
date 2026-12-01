import type { EditTaskTextViewModel } from "../viewModels.ts";

export function TaskListItem(props: EditTaskTextViewModel) {
  return (
    <article data-test-id="task-item" data-task-id={props.taskId}>
      <h2 data-test-id="task-text">{props.text}</h2>
      {props.showsMessage ? <p>{props.message}</p> : null}
    </article>
  );
}
