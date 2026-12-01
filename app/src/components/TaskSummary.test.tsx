import { test } from "node:test";
import assert from "node:assert/strict";
import { createElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { TaskSummary } from "./TaskSummary.tsx";

type TaskSummaryProps = Parameters<typeof TaskSummary>[0];

const datedProps: TaskSummaryProps = {
  taskId: "task-1",
  taskText: "Buy groceries for the week",
  dueDate: "2026-12-01",
  hasDueDate: true,
  priorityText: "normal",
};

const undatedProps: TaskSummaryProps = {
  ...datedProps,
  dueDate: "",
  hasDueDate: false,
};

const renderSummary = (props: TaskSummaryProps): string =>
  renderToStaticMarkup(createElement(TaskSummary, props));

const hasTestId = ({ markup, testId }: { markup: string; testId: string }): boolean =>
  markup.includes(`data-test-id="${testId}"`);

const ownedTestIds = [
  "task-card",
  "task-id",
  "task-text",
  "task-due-date",
  "task-priority",
  "current-due-date",
];

test("Given a dated task, When it is shown, Then every owned data-test-id is rendered", () => {
  const markup = renderSummary(datedProps);
  for (const testId of ownedTestIds) {
    assert.equal(hasTestId({ markup, testId }), true, `missing ${testId}`);
  }
});

test("Given a task with its text and priority, When it is shown, Then the values appear in the card", () => {
  const markup = renderSummary(datedProps);
  assert.ok(markup.includes("Buy groceries for the week"));
  assert.ok(markup.includes("task-1"));
  assert.ok(markup.includes("normal"));
  assert.ok(markup.includes("2026-12-01"));
});

test("Given a task with no due date, When it is shown, Then the card and due date ids are still rendered", () => {
  const markup = renderSummary(undatedProps);
  assert.equal(hasTestId({ markup, testId: "task-card" }), true);
  assert.equal(hasTestId({ markup, testId: "task-due-date" }), true);
  assert.equal(hasTestId({ markup, testId: "current-due-date" }), true);
  assert.ok(markup.includes("No due date"));
});
