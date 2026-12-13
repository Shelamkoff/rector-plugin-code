import test from 'node:test'
import assert from 'node:assert/strict'

import {
  getHighlightRuntime,
  highlightCode,
  setHighlightRuntime,
} from '../src/shared/highlightRuntime.js'

test('highlight runtime leaves an explicitly unknown language unhighlighted', (t) => {
  const original = getHighlightRuntime()
  t.after(() => setHighlightRuntime(original))
  const highlight = t.mock.fn()
  const highlightAuto = t.mock.fn(() => ({ value: 'detected', language: 'typescript' }))
  setHighlightRuntime({ getLanguage: () => false, highlight, highlightAuto })

  assert.equal(highlightCode('const value: number = 1', 'unknown'), null)
  assert.equal(highlight.mock.callCount(), 0)
  assert.equal(highlightAuto.mock.callCount(), 0)
})
