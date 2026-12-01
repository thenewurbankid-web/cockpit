import type { ReactElement } from "react";
import { createElement } from "react";
import type { TasksViewModel } from "../pages/CompleteTasks/viewModels.ts";
import type { DeleteTaskViewModel } from "../pages/DeleteTask/viewModels.ts";

export type PageTitleProps = { title: TasksViewModel["title"] } | { title: DeleteTaskViewModel["title"]; stateLabel: string };

export type PageTitleNode = {
    tag: "h1";
    attributes: { "data-test-id": "page-title" | "delete-task-title" };
    children: [string];
};

export const isDeleteTaskProps = ({ props }: { props: PageTitleProps }): boolean => "stateLabel" in props;

export const pageTitleTestId = ({ props }: { props: PageTitleProps }): PageTitleNode["attributes"]["data-test-id"] =>
    isDeleteTaskProps({ props }) ? "delete-task-title" : "page-title";

export const PageTitle = (props: PageTitleProps): ReactElement =>
    createElement("h1", { "data-test-id": pageTitleTestId({ props }) }, props.title);
