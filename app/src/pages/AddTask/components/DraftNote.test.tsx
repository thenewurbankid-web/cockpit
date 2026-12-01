import test from 'node:test'
import assert from 'node:assert/strict'
import { createElement } from 'react'
import { renderToStaticMarkup } from 'react-dom/server'
import { DraftNote } from './DraftNote.tsx'

const draftNote = 'Draft only: no id until the task is saved. Task text is typed in the box; the list is not shown in this state.'

test('Task text typed in box shows the draft note with its data-test-id', () => {
  const html = renderToStaticMarkup(createElement(DraftNote, { draftNote }))
  assert.ok(html.includes('data-test-id="draft-note"'))
})

test('Task text typed in box shows the draft-only wording', () => {
  const html = renderToStaticMarkup(createElement(DraftNote, { draftNote }))
  assert.ok(html.includes(draftNote))
})
