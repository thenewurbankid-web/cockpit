import test from "node:test";
import assert from "node:assert/strict";
import { toViewModel } from "./viewModels.ts";
import type {
    NormalSelectedByDefaultOut,
    LowPriorityPickedOut,
    HighPriorityPickedOut,
    PickedPriorityShownOnTaskOut,
    SavedPriorityRestoredAfterReopenOut,
} from "./controllers/models.ts";

const optionsFor = ({ checked }: { checked: string }) =>
    ["low", "normal", "high"].map((value) => ({
        value,
        label: value.charAt(0).toUpperCase() + value.slice(1),
        checked: value === checked,
    }));

test("Given Normal selected by default with the page mock, When the view model is built, Then it holds the priority the HTML shows", () => {
    const out: NormalSelectedByDefaultOut = {
        next: "priorityLeftAtDefault",
        shows: { priority: "normal" },
    };
    const vm = toViewModel({ state: "NormalSelectedByDefault", out });
    assert.deepEqual(vm, {
        priorityText: "Priority: normal",
        options: optionsFor({ checked: "normal" }),
        leftAtDefault: true,
    });
});

test("Given Normal selected by default with no controller output, When the view model is built, Then it gives the empty defaults", () => {
    const vm = toViewModel({ state: "NormalSelectedByDefault", out: null });
    assert.deepEqual(vm, {
        priorityText: "",
        options: [],
        leftAtDefault: false,
    });
});

test("Given Low priority picked with the page mock, When the view model is built, Then it holds the priority the HTML shows", () => {
    const out: LowPriorityPickedOut = {
        next: "stay",
        shows: { priority: "low" },
    };
    const vm = toViewModel({ state: "LowPriorityPicked", out });
    assert.deepEqual(vm, {
        priorityText: "Priority: low",
        options: optionsFor({ checked: "low" }),
        restoredAfterReopen: false,
    });
});

test("Given Low priority picked with no controller output, When the view model is built, Then it gives the empty defaults", () => {
    const vm = toViewModel({ state: "LowPriorityPicked", out: null });
    assert.deepEqual(vm, {
        priorityText: "",
        options: [],
        restoredAfterReopen: false,
    });
});

test("Given High priority picked with the page mock, When the view model is built, Then it holds the priority the HTML shows", () => {
    const out: HighPriorityPickedOut = {
        next: "pickedPriorityShown",
        shows: { priority: "high" },
    };
    const vm = toViewModel({ state: "HighPriorityPicked", out });
    assert.deepEqual(vm, {
        priorityText: "Priority: high",
        options: optionsFor({ checked: "high" }),
        pickedShownOnTask: true,
    });
});

test("Given High priority picked with no controller output, When the view model is built, Then it gives the empty defaults", () => {
    const vm = toViewModel({ state: "HighPriorityPicked", out: null });
    assert.deepEqual(vm, {
        priorityText: "",
        options: [],
        pickedShownOnTask: false,
    });
});

test("Given Picked priority shown on task with the page mock, When the view model is built, Then it holds the priority the HTML shows", () => {
    const out: PickedPriorityShownOnTaskOut = {
        next: "stay",
        shows: { priority: "high" },
    };
    const vm = toViewModel({ state: "PickedPriorityShownOnTask", out });
    assert.deepEqual(vm, {
        priorityText: "Priority: high",
        options: optionsFor({ checked: "high" }),
    });
});

test("Given Picked priority shown on task with no controller output, When the view model is built, Then it gives the empty defaults", () => {
    const vm = toViewModel({ state: "PickedPriorityShownOnTask", out: null });
    assert.deepEqual(vm, {
        priorityText: "",
        options: [],
    });
});

test("Given Saved priority restored after reopen with the page mock, When the view model is built, Then it holds the priority the HTML shows", () => {
    const out: SavedPriorityRestoredAfterReopenOut = {
        next: "stay",
        shows: { priority: "normal" },
    };
    const vm = toViewModel({ state: "SavedPriorityRestoredAfterReopen", out });
    assert.deepEqual(vm, {
        priorityText: "Priority: normal",
        options: optionsFor({ checked: "normal" }),
        restored: true,
    });
});

test("Given Saved priority restored after reopen with no controller output, When the view model is built, Then it gives the empty defaults", () => {
    const vm = toViewModel({ state: "SavedPriorityRestoredAfterReopen", out: null });
    assert.deepEqual(vm, {
        priorityText: "",
        options: [],
        restored: false,
    });
});
