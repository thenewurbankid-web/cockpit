import test from 'node:test';
import assert from 'node:assert/strict';
import { createElement } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { TaskTextField } from './TaskTextField.tsx';

type TaskTextFieldTestProps = Parameters<typeof TaskTextField>[0] & { taskId: string };

const render = (props: TaskTextFieldTestProps): string => renderToStaticMarkup(createElement(TaskTextField, props));

const hasTestId = (html: string, id: string): boolean => html.includes(`data-test-id="${id}"`);

test('edit form showing current task text renders edit-text-input', () => {
    const html = render({
        taskId: 'task-1',
        text: 'Buy groceries for the week',
        message: null,
        showsMessage: false,
        state: 'EditFormShowingCurrentTaskText',
    });
    assert.ok(hasTestId(html, 'edit-text-input'));
});

test('edited text entered unsaved renders edit-task-text-input', () => {
    const html = render({
        taskId: 'task-1',
        text: 'Buy oat milk',
        message: null,
        showsMessage: false,
        state: 'EditedTextEnteredUnsaved',
    });
    assert.ok(hasTestId(html, 'edit-task-text-input'));
});

test('empty text blocked with text required message renders task-text-input and text-required-message', () => {
    const html = render({
        taskId: 'task-1',
        text: '',
        message: 'Text is required',
        showsMessage: true,
        state: 'EmptyTextBlockedWithTextRequiredMessage',
    });
    assert.ok(hasTestId(html, 'task-text-input'));
    assert.ok(hasTestId(html, 'text-required-message'));
    assert.ok(html.includes('Text is required'));
});
