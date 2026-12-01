import test from "node:test";
import assert from "node:assert/strict";
import { toViewModel } from "./viewModels.ts";
import type {
    CurrentDueDateShownOut,
    NewDueDatePickedOut,
    EditSavedWithNewDueDateOut,
    DueDateClearedNoDueDateOut,
    InvalidDateRefusedOldDateKeptOut,
} from "./controllers/models.ts";

test("current due date shown with no output gives empty defaults", () => {
    assert.deepEqual(
        toViewModel({ state: "CurrentDueDateShown", out: null }),
        { state: "CurrentDueDateShown", dueDate: "", message: "", hasDueDate: false, hasMessage: false },
    );
});

test("current due date shown view model holds the values the page shows", () => {
    const out: CurrentDueDateShownOut = {
        next: "stay",
        shows: { dueDate: "2026-12-01", message: null },
    };
    assert.deepEqual(
        toViewModel({ state: "CurrentDueDateShown", out }),
        { state: "CurrentDueDateShown", dueDate: "2026-12-01", message: "", hasDueDate: true, hasMessage: false },
    );
});

test("new due date picked with no output gives empty defaults", () => {
    assert.deepEqual(
        toViewModel({ state: "NewDueDatePicked", out: null }),
        { state: "NewDueDatePicked", dueDate: "", message: "", hasDueDate: false, hasMessage: false },
    );
});

test("new due date picked view model holds the values the page shows", () => {
    const out: NewDueDatePickedOut = {
        next: "stay",
        shows: { dueDate: "2026-12-03", message: null },
    };
    assert.deepEqual(
        toViewModel({ state: "NewDueDatePicked", out }),
        { state: "NewDueDatePicked", dueDate: "2026-12-03", message: "", hasDueDate: true, hasMessage: false },
    );
});

test("edit saved with new due date with no output gives empty defaults", () => {
    assert.deepEqual(
        toViewModel({ state: "EditSavedWithNewDueDate", out: null }),
        { state: "EditSavedWithNewDueDate", dueDate: "", message: "", hasDueDate: false, hasMessage: false },
    );
});

test("edit saved with new due date view model holds the values the page shows", () => {
    const out: EditSavedWithNewDueDateOut = {
        next: "stay",
        shows: { dueDate: "2026-12-01", message: "Edit saved with new due date" },
    };
    assert.deepEqual(
        toViewModel({ state: "EditSavedWithNewDueDate", out }),
        {
            state: "EditSavedWithNewDueDate",
            dueDate: "2026-12-01",
            message: "Edit saved with new due date",
            hasDueDate: true,
            hasMessage: true,
        },
    );
});

test("due date cleared with no output gives empty defaults", () => {
    assert.deepEqual(
        toViewModel({ state: "DueDateClearedNoDueDate", out: null }),
        { state: "DueDateClearedNoDueDate", dueDate: "", message: "", hasDueDate: false, hasMessage: false },
    );
});

test("due date cleared view model holds the values the page shows", () => {
    const out: DueDateClearedNoDueDateOut = {
        next: "stay",
        shows: { dueDate: null, message: "No due date" },
    };
    assert.deepEqual(
        toViewModel({ state: "DueDateClearedNoDueDate", out }),
        { state: "DueDateClearedNoDueDate", dueDate: "", message: "No due date", hasDueDate: false, hasMessage: true },
    );
});

test("invalid date refused with no output gives empty defaults", () => {
    assert.deepEqual(
        toViewModel({ state: "InvalidDateRefusedOldDateKept", out: null }),
        { state: "InvalidDateRefusedOldDateKept", dueDate: "", message: "", hasDueDate: false, hasMessage: false },
    );
});

test("invalid date refused view model holds the old date and error the page shows", () => {
    const out: InvalidDateRefusedOldDateKeptOut = {
        next: "stay",
        shows: {
            dueDate: "2026-11-28",
            message: "2026-02-31 is not a real date. The old due date stays: 2026-11-28.",
        },
    };
    assert.deepEqual(
        toViewModel({ state: "InvalidDateRefusedOldDateKept", out }),
        {
            state: "InvalidDateRefusedOldDateKept",
            dueDate: "2026-11-28",
            message: "2026-02-31 is not a real date. The old due date stays: 2026-11-28.",
            hasDueDate: true,
            hasMessage: true,
        },
    );
});
