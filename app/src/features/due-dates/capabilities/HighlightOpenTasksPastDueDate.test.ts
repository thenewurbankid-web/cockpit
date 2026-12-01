import { HighlightOpenTasksPastDueDate, highlightOpenTasksPastDueDateMachine, highlightOpenTasks, removeHighlight } from "./HighlightOpenTasksPastDueDate.ts";
import type { HighlightOpenTasksPastDueDateInput } from "./HighlightOpenTasksPastDueDate.ts";
import type { Task } from "../../../services/tasks.ts";

const check = ({ name, ok }: { name: string; ok: boolean }): void => {
    if (!ok) throw new Error(`failed: ${name}`);
};

const openPastDue: Task = { id: "1", text: "pay rent", dueDate: "2026-11-01", priority: "normal", done: false };
const openFuture: Task = { id: "2", text: "buy milk", dueDate: "2026-12-10", priority: "normal", done: false };
const donePastDue: Task = { id: "3", text: "old task", dueDate: "2026-11-01", priority: "normal", done: true };
const openNoDate: Task = { id: "4", text: "someday", dueDate: null, priority: "low", done: false };

const tasks: Task[] = [openPastDue, openFuture, donePastDue, openNoDate];

const fakeListTasks = async (_arg: { filter?: Partial<Pick<Task, "done" | "priority">> }): Promise<Task[]> => tasks;

const input: HighlightOpenTasksPastDueDateInput = { view: "all", today: "2026-12-01" };

const capability = new HighlightOpenTasksPastDueDate({ listTasks: fakeListTasks });

const rows = await capability.run(input);

check({ name: "returns one row per task", ok: rows.length === tasks.length });
check({ name: "open past-due task is highlighted", ok: rows.find((r) => r.task.id === "1")?.overdue === true });
check({ name: "open future task is not highlighted", ok: rows.find((r) => r.task.id === "2")?.overdue === false });
check({ name: "done past-due task is not highlighted", ok: rows.find((r) => r.task.id === "3")?.overdue === false });
check({ name: "open task without date is not highlighted", ok: rows.find((r) => r.task.id === "4")?.overdue === false });

const selected = await capability.select(input);
check({ name: "select matches run", ok: selected.length === rows.length });

check({ name: "machine is defined", ok: typeof highlightOpenTasksPastDueDateMachine === "object" });
check({ name: "highlight actor is defined", ok: typeof highlightOpenTasks === "object" });
check({ name: "remove actor is defined", ok: typeof removeHighlight === "object" });

console.log("HighlightOpenTasksPastDueDate: all checks passed");
