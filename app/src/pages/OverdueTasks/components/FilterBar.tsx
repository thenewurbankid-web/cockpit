type FilterChoice = "all" | "open" | "done";

type FilterBarProps = {
    filter: FilterChoice;
    onChooseAll: () => void;
    onChooseOpen: () => void;
    onChooseDone: () => void;
};

export const FilterBar = (props: FilterBarProps) => {
    return (
        <nav data-test-id="filter-bar">
            <div data-test-id="task-filter">
                <button
                    type="button"
                    data-test-id="filter-all"
                    aria-pressed={props.filter === "all"}
                    onClick={props.onChooseAll}
                >
                    All
                </button>
                <button
                    type="button"
                    data-test-id="filter-open"
                    aria-pressed={props.filter === "open"}
                    onClick={props.onChooseOpen}
                >
                    Open
                </button>
                <button
                    type="button"
                    data-test-id="filter-done"
                    aria-pressed={props.filter === "done"}
                    onClick={props.onChooseDone}
                >
                    Done
                </button>
            </div>
        </nav>
    );
};
