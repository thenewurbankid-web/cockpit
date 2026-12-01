import { test } from "node:test";
import assert from "node:assert/strict";
import { AddTaskByTypingAndPressingEnter } from "./AddTaskByTypingAndPressingEnter.ts";
import type { AddTaskByTypingAndPressingEnterInput } from "./AddTaskByTypingAndPressingEnter.ts";
import { addTask } from "../../../services/tasks.ts";

test("blank text is refused and nothing is saved", async () => {
    const capability = new AddTaskByTypingAndPressingEnter({ deps: { addTask } });
    const input: AddTaskByTypingAndPressingEnterInput = { text: "   " };
    await assert.rejects(capability.run(input));
});

test("typed text is saved as an open normal-priority task", async () => {
    const capability = new AddTaskByTypingAndPressingEnter({ deps: { addTask } });
    const input: AddTaskByTypingAndPressingEnterInput = { text: "Buy milk" };
    const task = await capability.run(input);
    assert.equal(task.text, "Buy milk");
    assert.equal(task.priority, "normal");
    assert.equal(task.done, false);
});
