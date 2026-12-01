import assert from "node:assert/strict";
import { listTasks } from "../../../services/tasks.ts";
import { ViewOpenDoneOrAllTasks } from "./ViewOpenDoneOrAllTasks.ts";
import type { ViewOpenDoneOrAllTasksInput } from "./ViewOpenDoneOrAllTasks.ts";

const today = "2026-12-01";

const capability = new ViewOpenDoneOrAllTasks({ listTasks });

const openInput: ViewOpenDoneOrAllTasksInput = { view: "open", today };
const doneInput: ViewOpenDoneOrAllTasksInput = { view: "done", today };
const allInput: ViewOpenDoneOrAllTasksInput = { view: "all", today };

const openRows = await capability.run(openInput);
assert.ok(openRows.every(({ task }) => task.done === false));

const doneRows = await capability.run(doneInput);
assert.ok(doneRows.every(({ task }) => task.done === true));

const allRows = await capability.run(allInput);
assert.equal(allRows.length, (await listTasks({})).length);

assert.ok(
  allRows.every(
    ({ task, overdue }) =>
      overdue === (task.dueDate !== null && !task.done && task.dueDate < today),
  ),
);
