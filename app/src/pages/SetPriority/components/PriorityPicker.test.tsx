import test from 'node:test'
import assert from 'node:assert/strict'
import { renderToStaticMarkup } from 'react-dom/server'
import { createElement } from 'react'
import { PriorityPicker } from './PriorityPicker.tsx'
import type { PriorityOption, PriorityView } from '../viewModels.ts'

const priorityValues = ['low', 'normal', 'high'] as const

const labelOf = ({ value }: { value: string }) => value.charAt(0).toUpperCase() + value.slice(1)

const optionsChecked = ({ checked }: { checked: (typeof priorityValues)[number] }): PriorityOption[] =>
  priorityValues.map((value) => ({ value, label: labelOf({ value }), checked: value === checked }))

const renderPicker = ({ view }: { view: PriorityView }) =>
  renderToStaticMarkup(createElement(PriorityPicker, { ...view, onPick: () => {} }))

const hasTestId = ({ html, id }: { html: string; id: string }) => html.includes(`data-test-id="${id}"`)

test('normal selected by default renders the form and priority radios', () => {
  const html = renderPicker({
    view: { priorityText: 'Priority: normal', options: optionsChecked({ checked: 'normal' }) },
  })
  for (const id of ['priority-form', 'priority-low', 'priority-normal', 'priority-high']) {
    assert.ok(hasTestId({ html, id }), `missing ${id}`)
  }
})

test('low priority picked renders the form and priority radios', () => {
  const html = renderPicker({
    view: { priorityText: 'Priority: low', options: optionsChecked({ checked: 'low' }) },
  })
  for (const id of ['priority-form', 'priority-low', 'priority-normal', 'priority-high']) {
    assert.ok(hasTestId({ html, id }), `missing ${id}`)
  }
})

test('high priority picked renders the form and priority radios', () => {
  const html = renderPicker({
    view: { priorityText: 'Priority: high', options: optionsChecked({ checked: 'high' }) },
  })
  for (const id of ['priority-form', 'priority-low', 'priority-normal', 'priority-high']) {
    assert.ok(hasTestId({ html, id }), `missing ${id}`)
  }
})
