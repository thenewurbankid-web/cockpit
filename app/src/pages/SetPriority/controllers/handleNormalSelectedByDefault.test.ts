import assert from "node:assert/strict";
import { handleNormalSelectedByDefault } from "./handleNormalSelectedByDefault.ts";
import type { NormalSelectedByDefaultIn } from "./models.ts";

const input: NormalSelectedByDefaultIn = { event: "start", data: { priority: "normal" } };

const out = await handleNormalSelectedByDefault(input);

assert.equal(out.shows.priority, "normal");
assert.ok(
    ["priorityLeftAtDefault", "lowPriorityPicked", "normalRestoredAfterReopen", "stay"].includes(out.next),
);
