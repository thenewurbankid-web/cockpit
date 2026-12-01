import type { DueDatePickedView, EmptyDueDateFieldView, HighlightView, SetDueDateViewModel, TaskRowView } from "../viewModels.ts";

const isEmptyView = (view: SetDueDateViewModel): view is EmptyDueDateFieldView => "fieldIsEmpty" in view;

const isPickedView = (view: SetDueDateViewModel): view is DueDatePickedView => "fieldIsPicked" in view;

const isHighlightView = (view: SetDueDateViewModel): view is HighlightView => "highlighted" in view;

const isUndatedRow = (row: TaskRowView): boolean => row.dueDateText === "No due date";

const isSavedWithNoDate = (view: SetDueDateViewModel): boolean =>
    "taskRows" in view && !isHighlightView(view) && view.taskRows.some(isUndatedRow);

const stateNameOf = (view: SetDueDateViewModel): string => {
    if (isEmptyView(view)) {
        return view.fieldIsEmpty ? "Empty due date field" : "Due date field filled";
    }
    if (isPickedView(view)) {
        return "Due date picked";
    }
    if (isHighlightView(view)) {
        return view.highlighted ? "Overdue highlight shown" : "No highlight shown";
    }
    return view.taskRows.some(isUndatedRow) ? "Task saved with no date" : "Task saved with due date";
};

export function PageStateLabel(props: SetDueDateViewModel) {
    const name = stateNameOf(props);
    return (
        <p data-test-id="page-state">
            {isSavedWithNoDate(props)
                ? <span data-test-id="save-status">{name}</span>
                : <span data-test-id="state-name">{name}</span>}
        </p>
    );
}
