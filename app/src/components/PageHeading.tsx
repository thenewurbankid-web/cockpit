type PageHeadingProps = {
    title: string;
    state: string;
};

const HeadingTitle = ({ title }: { title: string }) => <h1 data-test-id="page-title">{title}</h1>;

const StateName = ({ state }: { state: string }) => <span data-test-id="state-name">{state}</span>;

const StateLabel = ({ state }: { state: string }) => (
    <div data-test-id="page-state">
        <p data-test-id="state-label">
            <StateName state={state} />
        </p>
    </div>
);

export const PageHeading = ({ title, state }: PageHeadingProps) => (
    <header>
        <HeadingTitle title={title} />
        <StateLabel state={state} />
    </header>
);
