import type { HighlightView } from "../viewModels.ts";

export function OverdueHighlight(props: HighlightView) {
  return (
    <>
      {props.highlighted ? <mark data-test-id="overdue-highlight-task-2">Overdue</mark> : null}
      <p data-test-id="highlight-status">{props.highlighted ? "Overdue highlight shown" : "Highlight removed"}</p>
    </>
  );
}
