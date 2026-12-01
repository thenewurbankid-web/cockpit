import { normalizeTaskText } from "../atoms/normalizeTaskText.ts";
import { isBlankText } from "../atoms/isBlankText.ts";

export const checkTaskTextBlank = ({ text }: { text: string }): boolean => {
  const normalized = normalizeTaskText({ text });
  return isBlankText({ text: normalized });
};
