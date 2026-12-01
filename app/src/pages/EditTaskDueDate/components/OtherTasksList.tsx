type OtherTask = {
    id: string;
    text: string;
};

type OtherTasksListProps = {
    otherTasks: OtherTask[];
};

export function OtherTasksList({ otherTasks }: OtherTasksListProps) {
    return (
        <section data-test-id="other-tasks">
            <h2>Other tasks</h2>
            <ul>
                {otherTasks.map((task) => (
                    <li key={task.id} data-test-id="other-task">
                        <span data-test-id="other-task-id">{task.id}</span>
                        <span data-test-id="other-task-text">{task.text}</span>
                    </li>
                ))}
            </ul>
        </section>
    );
}
