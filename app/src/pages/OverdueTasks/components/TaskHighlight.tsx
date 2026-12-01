import type { TaskRow } from "../viewModels.ts";

type TaskHighlightProps = Pick<TaskRow, "id" | "highlighted" | "highlightLabel">;

const overdueMarkId = (id: string) => `task-overdue-${id}`;

const highlightLabelId = (id: string) => `task-highlight-${id}`;

const OverdueMarker = ({ id, highlightLabel }: Pick<TaskRow, "id" | "highlightLabel">) => (
    <mark data-test-id={overdueMarkId(id)}>{highlightLabel}</mark>
);

const HighlightLabel = ({ id, highlightLabel }: Pick<TaskRow, "id" | "highlightLabel">) => (
    <output data-test-id={highlightLabelId(id)}>{highlightLabel}</output>
);

export const TaskHighlight = ({ id, highlighted, highlightLabel }: TaskHighlightProps) =>
    highlighted
        ? <OverdueMarker id={id} highlightLabel={highlightLabel} />
        : <HighlightLabel id={id} highlightLabel={highlightLabel} />;
