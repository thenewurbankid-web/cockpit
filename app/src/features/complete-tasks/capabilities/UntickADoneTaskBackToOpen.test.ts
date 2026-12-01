import assert from "node:assert/strict";
import {
    UntickADoneTaskBackToOpen,
    untickADoneTaskBackToOpenMachine,
    untickDoneTask,
    removestaskfromdonelist,
} from "./UntickADoneTaskBackToOpen.ts";
import type {
    UntickADoneTaskBackToOpenContext,
    UntickADoneTaskBackToOpenInput,
    UntickADoneTaskBackToOpenRemoval,
    UntickADoneTaskBackToOpenResult,
} from "./UntickADoneTaskBackToOpen.ts";
import { TaskChange } from "../../../kinds/TaskChange.ts";

const input: UntickADoneTaskBackToOpenInput = { view: "open" };
const removal: UntickADoneTaskBackToOpenRemoval | undefined = undefined;
const result: UntickADoneTaskBackToOpenResult = removal;
const context: UntickADoneTaskBackToOpenContext | undefined = undefined;

assert.equal(UntickADoneTaskBackToOpen.kind, "UntickADoneTaskBackToOpen");
assert.ok(new UntickADoneTaskBackToOpen({} as never) instanceof TaskChange);
assert.ok(untickDoneTask);
assert.ok(removestaskfromdonelist);
assert.ok(untickADoneTaskBackToOpenMachine);
assert.equal(input.view, "open");
assert.equal(result, undefined);
assert.equal(context, undefined);
