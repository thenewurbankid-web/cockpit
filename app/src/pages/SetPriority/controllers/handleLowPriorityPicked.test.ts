import type { LowPriorityPickedIn, LowPriorityPickedOut } from "./models.ts";
import { handleLowPriorityPicked, pickNextAfterLowPicked } from "./handleLowPriorityPicked.ts";

function expectEqual<T>({ actual, expected, label }: { actual: T; expected: T; label: string }): void {
  if (actual !== expected) {
    throw new Error(`${label}: expected ${String(expected)}, got ${String(actual)}`);
  }
}

async function testShowsLowPriority(): Promise<void> {
  const input: LowPriorityPickedIn = { event: "lowPriorityPicked", data: { priority: "low" } };
  const output: LowPriorityPickedOut = await handleLowPriorityPicked(input);
  expectEqual({ actual: output.shows.priority, expected: "low", label: "shows.priority" });
}

function testHighEventRoutesToHighPriorityPicked(): void {
  expectEqual({
    actual: pickNextAfterLowPicked({ result: { event: "highPicked" } }),
    expected: "highPriorityPicked",
    label: "next after highPicked",
  });
}

function testReopenedRoutesToRestored(): void {
  expectEqual({
    actual: pickNextAfterLowPicked({ result: { reopened: true } }),
    expected: "priorityRestoredAfterReopen",
    label: "next after reopened",
  });
}

function testOtherResultStays(): void {
  expectEqual({
    actual: pickNextAfterLowPicked({ result: undefined }),
    expected: "stay",
    label: "next with no result",
  });
}

await testShowsLowPriority();
testHighEventRoutesToHighPriorityPicked();
testReopenedRoutesToRestored();
testOtherResultStays();
