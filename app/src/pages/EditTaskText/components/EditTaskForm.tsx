import { useState } from 'react';
import type { EditTaskTextViewModel } from "../viewModels.ts";

type EditTaskFormProps = EditTaskTextViewModel & {
  onTextChange: (input: { text: string }) => void;
  onSave: (input: { taskId: string }) => void;
  onCancel: (input: { taskId: string }) => void;
};

const renderMessage = ({ showsMessage, message }: Pick<EditTaskFormProps, "showsMessage" | "message">) =>
  showsMessage && message !== null ? (
    <p id="text-error" role="alert" data-test-id="text-required-message">{message}</p>
  ) : null;

const useDraftText = ({ text }: { text: string }) => useState(text);

export const EditTaskForm = ({ taskId, text, message, showsMessage, onTextChange, onSave, onCancel }: EditTaskFormProps) => {
  const [draftText, setDraftText] = useDraftText({ text });
  return (
    <div data-test-id={`edit-task-form-${taskId}`}>
      <form
        data-test-id="edit-task-form"
        onSubmit={(event) => {
          event.preventDefault();
          onSave({ taskId });
          setDraftText('');
        }}
      >
        <p>
          Task <span data-test-id="task-id">{taskId}</span>
        </p>
        <label htmlFor="edit-text">Text</label>
        <input
          id="edit-text"
          type="text"
          name="text"
          value={draftText}
          required
          aria-invalid={showsMessage}
          aria-describedby="text-error"
          onChange={(event) => {
            setDraftText(event.target.value);
            onTextChange({ text: event.target.value });
          }}
          data-test-id="edit-text-input"
        />
        {renderMessage({ showsMessage, message })}
        <button type="submit" data-test-id="save-button">Save</button>
        <button type="button" data-test-id="cancel-button" onClick={() => onCancel({ taskId })}>Cancel</button>
      </form>
    </div>
  );
};
