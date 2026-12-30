// SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
import { test } from 'node:test'
import assert from 'node:assert/strict'
import fs from 'node:fs'
test('admin package uses the registered element and ships the lazy entry', () => {
  const read = (path) => fs.readFileSync(new URL('../' + path, import.meta.url), 'utf8')
  const { wippy } = JSON.parse(read('ui/package.json'))
  assert.ok(read('src/_index.yaml').includes('component_tag: ' + wippy.tagName))
  const lazy = read('static/index.js').match(/App-[\w-]+\.js/)?.[0]
  assert.ok(lazy)
  assert.match(read('static/' + lazy), /\/api\/v1\/forms\/admin/)
})
