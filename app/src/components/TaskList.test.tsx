import test from "node:test";
import assert from "node:assert/strict";
import { createElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { TaskList } from "./TaskList.tsx";
import type { Row } from "../pages/CompleteTasks/viewModels.ts";

const openRow: Row = {
  id: "task-1",
  text: "Buy groceries for the week",
  dueDateText: "2026-12-01",
  priority: "normal",
  statusText: "open",
  checked: false,
  checkboxLabel: "Mark Buy groceries for the week as done",
  highlighted: false,
};

const doneRow: Row = {
  id: "task-4",
  text: "Finish quarterly report draft",
  dueDateText: "2026-11-25",
  priority: "high",
  statusText: "done",
  checked: true,
  checkboxLabel: "Mark Finish quarterly report draft as open",
  highlighted: false,
};

const renderList = ({ rows, view }: { rows: Row[]; view: "all" | "open" | "done" }) =>
  renderToStaticMarkup(createElement(TaskList, { rows, view, onTickTask: () => {} }));

const hasId = ({ html, id }: { html: string; id: string }) =>
  html.includes(`data-test-id="${id}"`);

test("All view listing tasks shows the task-list", () => {
  const html = renderList({ rows: [openRow, doneRow], view: "all" });
  assert.equal(hasId({ html, id: "task-list" }), true);
});

test("Open task ticked done in All view keeps the task-list", () => {
  const html = renderList({ rows: [{ ...openRow, checked: true, statusText: "done" }], view: "all" });
  assert.equal(hasId({ html, id: "task-list" }), true);
});

test("Open view listing open tasks shows open-view and open-task-list", () => {
  const html = renderList({ rows: [openRow], view: "open" });
  assert.equal(hasId({ html, id: "open-view" }), true);
  assert.equal(hasId({ html, id: "open-task-list" }), true);
});

test("Open task ticked done removed from Open list shows task-list-open", () => {
  const html = renderList({ rows: [], view: "open" });
  assert.equal(hasId({ html, id: "task-list-open" }), true);
});

test("All view with a done task shows the task-list and done-view", () => {
  const html = renderList({ rows: [openRow, doneRow], view: "all" });
  assert.equal(hasId({ html, id: "task-list" }), true);
  assert.equal(hasId({ html, id: "done-view" }), true);
});

test("Done task unticked back to open in All view keeps the task-list", () => {
  const html = renderList({ rows: [{ ...doneRow, checked: false, statusText: "open" }], view: "all" });
  assert.equal(hasId({ html, id: "task-list" }), true);
});

test("Done view listing done tasks shows done-view", () => {
  const html = renderList({ rows: [doneRow], view: "done" });
  assert.equal(hasId({ html, id: "done-view" }), true);
});

test("Done task unticked removed from Done list still shows done-view", () => {
  const html = renderList({ rows: [], view: "done" });
  assert.equal(hasId({ html, id: "done-view" }), true);
});
