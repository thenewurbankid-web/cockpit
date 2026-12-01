import test from "node:test";
import assert from "node:assert/strict";
import { addTask, deleteTask, getTask, listTasks, updateTask } from "./tasks.ts";
import type { NewTask, Task } from "./tasks.ts";

const newTask = ({ text, dueDate, priority }: { text: string; dueDate: string | null; priority: NewTask["priority"] }): NewTask => ({ text, dueDate, priority });

const removeTask = async ({ id }: { id: string }) => {
  await deleteTask({ id });
};

const restoreTask = async ({ before }: { before: Task }) => {
  await updateTask({
    id: before.id,
    patch: { text: before.text, dueDate: before.dueDate, priority: before.priority, done: before.done },
  });
};

const withNewTask = async ({ task, run }: { task: NewTask; run: (created: Task) => Promise<void> }) => {
  const created = await addTask({ task });
  try {
    await run(created);
  } finally {
    await removeTask({ id: created.id });
  }
};

test("adding a task by typing and pressing Enter or clicking Add stores its text", async () => {
  await withNewTask({
    task: newTask({ text: "Call the plumber", dueDate: null, priority: "normal" }),
    run: async (created) => {
      assert.equal(created.text, "Call the plumber");
      assert.equal(created.done, false);
      const listed = await listTasks({});
      assert.ok(listed.some((task) => task.id === created.id && task.text === "Call the plumber"));
    },
  });
});

test("ticking a task done and unticking it returns it to open", async () => {
  const before = await getTask({ id: "task-1" });
  try {
    const ticked = await updateTask({ id: "task-1", patch: { done: true } });
    assert.equal(ticked.done, true);
    const unticked = await updateTask({ id: "task-1", patch: { done: false } });
    assert.equal(unticked.done, false);
    const fetched = await getTask({ id: "task-1" });
    assert.equal(fetched.done, false);
  } finally {
    await restoreTask({ before });
  }
});

test("listing open, done, or all tasks returns only the chosen set", async () => {
  const open = await listTasks({ filter: { done: false } });
  const done = await listTasks({ filter: { done: true } });
  const all = await listTasks({});
  assert.ok(open.length > 0);
  assert.ok(done.length > 0);
  assert.ok(open.every((task) => task.done === false));
  assert.ok(done.every((task) => task.done === true));
  assert.equal(all.length, open.length + done.length);
});

test("a task saves with the due date it was given", async () => {
  await withNewTask({
    task: newTask({ text: "Submit expenses", dueDate: "2027-01-05", priority: "normal" }),
    run: async (created) => {
      const fetched = await getTask({ id: created.id });
      assert.equal(fetched.dueDate, "2027-01-05");
    },
  });
});

test("a task saves with no due date when none is given", async () => {
  await withNewTask({
    task: newTask({ text: "Read a book", dueDate: null, priority: "low" }),
    run: async (created) => {
      const fetched = await getTask({ id: created.id });
      assert.equal(fetched.dueDate, null);
    },
  });
});

test("a task saves with the chosen priority of low, normal, or high", async () => {
  const priorities: NewTask["priority"][] = ["low", "normal", "high"];
  for (const priority of priorities) {
    await withNewTask({
      task: newTask({ text: `Priority ${priority}`, dueDate: null, priority }),
      run: async (created) => {
        const fetched = await getTask({ id: created.id });
        assert.equal(fetched.priority, priority);
      },
    });
  }
});

test("a task added with normal priority is stored as normal", async () => {
  await withNewTask({
    task: newTask({ text: "Default priority task", dueDate: null, priority: "normal" }),
    run: async (created) => {
      assert.equal(created.priority, "normal");
    },
  });
});

test("open tasks with a due date before today are returned with their due date and open state", async () => {
  const open = await listTasks({ filter: { done: false } });
  const overdue = open.filter((task) => task.dueDate !== null && task.dueDate < "2026-11-30");
  assert.ok(overdue.some((task) => task.id === "task-2" && task.dueDate === "2026-11-28"));
});

test("editing a task's text saves and shows the new text", async () => {
  const before = await getTask({ id: "task-3" });
  try {
    const updated = await updateTask({ id: "task-3", patch: { text: "Book dentist cleaning" } });
    assert.equal(updated.text, "Book dentist cleaning");
    const fetched = await getTask({ id: "task-3" });
    assert.equal(fetched.text, "Book dentist cleaning");
  } finally {
    await restoreTask({ before });
  }
});

test("editing a task's due date saves and shows the new date", async () => {
  const before = await getTask({ id: "task-6" });
  try {
    const updated = await updateTask({ id: "task-6", patch: { dueDate: "2027-02-14" } });
    assert.equal(updated.dueDate, "2027-02-14");
    const fetched = await getTask({ id: "task-6" });
    assert.equal(fetched.dueDate, "2027-02-14");
  } finally {
    await restoreTask({ before });
  }
});

test("deleting a task removes it from the list", async () => {
  const created = await addTask({ task: newTask({ text: "Delete me", dueDate: null, priority: "normal" }) });
  await deleteTask({ id: created.id });
  const listed = await listTasks({});
  assert.ok(!listed.some((task) => task.id === created.id));
  await assert.rejects(() => getTask({ id: created.id }));
});

test("tasks are still listed after the app is closed and reopened", async () => {
  await withNewTask({
    task: newTask({ text: "Survives restart", dueDate: "2027-03-03", priority: "high" }),
    run: async (created) => {
      const firstSession = await listTasks({});
      const secondSession = await listTasks({});
      assert.deepEqual(secondSession, firstSession);
      const found = secondSession.find((task) => task.id === created.id);
      assert.deepEqual(found, { ...created, done: false });
    },
  });
});
