import type { PriorityView } from "../viewModels.ts";

type PriorityValue = PriorityView["options"][number]["value"];

type PriorityReadoutProps = PriorityView & {
    onPriorityPick: (value: PriorityValue) => void;
};

const handlePriorityChange = ({
    value,
    onPriorityPick,
}: {
    value: string;
    onPriorityPick: (value: PriorityValue) => void;
}) => onPriorityPick(value as PriorityValue);

export const PriorityReadout = ({ priorityText, options, onPriorityPick }: PriorityReadoutProps) => (
    <section>
        <p data-test-id="priority-shown">{priorityText}</p>
        <fieldset>
            <legend>Priority</legend>
            {options.map((option) => (
                <label key={option.value}>
                    <input
                        type="radio"
                        name="priority"
                        value={option.value}
                        checked={option.checked}
                        data-test-id={`priority-${option.value}`}
                        onChange={(event) =>
                            handlePriorityChange({
                                value: event.currentTarget.value,
                                onPriorityPick,
                            })
                        }
                    />
                    {option.label}
                </label>
            ))}
        </fieldset>
    </section>
);
