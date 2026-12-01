import test from 'node:test'
import assert from 'node:assert/strict'
import { renderToStaticMarkup } from 'react-dom/server'
import { createElement } from 'react'
import { NoPageMessage } from './NoPageMessage.tsx'

test('No page named in This page slot shows the message', () => {
  const html = renderToStaticMarkup(
    createElement(NoPageMessage, {
      message: 'No page is named in the This page slot.',
    }),
  )
  assert.match(html, /data-test-id="no-page-message"/)
  assert.match(html, /No page is named in the This page slot\./)
})
