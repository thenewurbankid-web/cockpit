import type { HighPriorityPickedIn, HighPriorityPickedOut } from "./models.ts";
import { SetTaskPriorityToLowNormalOrHigh } from "../../../features/priorities/capabilities/SetTaskPriorityToLowNormalOrHigh.ts";

const toCapabilityInput = (): { priority: "high" } => ({ priority: "high" });

const runPriorityChange = (): Promise<boolean> =>
  new SetTaskPriorityToLowNormalOrHigh().run(toCapabilityInput()).then(
    () => true,
    () => false,
  );

const pickNext = ({ succeeded }: { succeeded: boolean }): "pickedPriorityShown" | "stay" =>
  succeeded ? "pickedPriorityShown" : "stay";

export async function handleHighPriorityPicked(input: HighPriorityPickedIn): Promise<HighPriorityPickedOut> {
  const succeeded = await runPriorityChange();
  return {
    next: pickNext({ succeeded }),
    shows: { priority: "high" },
  };
}
