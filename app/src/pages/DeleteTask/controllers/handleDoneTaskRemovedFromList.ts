import { DeleteATask } from '../../../features/delete-tasks/capabilities/DeleteATask.ts';
import { listTasks, getTask, addTask, updateTask, deleteTask } from '../../../services/tasks.ts';
import type { DoneTaskRemovedFromListIn, DoneTaskRemovedFromListOut } from './models.ts';

const makeServices = () => ({ listTasks, getTask, addTask, updateTask, deleteTask });

const runDeleteATask = ({ id }: { id: string }) => new DeleteATask(makeServices()).run({ id });

export async function handleDoneTaskRemovedFromList(input: DoneTaskRemovedFromListIn): Promise<DoneTaskRemovedFromListOut> {
    const removedTaskId = input.data.removedTaskId ?? '';
    await runDeleteATask({ id: removedTaskId });
    return { next: 'stay', shows: { removedTaskId, tasks: input.data.tasks } };
}
