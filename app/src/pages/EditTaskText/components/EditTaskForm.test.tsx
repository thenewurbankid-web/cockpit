import test from 'node:test';
import assert from 'node:assert/strict';
import { createElement } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { EditTaskForm } from './EditTaskForm.tsx';
import type { EditTaskTextViewModel } from '../viewModels.ts';

const noop = () => {};

const viewModelFor = ({ state, text, message, showsMessage }: { state: EditTaskTextViewModel['state']; text: string; message: string | null; showsMessage: boolean }) =>
    ({ taskId: 'task-1', state, text, message, showsMessage }) as EditTaskTextViewModel;

const renderForm = ({ viewModel }: { viewModel: EditTaskTextViewModel }) =>
    renderToStaticMarkup(createElement(EditTaskForm, { ...viewModel, onTextChange: noop, onSave: noop, onCancel: noop }));

const assertOwnedTestIdsRendered = ({ html }: { html: string }) => {
    assert.ok(html.includes('data-test-id="edit-task-form"'));
    assert.ok(html.includes('data-test-id="edit-task-form-task-1"'));
};

test('Edit form showing current task text renders its owned test ids', () => {
    const viewModel = viewModelFor({ state: 'EditFormShowingCurrentTaskText', text: 'Buy groceries for the week', message: null, showsMessage: false });
    assertOwnedTestIdsRendered({ html: renderForm({ viewModel }) });
});

test('Edited text entered, unsaved renders its owned test ids', () => {
    const viewModel = viewModelFor({ state: 'EditedTextEnteredUnsaved', text: 'Buy oat milk', message: null, showsMessage: false });
    assertOwnedTestIdsRendered({ html: renderForm({ viewModel }) });
});

test('Empty text blocked with text required message renders its owned test ids', () => {
    const viewModel = viewModelFor({ state: 'EmptyTextBlockedWithTextRequiredMessage', text: '', message: 'Text is required', showsMessage: true });
    assertOwnedTestIdsRendered({ html: renderForm({ viewModel }) });
});

test('Saved task showing new text renders its owned test ids', () => {
    const viewModel = viewModelFor({ state: 'SavedTaskShowingNewText', text: 'Buy oat milk', message: null, showsMessage: false });
    assertOwnedTestIdsRendered({ html: renderForm({ viewModel }) });
});

test('Edit cancelled original text kept renders its owned test ids', () => {
    const viewModel = viewModelFor({ state: 'EditCancelledOriginalTextKept', text: 'Buy groceries for the week', message: null, showsMessage: false });
    assertOwnedTestIdsRendered({ html: renderForm({ viewModel }) });
});
