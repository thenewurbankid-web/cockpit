import type { NoPageNamedInThisPageSlotViewModel } from '../viewModels.ts';

export function NoPagesScreen({ message }: NoPageNamedInThisPageSlotViewModel) {
    return (
        <main data-test-id="no-pages-screen">
            <p data-test-id="no-pages-message">{message}</p>
        </main>
    );
}
