import type { NoPageNamedInThisPageSlotViewModel } from '../viewModels.ts';

export function NoPageMessage(props: NoPageNamedInThisPageSlotViewModel) {
    return <p data-test-id="no-page-message">{props.message}</p>;
}
