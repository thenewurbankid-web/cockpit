export type TodayLabelProps = {
    today: string;
};

export function TodayLabel(props: TodayLabelProps) {
    return (
        <p data-test-id="today-date">
            Today: <time dateTime={props.today}>{props.today}</time>
        </p>
    );
}
