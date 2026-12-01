import test from 'node:test'
import assert from 'node:assert/strict'
import { createElement } from 'react'
import { renderToStaticMarkup } from 'react-dom/server'
import { NoPagesScreen } from './NoPagesScreen.tsx'
import type { NoPageNamedInThisPageSlotViewModel } from '../viewModels.ts'

const renderScreen = (viewModel: NoPageNamedInThisPageSlotViewModel): string =>
  renderToStaticMarkup(createElement(NoPagesScreen, viewModel))

const noPageNamedMessage = 'No page is named in this page slot'

test('No page named in This page slot: the message is rendered', () => {
  const markup = renderScreen({ message: noPageNamedMessage })
  assert.ok(markup.includes(noPageNamedMessage))
})
