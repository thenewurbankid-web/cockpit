import type { DeleteTaskViewModel } from "../viewModels.ts";

export type StateLabelProps = Pick<DeleteTaskViewModel, "stateLabel">;

export const StateLabel = ({ stateLabel }: StateLabelProps) => (
  <p data-test-id="state-label">
    <span data-test-id="state-name">{stateLabel}</span>
  </p>
);
