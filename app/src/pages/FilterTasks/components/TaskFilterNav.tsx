import type { FilterPressedView } from "../viewModels.ts";

export type TaskFilterNavProps = {
    filterPressed: FilterPressedView;
    onChooseOpen: () => void;
    onChooseDone: () => void;
    onChooseAll: () => void;
};

type FilterButtonProps = {
    testId: string;
    label: string;
    pressed: boolean;
    onPress: () => void;
};

const FilterButton = ({ testId, label, pressed, onPress }: FilterButtonProps) => (
    <button type="button" data-test-id={testId} aria-pressed={pressed} onClick={onPress}>
        {label}
    </button>
);

export const TaskFilterNav = ({ filterPressed, onChooseOpen, onChooseDone, onChooseAll }: TaskFilterNavProps) => (
    <nav aria-label="Task filter" data-test-id="filter-nav">
        <div data-test-id="filter-group">
            <FilterButton testId="filter-open" label="Open" pressed={filterPressed.open} onPress={onChooseOpen} />
            <FilterButton testId="filter-done" label="Done" pressed={filterPressed.done} onPress={onChooseDone} />
            <FilterButton testId="filter-all" label="All" pressed={filterPressed.all} onPress={onChooseAll} />
        </div>
    </nav>
);
