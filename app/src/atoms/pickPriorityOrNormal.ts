import type { Priority } from "../services/tasks.ts";

const knownPriorities: readonly Priority[] = ["low", "normal", "high"];

export const pickPriorityOrNormal = ({ priority }: { priority: unknown }): Priority => {
  const found = knownPriorities.find((known) => known === priority);
  return found ?? "normal";
};
