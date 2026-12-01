import { TaskAddForm } from './TaskAddForm.tsx';
import type { DueDatePickedView, EmptyDueDateFieldView } from '../viewModels.ts';

type TaskAddFormProps = Parameters<typeof TaskAddForm>[0];

const emptyDueDateField: Pick<EmptyDueDateFieldView, 'fieldIsEmpty'> & Partial<Pick<DueDatePickedView, 'pickedDueDateText'>> = { fieldIsEmpty: true };

export const taskAddFormProps: TaskAddFormProps = {
    ...emptyDueDateField,
    onAddTask: () => {},
    onDueDatePicked: () => {},
};

export { TaskAddForm };
