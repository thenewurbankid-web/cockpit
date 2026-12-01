import type { OverdueTasksViewModel } from "../viewModels.ts";

type TodayDateProps = Pick<OverdueTasksViewModel, "state">;

export const formatIsoDate = ({ date }: { date: Date }): string =>
    `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, "0")}-${String(date.getDate()).padStart(2, "0")}`;

export const timeAttributes = ({ isoDate }: { isoDate: string }): Record<string, string> => ({ datetime: isoDate });

export const TodayDate = (props: TodayDateProps) => {
    const isoDate = formatIsoDate({ date: new Date() });
    return (
        <p data-test-id="today-date">
            Today: <time {...timeAttributes({ isoDate })}>{isoDate}</time>
        </p>
    );
};
