import test from 'node:test';
import assert from 'node:assert/strict';
import { createElement } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { SaveAndCancelButtons } from './SaveAndCancelButtons.tsx';

const renderButtons = ({ onSave, onCancel }: { onSave: () => void; onCancel: () => void }): string =>
    renderToStaticMarkup(createElement(SaveAndCancelButtons, { onSave, onCancel }));

const noop = (): void => {};

test('Edit form showing current task text renders the save button', () => {
    const html = renderButtons({ onSave: noop, onCancel: noop });
    assert.ok(html.includes('data-test-id="save-button"'));
});

test('Edit form showing current task text renders the cancel button', () => {
    const html = renderButtons({ onSave: noop, onCancel: noop });
    assert.ok(html.includes('data-test-id="cancel-button"'));
});

test('Edited text entered, unsaved renders the edit task save button', () => {
    const html = renderButtons({ onSave: noop, onCancel: noop });
    assert.ok(html.includes('data-test-id="edit-task-save-button"'));
});

test('Edited text entered, unsaved renders the edit task cancel button', () => {
    const html = renderButtons({ onSave: noop, onCancel: noop });
    assert.ok(html.includes('data-test-id="edit-task-cancel-button"'));
});
