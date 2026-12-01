import test from "node:test";
import assert from "node:assert/strict";
import { handleAllFilterShowsOpenAndDoneTasks } from "./handleAllFilterShowsOpenAndDoneTasks.ts";
import { listTasks } from "../../../services/tasks.ts";
import type { AllFilterShowsOpenAndDoneTasksIn } from "./models.ts";

const allFilterChosenEvent = async (): Promise<AllFilterShowsOpenAndDoneTasksIn> => {
  const tasks = await listTasks({});
  return { event: "allFilterChosen", data: { tasks } };
};

test("Given tasks exist, some open and some done, When I choose the All filter, Then both open and done tasks are shown", async () => {
  const input = await allFilterChosenEvent();
  assert.ok(input.data.tasks.some((task) => task.done), "precondition: a done task exists");
  assert.ok(input.data.tasks.some((task) => !task.done), "precondition: an open task exists");

  const out = await handleAllFilterShowsOpenAndDoneTasks(input);

  assert.equal(out.next, "stay");
  assert.equal(out.shows.filter, "all");
  assert.ok(out.shows.tasks.some((task) => task.done), "a done task is shown");
  assert.ok(out.shows.tasks.some((task) => !task.done), "an open task is shown");
});
