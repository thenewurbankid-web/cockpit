import type { EditedTextEnteredUnsavedIn, EditedTextEnteredUnsavedOut } from './models.ts'

const showDraft = ({ data }: { data: EditedTextEnteredUnsavedIn['data'] }): EditedTextEnteredUnsavedOut['shows'] => ({
    taskId: data.taskId,
    text: data.text,
    typedText: data.typedText ?? '',
})

export async function handleEditedTextEnteredUnsaved(input: EditedTextEnteredUnsavedIn): Promise<EditedTextEnteredUnsavedOut> {
    return {
        next: 'stay',
        shows: showDraft({ data: input.data }),
    }
}
