import type { ReactElement } from "react";

export type SaveAndCancelButtonsProps = {
    onSave: () => void;
    onCancel: () => void;
};

export function SaveAndCancelButtons({ onSave, onCancel }: SaveAndCancelButtonsProps): ReactElement {
    return (
        <>
            <span data-test-id="edit-task-save-button">
                <button type="submit" data-test-id="save-button" onClick={onSave}>Save</button>
            </span>
            <span data-test-id="edit-task-cancel-button">
                <button type="button" data-test-id="cancel-button" onClick={onCancel}>Cancel</button>
            </span>
        </>
    );
}
