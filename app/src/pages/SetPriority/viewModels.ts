import type { setPriorityStateNames } from "./controllers/models.ts";
import type {
    HighPriorityPickedOut,
    LowPriorityPickedOut,
    NormalSelectedByDefaultOut,
    PickedPriorityShownOnTaskOut,
    SavedPriorityRestoredAfterReopenOut,
} from "./controllers/models.ts";
import type { Priority } from "../../services/tasks.ts";

type SetPriorityStateName = (typeof setPriorityStateNames)[number];

type SetPriorityOut =
    | NormalSelectedByDefaultOut
    | LowPriorityPickedOut
    | HighPriorityPickedOut
    | PickedPriorityShownOnTaskOut
    | SavedPriorityRestoredAfterReopenOut;

type ShowsOut = {
    next?: string;
    shows?: { priority?: Priority };
} | null;

const priorityValues = ["low", "normal", "high"] as const;

export type PriorityOption = {
    value: Priority;
    label: string;
    checked: boolean;
};

export type PriorityView = {
    priorityText: string;
    options: PriorityOption[];
};

export type NormalSelectedByDefaultViewModel = PriorityView & {
    leftAtDefault: boolean;
};

export type LowPriorityPickedViewModel = PriorityView & {
    restoredAfterReopen: boolean;
};

export type HighPriorityPickedViewModel = PriorityView & {
    pickedShownOnTask: boolean;
};

export type PickedPriorityShownOnTaskViewModel = PriorityView;

export type SavedPriorityRestoredAfterReopenViewModel = PriorityView & {
    restored: boolean;
};

export type SetPriorityViewModel =
    | NormalSelectedByDefaultViewModel
    | LowPriorityPickedViewModel
    | HighPriorityPickedViewModel
    | PickedPriorityShownOnTaskViewModel
    | SavedPriorityRestoredAfterReopenViewModel;

const labelOf = ({ value }: { value: Priority }): string =>
    value.charAt(0).toUpperCase() + value.slice(1);

const toPriorityView = ({ priority }: { priority: Priority | undefined }): PriorityView => ({
    priorityText: priority ? `Priority: ${priority}` : "",
    options: priority
        ? priorityValues.map((value) => ({
            value,
            label: labelOf({ value }),
            checked: value === priority,
        }))
        : [],
});

const toNormalSelectedByDefault = ({ out }: { out: ShowsOut }): NormalSelectedByDefaultViewModel => ({
    ...toPriorityView({ priority: out?.shows?.priority }),
    leftAtDefault: out?.next === "priorityLeftAtDefault",
});

const toLowPriorityPicked = ({ out }: { out: ShowsOut }): LowPriorityPickedViewModel => ({
    ...toPriorityView({ priority: out?.shows?.priority }),
    restoredAfterReopen: out?.next === "priorityRestoredAfterReopen",
});

const toHighPriorityPicked = ({ out }: { out: ShowsOut }): HighPriorityPickedViewModel => ({
    ...toPriorityView({ priority: out?.shows?.priority }),
    pickedShownOnTask: out?.next === "pickedPriorityShown",
});

const toPickedPriorityShownOnTask = ({ out }: { out: ShowsOut }): PickedPriorityShownOnTaskViewModel =>
    toPriorityView({ priority: out?.shows?.priority });

const toSavedPriorityRestoredAfterReopen = ({ out }: { out: ShowsOut }): SavedPriorityRestoredAfterReopenViewModel => ({
    ...toPriorityView({ priority: out?.shows?.priority }),
    restored: Boolean(out?.shows?.priority),
});

const viewModelByState: Record<
    SetPriorityStateName,
    ({ out }: { out: ShowsOut }) => SetPriorityViewModel
> = {
    NormalSelectedByDefault: toNormalSelectedByDefault,
    LowPriorityPicked: toLowPriorityPicked,
    HighPriorityPicked: toHighPriorityPicked,
    PickedPriorityShownOnTask: toPickedPriorityShownOnTask,
    SavedPriorityRestoredAfterReopen: toSavedPriorityRestoredAfterReopen,
};

export const toViewModel = ({
    state,
    out,
}: {
    state: SetPriorityStateName;
    out: SetPriorityOut | null;
}): SetPriorityViewModel => viewModelByState[state]({ out });
