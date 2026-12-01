import type { EmptyTaskTextBoxViewModel } from "../viewModels.ts";

export function PageHeader({ pageTitle }: Pick<EmptyTaskTextBoxViewModel, "pageTitle">) {
  return (
    <header>
      <h1 data-test-id="page-title">{pageTitle}</h1>
    </header>
  );
}
