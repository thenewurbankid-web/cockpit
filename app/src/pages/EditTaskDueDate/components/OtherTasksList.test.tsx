import test from 'node:test';
import assert from 'node:assert/strict';
import { createElement } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { OtherTasksList } from './OtherTasksList.tsx';

test('Edit saved with new due date shows the other tasks list with its ids and texts', () => {
    const markup = renderToStaticMarkup(
        createElement(OtherTasksList, {
            otherTasks: [{ id: 'task-2', text: 'Pay electricity bill' }],
        }),
    );
    assert.ok(markup.includes('data-test-id="other-tasks"'));
    assert.ok(markup.includes('data-test-id="other-task"'));
    assert.ok(markup.includes('data-test-id="other-task-id"'));
    assert.ok(markup.includes('data-test-id="other-task-text"'));
    assert.ok(markup.includes('task-2'));
    assert.ok(markup.includes('Pay electricity bill'));
});
