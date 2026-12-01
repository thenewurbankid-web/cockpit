import type { Filters } from "../viewModels.ts";

type ChooseView = (view: "all" | "open" | "done") => void;

export type TaskFilterProps = {
    filters: Filters;
    onChooseView: ChooseView;
};

export function TaskFilter(props: TaskFilterProps) {
    return (
        <div data-test-id="task-filter">
            <nav data-test-id="view-filter">
                <span data-test-id="filter-all">
                    <button
                        type="button"
                        data-test-id="view-filter-all"
                        onClick={() => props.onChooseView("all")}
                    >
                        <span data-test-id="view-all-button" aria-pressed={props.filters.all}>All</span>
                    </button>
                </span>
                <span data-test-id="filter-open">
                    <button
                        type="button"
                        data-test-id="view-filter-open"
                        onClick={() => props.onChooseView("open")}
                    >
                        <span data-test-id="view-open-button" aria-pressed={props.filters.open}>Open</span>
                    </button>
                </span>
                <span data-test-id="filter-done">
                    <button
                        type="button"
                        data-test-id="view-filter-done"
                        onClick={() => props.onChooseView("done")}
                    >
                        <span data-test-id="view-done-button" aria-pressed={props.filters.done}>Done</span>
                    </button>
                </span>
            </nav>
        </div>
    );
}
