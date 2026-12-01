import test from "node:test";
import assert from "node:assert/strict";
import { createElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { PriorityReadout } from "./PriorityReadout.tsx";
import type { PriorityOption, PriorityView } from "../viewModels.ts";

type Level = PriorityOption["value"];

const levels: Level[] = ["low", "normal", "high"];

const optionsChecked = ({ checked }: { checked: Level }): PriorityOption[] =>
  levels.map((value) => ({
    value,
    label: value.charAt(0).toUpperCase() + value.slice(1),
    checked: value === checked,
  }));

const viewWith = ({ priorityText, checked }: { priorityText: string; checked: Level }): PriorityView => ({
  priorityText,
  options: optionsChecked({ checked }),
});

const markupOf = ({ view }: { view: PriorityView }): string =>
  renderToStaticMarkup(createElement(PriorityReadout, { ...view, onPriorityPick: () => {} }));

const expectTestIds = ({ markup, testIds }: { markup: string; testIds: string[] }): void => {
  testIds.forEach((testId) => {
    assert.ok(markup.includes(`data-test-id="${testId}"`), `missing data-test-id="${testId}"`);
  });
};

test("Normal selected by default shows priority-shown and priority-normal", () => {
  const markup = markupOf({ view: viewWith({ priorityText: "Priority: normal", checked: "normal" }) });
  expectTestIds({ markup, testIds: ["priority-shown", "priority-normal"] });
});

test("Low priority picked shows priority-shown and priority-low", () => {
  const markup = markupOf({ view: viewWith({ priorityText: "Priority: low", checked: "low" }) });
  expectTestIds({ markup, testIds: ["priority-shown", "priority-low"] });
});

test("High priority picked shows priority-shown and priority-high", () => {
  const markup = markupOf({ view: viewWith({ priorityText: "Priority: high", checked: "high" }) });
  expectTestIds({ markup, testIds: ["priority-shown", "priority-high"] });
});

test("Picked priority shown on task shows the priority text", () => {
  const markup = markupOf({ view: viewWith({ priorityText: "Priority: high", checked: "high" }) });
  assert.ok(markup.includes(">Priority: high</p>"), "priority text not shown");
});

test("Saved priority restored after reopen shows every priority option", () => {
  const markup = markupOf({ view: viewWith({ priorityText: "Priority: normal", checked: "normal" }) });
  expectTestIds({
    markup,
    testIds: ["priority-low", "priority-normal", "priority-high"],
  });
});
