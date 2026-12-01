export const normalizeDueDate = ({ dueDate }: { dueDate?: string | null }): string | null => {
    if (dueDate === undefined || dueDate === null || dueDate === "") {
        return null;
    }
    return dueDate;
};
