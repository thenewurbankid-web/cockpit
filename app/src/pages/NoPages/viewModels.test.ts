import test from "node:test";
import assert from "node:assert/strict";
import { toViewModel } from "./viewModels.ts";
import type { NoPageNamedInThisPageSlotOut } from "./controllers/models.ts";

test("NoPageNamedInThisPageSlot view model holds the message the controller Out shows", () => {
  const out: NoPageNamedInThisPageSlotOut = {
    next: "stay",
    shows: { message: "No page named in This page slot" },
  };
  assert.deepEqual(
    toViewModel({ state: "NoPageNamedInThisPageSlot", out }),
    { message: "No page named in This page slot" },
  );
});

test("NoPageNamedInThisPageSlot with out null does not throw and gives the empty defaults", () => {
  assert.doesNotThrow(() =>
    toViewModel({ state: "NoPageNamedInThisPageSlot", out: null }),
  );
  assert.deepEqual(
    toViewModel({ state: "NoPageNamedInThisPageSlot", out: null }),
    { message: "" },
  );
});
