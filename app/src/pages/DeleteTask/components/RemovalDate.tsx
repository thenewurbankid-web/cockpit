import type { DeleteTaskViewModel } from "../viewModels.ts";

type RemovalDateProps = {
    stateLabel: DeleteTaskViewModel["stateLabel"];
};

const toIsoDate = ({ date }: { date: Date }) => date.toISOString().slice(0, 10);

const isOpenRemoval = ({ stateLabel }: RemovalDateProps) => stateLabel === "Open task removed from list";

const isDoneRemoval = ({ stateLabel }: RemovalDateProps) => stateLabel === "Done task removed from list";

export function RemovalDate({ stateLabel }: RemovalDateProps) {
    const day = toIsoDate({ date: new Date() });
    if (isOpenRemoval({ stateLabel })) {
        return (
            <p>
                Removed on <time data-test-id="removed-on" dateTime={day}>{day}</time>
            </p>
        );
    }
    if (isDoneRemoval({ stateLabel })) {
        return (
            <p>
                Today is <time data-test-id="today" dateTime={day}>{day}</time>
            </p>
        );
    }
    return null;
}
