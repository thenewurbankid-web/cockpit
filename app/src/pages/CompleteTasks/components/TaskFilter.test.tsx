import test from "node:test";
import assert from "node:assert/strict";
import { createElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { TaskFilter } from "./TaskFilter.tsx";
import type { Filters } from "../viewModels.ts";

const noop = () => {};

const renderFilter = (filters: Filters): string =>
    renderToStaticMarkup(createElement(TaskFilter, { filters, onChooseView: noop }));

const ownedIds = [
    "task-filter",
    "view-filter",
    "filter-all",
    "filter-open",
    "filter-done",
    "view-filter-all",
    "view-filter-open",
    "view-filter-done",
    "view-all-button",
    "view-open-button",
    "view-done-button",
];

test("All view listing tasks: every owned data-test-id is rendered", () => {
    const html = renderFilter({ all: true, open: false, done: false });
    for (const id of ownedIds) {
        assert.ok(html.includes(`data-test-id="${id}"`), id);
    }
});

test("All view listing tasks: All button is pressed", () => {
    const html = renderFilter({ all: true, open: false, done: false });
    assert.ok(html.includes(`data-test-id="view-all-button" aria-pressed="true"`));
    assert.ok(html.includes(`data-test-id="view-open-button" aria-pressed="false"`));
    assert.ok(html.includes(`data-test-id="view-done-button" aria-pressed="false"`));
});

test("Open view listing open tasks: Open button is pressed", () => {
    const html = renderFilter({ all: false, open: true, done: false });
    assert.ok(html.includes(`data-test-id="view-all-button" aria-pressed="false"`));
    assert.ok(html.includes(`data-test-id="view-open-button" aria-pressed="true"`));
    assert.ok(html.includes(`data-test-id="view-done-button" aria-pressed="false"`));
});

test("Done view listing done tasks: Done button is pressed", () => {
    const html = renderFilter({ all: false, open: false, done: true });
    assert.ok(html.includes(`data-test-id="view-all-button" aria-pressed="false"`));
    assert.ok(html.includes(`data-test-id="view-open-button" aria-pressed="false"`));
    assert.ok(html.includes(`data-test-id="view-done-button" aria-pressed="true"`));
});
