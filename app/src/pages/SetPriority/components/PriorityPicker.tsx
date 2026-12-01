import type { PriorityOption, PriorityView } from '../viewModels.ts'

type Priority = PriorityOption['value']

type PriorityPickerProps = PriorityView & {
    onPick: (value: Priority) => void
}

export const PriorityPicker = (props: PriorityPickerProps) => {
    return (
        <form data-test-id="priority-form">
            <fieldset>
                <legend>Priority</legend>
                {props.options.map((option) => (
                    <label key={option.value}>
                        <input
                            type="radio"
                            name="priority"
                            value={option.value}
                            data-test-id={`priority-${option.value}`}
                            checked={option.checked}
                            onChange={() => props.onPick(option.value)}
                        />
                        {option.label}
                    </label>
                ))}
            </fieldset>
            <p>{props.priorityText}</p>
        </form>
    )
}
