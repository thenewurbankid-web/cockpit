import test from "node:test";
import assert from "node:assert/strict";
import { toViewModel } from "./viewModels.ts";
import type { AllViewListingTasksOut, OpenTaskTickedDoneInAllViewOut, OpenViewListingOpenTasksOut, OpenTaskTickedDoneRemovedFromOpenListOut, AllViewWithADoneTaskOut, DoneTaskUntickedBackToOpenInAllViewOut, DoneViewListingDoneTasksOut, DoneTaskUntickedRemovedFromDoneListOut } from "./controllers/models.ts";
import type { Task } from "../../services/tasks.ts";

const buyGroceries: Task = { id: "task-1", text: "Buy groceries for the week", dueDate: "2026-12-01", priority: "normal", done: false };
const payElectricity: Task = { id: "task-2", text: "Pay electricity bill", dueDate: "2026-11-28", priority: "high", done: false };
const bookDentist: Task = { id: "task-3", text: "Book dentist appointment", dueDate: null, priority: "low", done: false };
const finishReport: Task = { id: "task-4", text: "Finish quarterly report draft", dueDate: "2026-11-25", priority: "high", done: true };
const waterPlants: Task = { id: "task-5", text: "Water the office plants", dueDate: null, priority: "normal", done: true };
const renewBooks: Task = { id: "task-6", text: "Renew library books", dueDate: "2026-12-15", priority: "low", done: false };

const row = ({ id, text, dueDateText, priority, done, highlighted = false }: { id: string; text: string; dueDateText: string; priority: string; done: boolean; highlighted?: boolean }) => ({
    id,
    text,
    dueDateText,
    priority,
    statusText: done ? "Done" : "Open",
    checked: done,
    checkboxLabel: done ? `Mark ${text} as open` : `Mark ${text} as done`,
    highlighted,
});

const filters = ({ view }: { view: "all" | "open" | "done" }) => ({ all: view === "all", open: view === "open", done: view === "done" });

const assertEmpty = ({ vm, view }: { vm: unknown; view: "all" | "open" | "done" }) => {
    assert.deepEqual(vm, { title: "Task Tracker", view, filters: filters({ view }), rows: [] });
};

const groceriesRow = row({ id: "task-1", text: "Buy groceries for the week", dueDateText: "2026-12-01", priority: "normal", done: false });
const electricityOpenRow = row({ id: "task-2", text: "Pay electricity bill", dueDateText: "2026-11-28", priority: "high", done: false, highlighted: true });
const dentistRow = row({ id: "task-3", text: "Book dentist appointment", dueDateText: "No due date", priority: "low", done: false });
const reportDoneRow = row({ id: "task-4", text: "Finish quarterly report draft", dueDateText: "2026-11-25", priority: "high", done: true });
const plantsDoneRow = row({ id: "task-5", text: "Water the office plants", dueDateText: "No due date", priority: "normal", done: true });
const booksRow = row({ id: "task-6", text: "Renew library books", dueDateText: "2026-12-15", priority: "low", done: false });

test("AllViewListingTasks shows all six rows from the page mock", () => {
    const out: AllViewListingTasksOut = { next: "stay", shows: { view: "all", tasks: [buyGroceries, payElectricity, bookDentist, finishReport, waterPlants, renewBooks], changedTaskId: null } };
    assert.deepEqual(toViewModel({ state: "AllViewListingTasks", out }), {
        title: "Task Tracker",
        view: "all",
        filters: filters({ view: "all" }),
        rows: [groceriesRow, electricityOpenRow, dentistRow, reportDoneRow, plantsDoneRow, booksRow],
    });
});

test("AllViewListingTasks with null out gives empty defaults", () => {
    assertEmpty({ vm: toViewModel({ state: "AllViewListingTasks", out: null }), view: "all" });
});

test("OpenTaskTickedDoneInAllView shows the ticked task as done and highlighted", () => {
    const out: OpenTaskTickedDoneInAllViewOut = { next: "stay", shows: { view: "all", tasks: [buyGroceries, { ...payElectricity, done: true }, bookDentist, finishReport, waterPlants, renewBooks], changedTaskId: "task-2" } };
    assert.deepEqual(toViewModel({ state: "OpenTaskTickedDoneInAllView", out }), {
        title: "Task Tracker",
        view: "all",
        filters: filters({ view: "all" }),
        rows: [
            groceriesRow,
            row({ id: "task-2", text: "Pay electricity bill", dueDateText: "2026-11-28", priority: "high", done: true, highlighted: true }),
            dentistRow,
            reportDoneRow,
            plantsDoneRow,
            booksRow,
        ],
    });
});

test("OpenTaskTickedDoneInAllView with null out gives empty defaults", () => {
    assertEmpty({ vm: toViewModel({ state: "OpenTaskTickedDoneInAllView", out: null }), view: "all" });
});

test("OpenViewListingOpenTasks shows only open rows with the overdue task highlighted", () => {
    const out: OpenViewListingOpenTasksOut = { next: "stay", shows: { view: "open", tasks: [buyGroceries, payElectricity, bookDentist, renewBooks], changedTaskId: null } };
    assert.deepEqual(toViewModel({ state: "OpenViewListingOpenTasks", out }), {
        title: "Task Tracker",
        view: "open",
        filters: filters({ view: "open" }),
        rows: [groceriesRow, electricityOpenRow, dentistRow, booksRow],
    });
});

test("OpenViewListingOpenTasks with null out gives empty defaults", () => {
    assertEmpty({ vm: toViewModel({ state: "OpenViewListingOpenTasks", out: null }), view: "open" });
});

test("OpenTaskTickedDoneRemovedFromOpenList drops the ticked task from the open list", () => {
    const out: OpenTaskTickedDoneRemovedFromOpenListOut = { next: "stay", shows: { view: "open", tasks: [buyGroceries, bookDentist, renewBooks], changedTaskId: null } };
    assert.deepEqual(toViewModel({ state: "OpenTaskTickedDoneRemovedFromOpenList", out }), {
        title: "Task Tracker",
        view: "open",
        filters: filters({ view: "open" }),
        rows: [groceriesRow, dentistRow, booksRow],
    });
});

test("OpenTaskTickedDoneRemovedFromOpenList with null out gives empty defaults", () => {
    assertEmpty({ vm: toViewModel({ state: "OpenTaskTickedDoneRemovedFromOpenList", out: null }), view: "open" });
});

test("AllViewWithADoneTask shows the overdue open task highlighted and done tasks checked", () => {
    const out: AllViewWithADoneTaskOut = { next: "stay", shows: { view: "all", tasks: [buyGroceries, payElectricity, bookDentist, finishReport, waterPlants, renewBooks], changedTaskId: null } };
    assert.deepEqual(toViewModel({ state: "AllViewWithADoneTask", out }), {
        title: "Task Tracker",
        view: "all",
        filters: filters({ view: "all" }),
        rows: [groceriesRow, electricityOpenRow, dentistRow, reportDoneRow, plantsDoneRow, booksRow],
    });
});

test("AllViewWithADoneTask with null out gives empty defaults", () => {
    assertEmpty({ vm: toViewModel({ state: "AllViewWithADoneTask", out: null }), view: "all" });
});

test("DoneTaskUntickedBackToOpenInAllView shows the unticked task as open and highlighted", () => {
    const out: DoneTaskUntickedBackToOpenInAllViewOut = { next: "stay", shows: { view: "all", tasks: [buyGroceries, payElectricity, bookDentist, { ...finishReport, done: false }, waterPlants, renewBooks], changedTaskId: "task-4" } };
    assert.deepEqual(toViewModel({ state: "DoneTaskUntickedBackToOpenInAllView", out }), {
        title: "Task Tracker",
        view: "all",
        filters: filters({ view: "all" }),
        rows: [
            groceriesRow,
            electricityOpenRow,
            dentistRow,
            row({ id: "task-4", text: "Finish quarterly report draft", dueDateText: "2026-11-25", priority: "high", done: false, highlighted: true }),
            plantsDoneRow,
            booksRow,
        ],
    });
});

test("DoneTaskUntickedBackToOpenInAllView with null out gives empty defaults", () => {
    assertEmpty({ vm: toViewModel({ state: "DoneTaskUntickedBackToOpenInAllView", out: null }), view: "all" });
});

test("DoneViewListingDoneTasks shows only the done rows", () => {
    const out: DoneViewListingDoneTasksOut = { next: "stay", shows: { view: "done", tasks: [finishReport, waterPlants], changedTaskId: null } };
    assert.deepEqual(toViewModel({ state: "DoneViewListingDoneTasks", out }), {
        title: "Task Tracker",
        view: "done",
        filters: filters({ view: "done" }),
        rows: [reportDoneRow, plantsDoneRow],
    });
});

test("DoneViewListingDoneTasks with null out gives empty defaults", () => {
    assertEmpty({ vm: toViewModel({ state: "DoneViewListingDoneTasks", out: null }), view: "done" });
});

test("DoneTaskUntickedRemovedFromDoneList shows the remaining done task", () => {
    const out: DoneTaskUntickedRemovedFromDoneListOut = { next: "stay", shows: { view: "done", tasks: [waterPlants], changedTaskId: null } };
    assert.deepEqual(toViewModel({ state: "DoneTaskUntickedRemovedFromDoneList", out }), {
        title: "Task Tracker",
        view: "done",
        filters: filters({ view: "done" }),
        rows: [plantsDoneRow],
    });
});

test("DoneTaskUntickedRemovedFromDoneList with null out gives empty defaults", () => {
    assertEmpty({ vm: toViewModel({ state: "DoneTaskUntickedRemovedFromDoneList", out: null }), view: "done" });
});
