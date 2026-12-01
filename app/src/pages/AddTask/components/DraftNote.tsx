import type { TaskTextTypedInBoxViewModel } from "../viewModels.ts";

export const DraftNote = ({ draftNote }: { draftNote: TaskTextTypedInBoxViewModel["draftNote"] }) => (
  <p data-test-id="draft-note">{draftNote}</p>
);
