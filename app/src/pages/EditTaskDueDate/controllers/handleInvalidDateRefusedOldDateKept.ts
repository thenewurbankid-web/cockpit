import type { InvalidDateRefusedOldDateKeptIn, InvalidDateRefusedOldDateKeptOut } from "./models.ts";

export async function handleInvalidDateRefusedOldDateKept(input: InvalidDateRefusedOldDateKeptIn): Promise<InvalidDateRefusedOldDateKeptOut> {
  return {
    next: "stay",
    shows: {
      dueDate: null,
      message: `"${input.data.dueDate}" is not a real date. The old due date was kept.`,
    },
  };
}
