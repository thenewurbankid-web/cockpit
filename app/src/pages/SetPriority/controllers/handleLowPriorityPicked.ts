import type { LowPriorityPickedIn, LowPriorityPickedOut } from "./models.ts";
import { SetTaskPriorityToLowNormalOrHigh } from "../../../features/priorities/capabilities/SetTaskPriorityToLowNormalOrHigh.ts";

export async function handleLowPriorityPicked(input: LowPriorityPickedIn): Promise<LowPriorityPickedOut> {
  const capability = new SetTaskPriorityToLowNormalOrHigh();
  const result = await capability.run({ priority: input.data.priority });
  return { next: pickNextAfterLowPicked({ result }), shows: { priority: "low" } };
}

export function pickNextAfterLowPicked({ result }: { result: unknown }): LowPriorityPickedOut["next"] {
  const outcome = result as { event?: string; reopened?: boolean } | undefined;
  if (outcome?.event === "highPicked") return "highPriorityPicked";
  if (outcome?.reopened === true) return "priorityRestoredAfterReopen";
  return "stay";
}
