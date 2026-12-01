import type { Task } from '../../../services/tasks.ts';
import { listTasks, getTask, addTask, updateTask, deleteTask } from '../../../services/tasks.ts';
import { UntickADoneTaskBackToOpen } from '../../../features/complete-tasks/capabilities/UntickADoneTaskBackToOpen.ts';
import type { UntickADoneTaskBackToOpenResult } from '../../../features/complete-tasks/capabilities/UntickADoneTaskBackToOpen.ts';
import type { DoneTaskUntickedRemovedFromDoneListIn, DoneTaskUntickedRemovedFromDoneListOut } from './models.ts';

const services = { listTasks, getTask, addTask, updateTask, deleteTask };

async function runUntick({ data }: { data: DoneTaskUntickedRemovedFromDoneListIn['data'] }): Promise<UntickADoneTaskBackToOpenResult> {
    return new UntickADoneTaskBackToOpen(services).run({ id: data.changedTaskId ?? undefined, view: data.view });
}

function applyRemoval({ tasks, removal }: { tasks: Task[]; removal: UntickADoneTaskBackToOpenResult }): Task[] {
    if (!removal) return tasks;
    const replaced = tasks.map((task) => (task.id === removal.task.id ? removal.task : task));
    return removal.inView ? replaced : replaced.filter((task) => task.id !== removal.task.id);
}

export async function handleDoneTaskUntickedRemovedFromDoneList(input: DoneTaskUntickedRemovedFromDoneListIn): Promise<DoneTaskUntickedRemovedFromDoneListOut> {
    const { data } = input;
    const removal = await runUntick({ data });
    return {
        next: 'stay',
        shows: {
            view: data.view,
            changedTaskId: data.changedTaskId,
            tasks: applyRemoval({ tasks: data.tasks, removal }),
        },
    };
}
