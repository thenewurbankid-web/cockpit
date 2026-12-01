import type { SavedTaskShowingNewTextIn, SavedTaskShowingNewTextOut } from './models.ts'
import * as tasks from '../../../services/tasks.ts'
import { EditTaskText } from '../../../features/edit-tasks/capabilities/EditTaskText.ts'

const makeEditTaskText = ({ services }: { services: typeof tasks }) => new EditTaskText(services)

const runSavedText = async ({ input }: { input: SavedTaskShowingNewTextIn }) => {
    const { taskId, text } = input.data
    const capability = makeEditTaskText({ services: tasks })
    await capability.run({ id: taskId, newText: text })
    return { taskId, text }
}

export async function handleSavedTaskShowingNewText(input: SavedTaskShowingNewTextIn): Promise<SavedTaskShowingNewTextOut> {
    const shows = await runSavedText({ input })
    return { next: 'stay', shows }
}
