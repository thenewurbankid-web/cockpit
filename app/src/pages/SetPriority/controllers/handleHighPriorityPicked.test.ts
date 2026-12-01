import { handleHighPriorityPicked } from "./handleHighPriorityPicked.ts";
import type { HighPriorityPickedIn, HighPriorityPickedOut } from "./models.ts";

const input: HighPriorityPickedIn = { event: "highPriorityPicked", data: { priority: "high" } };

export async function checkHighPriorityPicked(): Promise<HighPriorityPickedOut> {
  const out = await handleHighPriorityPicked(input);
  if (out.shows.priority !== "high") throw new Error("expected high priority shown");
  if (out.next !== "pickedPriorityShown" && out.next !== "stay") throw new Error("unexpected next state");
  return out;
}
