// SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
import test from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
const read = file => readFileSync(new URL('../' + file, import.meta.url), 'utf8')
test('the isolated listener ships the same renderer as the workspace', () => {
  for (const file of ['core.js', 'element.js', 'form.css']) {
    assert.equal(read('static/' + file), read('../forms/static/' + file))
  }
  for (const template of ['shell', 'split']) {
    const shell = read('src/' + template + '.jet')
    assert.match(shell, /<kickside-form>/)
    assert.match(shell, /src="\/assets\/page.js"/)
  }
})
