export const isValidDueDate = ({ dueDate }: { dueDate: string | null }): boolean => {
  if (dueDate === null) return true;
  const [year, month, day] = dueDate.split("-").map(Number);
  const date = new Date(0);
  date.setUTCFullYear(year, month - 1, day);
  return !Number.isNaN(date.getTime()) && date.toISOString().slice(0, 10) === dueDate;
};
