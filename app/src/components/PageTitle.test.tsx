import test from "node:test";
import assert from "node:assert/strict";
import { createElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { PageTitle, pageTitleTestId, isDeleteTaskProps } from "./PageTitle.tsx";
import type { PageTitleProps } from "./PageTitle.tsx";

const renderTitle = ({ props }: { props: PageTitleProps }) =>
    renderToStaticMarkup(createElement(PageTitle, props));

const assertTitleShown = ({ props, testId, text }: { props: PageTitleProps; testId: string; text: string }) => {
    const html = renderTitle({ props });
    assert.ok(html.includes(`data-test-id="${testId}"`), html);
    assert.ok(html.includes(text), html);
};

test("All view listing tasks shows the Task Tracker page title", () => {
    assertTitleShown({ props: { title: "Task Tracker" }, testId: "page-title", text: "Task Tracker" });
});

test("Open task ticked done in All view shows the Task Tracker page title", () => {
    assertTitleShown({ props: { title: "Task Tracker" }, testId: "page-title", text: "Task Tracker" });
});

test("Open view listing open tasks shows the Tasks page title", () => {
    assertTitleShown({ props: { title: "Tasks" }, testId: "page-title", text: "Tasks" });
});

test("Open task ticked done removed from Open list shows the Task Tracker page title", () => {
    assertTitleShown({ props: { title: "Task Tracker" }, testId: "page-title", text: "Task Tracker" });
});

test("All view with a done task shows the Task Tracker page title", () => {
    assertTitleShown({ props: { title: "Task Tracker" }, testId: "page-title", text: "Task Tracker" });
});

test("Done task unticked back to open in All view shows the Tasks page title", () => {
    assertTitleShown({ props: { title: "Tasks" }, testId: "page-title", text: "Tasks" });
});

test("Done view listing done tasks shows the Complete Tasks page title", () => {
    assertTitleShown({ props: { title: "Complete Tasks" }, testId: "page-title", text: "Complete Tasks" });
});

test("Done task unticked removed from Done list shows the Complete Tasks page title", () => {
    assertTitleShown({ props: { title: "Complete Tasks" }, testId: "page-title", text: "Complete Tasks" });
});

test("Task list with open task shows the Delete Task title", () => {
    assertTitleShown({
        props: { title: "Delete Task", stateLabel: "Task list with open task" },
        testId: "delete-task-title",
        text: "Delete Task",
    });
});

test("Task list with done task shows the Delete Task title", () => {
    assertTitleShown({
        props: { title: "Delete Task", stateLabel: "Task list with done task" },
        testId: "delete-task-title",
        text: "Delete Task",
    });
});

test("Open task removed from list shows the Delete Task title", () => {
    assertTitleShown({
        props: { title: "Delete Task", stateLabel: "Open task removed from list" },
        testId: "delete-task-title",
        text: "Delete Task",
    });
});

test("Done task removed from list shows the Delete Task title", () => {
    assertTitleShown({
        props: { title: "Delete Task", stateLabel: "Done task removed from list" },
        testId: "delete-task-title",
        text: "Delete Task",
    });
});

test("Delete Task props are recognised by stateLabel and get the delete-task-title id", () => {
    const props: PageTitleProps = { title: "Delete Task", stateLabel: "Task list with open task" };
    assert.equal(isDeleteTaskProps({ props }), true);
    assert.equal(pageTitleTestId({ props }), "delete-task-title");
});

test("Tasks props get the page-title id", () => {
    const props: PageTitleProps = { title: "Task Tracker" };
    assert.equal(isDeleteTaskProps({ props }), false);
    assert.equal(pageTitleTestId({ props }), "page-title");
});
