'use strict'

const assert = require('node:assert')
const test = require('node:test')
const stream = require('../../lib/ours/index')

// readable-stream 2 had one file per class, and packages such as lazystream and through2 0.x load them.
test('each class can be required on its own', () => {
  assert.strictEqual(require('../../readable'), stream)
  assert.strictEqual(require('../../writable'), stream.Writable)
  assert.strictEqual(require('../../duplex'), stream.Duplex)
  assert.strictEqual(require('../../transform'), stream.Transform)
  assert.strictEqual(require('../../passthrough'), stream.PassThrough)
})

test('every stream is an instance of the Stream that Node ships', () => {
  const { Stream } = require('node:stream')
  for (const name of ['Readable', 'Writable', 'Duplex', 'Transform', 'PassThrough']) {
    assert.ok(new stream[name]() instanceof Stream, name)
  }
})
