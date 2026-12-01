import type { DueDatePickedView } from "../pages/SetDueDate/viewModels.ts";
import type { EditTaskDueDateViewModel } from "../pages/EditTaskDueDate/viewModels.ts";

type DueDateFormFields = Partial<Pick<EditTaskDueDateViewModel, "dueDate" | "message" | "hasDueDate" | "hasMessage">> & Partial<Pick<DueDatePickedView, "fieldIsPicked" | "pickedDueDateText">>;

type DueDateFormEvents = {
  onDueDateChange?: (input: { value: string }) => void;
  onSave?: () => void;
  onClear?: () => void;
  onCancel?: () => void;
};

export type DueDateFormProps = DueDateFormFields & DueDateFormEvents;

const isEditMode = ({ hasMessage, onCancel }: DueDateFormProps) => hasMessage !== undefined || onCancel !== undefined;

const canClear = ({ hasDueDate, fieldIsPicked }: DueDateFormProps) => hasDueDate === true || fieldIsPicked === true;

const inputValue = ({ dueDate, pickedDueDateText }: DueDateFormProps) => pickedDueDateText ?? dueDate ?? "";

const submitForm = ({ event, onSave }: { event: { preventDefault: () => void }; onSave?: () => void }) => {
  event.preventDefault();
  onSave?.();
};

const changeValue = ({ event, onDueDateChange }: { event: { target: { value: string } }; onDueDateChange?: (input: { value: string }) => void }) => {
  onDueDateChange?.({ value: event.target.value });
};

const MessageLine = ({ message, hasMessage }: DueDateFormProps) =>
  hasMessage ? <p role="alert">{message}</p> : null;

const ClearButton = ({ onClear, label }: DueDateFormProps & { label: string }) =>
  <button type="button" data-test-id="clear-due-date-button" onClick={() => onClear?.()}>{label}</button>;

const SetDueDateFields = (props: DueDateFormProps) => (
  <>
    <label htmlFor="due-date">Due date</label>
    <input
      id="due-date"
      name="dueDate"
      type="date"
      value={inputValue(props)}
      data-test-id="due-date-input"
      onChange={(event) => changeValue({ event, onDueDateChange: props.onDueDateChange })}
    />
    <p data-test-id="picked-due-date">{props.pickedDueDateText}</p>
    <button type="submit" data-test-id="save-due-date-button">Save</button>
    {canClear(props) ? <ClearButton onClear={props.onClear} label="Clear date" /> : null}
  </>
);

const EditDueDateFields = (props: DueDateFormProps) => (
  <>
    <label>
      New due date
      <input
        type="date"
        data-test-id="new-due-date-input"
        value={inputValue(props)}
        onChange={(event) => changeValue({ event, onDueDateChange: props.onDueDateChange })}
      />
    </label>
    <button type="submit" data-test-id="save-due-date-button">Save</button>
    {canClear(props) ? <ClearButton onClear={props.onClear} label="Clear due date" /> : null}
    <button type="button" data-test-id="cancel-edit-button" onClick={() => props.onCancel?.()}>Cancel</button>
  </>
);

export const DueDateForm = (props: DueDateFormProps) => (
  <form data-test-id="due-date-form" onSubmit={(event) => submitForm({ event, onSave: props.onSave })}>
    <MessageLine message={props.message} hasMessage={props.hasMessage} />
    {isEditMode(props) ? <EditDueDateFields {...props} /> : <SetDueDateFields {...props} />}
  </form>
);
