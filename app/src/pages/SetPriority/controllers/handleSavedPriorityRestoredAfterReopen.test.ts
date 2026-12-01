import test from "node:test";
import assert from "node:assert/strict";
import { handleSavedPriorityRestoredAfterReopen } from "./handleSavedPriorityRestoredAfterReopen.ts";
import { addTask, deleteTask, getTask, updateTask } from "../../../services/tasks.ts";

test("Priority kept after coming back", async () => {
  const created = await addTask({ task: { text: "Priority kept after reopen", dueDate: null, priority: "normal" } });
  try {
    for (const priority of ["low", "high"] as const) {
      await updateTask({ id: created.id, patch: { priority } });
      const reopened = await getTask({ id: created.id });
      const out = await handleSavedPriorityRestoredAfterReopen({ event: "priorityRestoredAfterReopen", data: { priority: reopened.priority } });
      assert.equal(reopened.priority, priority);
      assert.deepEqual(out, { next: "stay", shows: { priority } });
    }
  } finally {
    await deleteTask({ id: created.id });
  }
});

test("Done state and details survive reopen", async () => {
  const created = await addTask({ task: { text: "Done state and details survive reopen", dueDate: "2026-12-05", priority: "high" } });
  try {
    await updateTask({ id: created.id, patch: { done: true } });
    const reopened = await getTask({ id: created.id });
    const out = await handleSavedPriorityRestoredAfterReopen({ event: "priorityRestoredAfterReopen", data: { priority: reopened.priority } });
    assert.equal(reopened.done, true);
    assert.equal(reopened.dueDate, "2026-12-05");
    assert.equal(reopened.priority, "high");
    assert.deepEqual(out, { next: "stay", shows: { priority: "high" } });
  } finally {
    await deleteTask({ id: created.id });
  }
});
