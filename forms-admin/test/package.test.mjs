// SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
import { test } from 'node:test'
import assert from 'node:assert/strict'
import fs from 'node:fs'
test('admin package uses the registered element and ships the lazy entry', () => {
  const read = (path) => fs.readFileSync(new URL('../' + path, import.meta.url), 'utf8')
  const { wippy } = JSON.parse(read('ui/package.json'))
  assert.ok(read('src/_index.yaml').includes('component_tag: ' + wippy.tagName))
  const lazy = read('static/index.js').match(/lazy-mount-[\w-]+\.js/)?.[0]
  assert.ok(lazy)
  assert.match(read('static/' + lazy), /\/api\/v1\/forms\/admin/)
})

test('Forms belongs to System and its own policy opens it', () => {
  const source = fs.readFileSync(new URL('../src/_index.yaml', import.meta.url), 'utf8')
  assert.doesNotMatch(source, /ui\.nav_item/)
  const tab = source.split('  - name: settings_tab')[1]
  assert.match(tab, /type: ui\.settings_tab/)
  assert.match(tab, /^    key: forms$/m)
  const access = tab.match(/^    access: (\S+)$/m)?.[1]
  const policy = source.split('  - name: designer\n')[1].split('  - name: ')[0]
  const granted = [...policy.split('resources:')[1].matchAll(/^ +- (\S+)$/gm)].map((match) => match[1])
  assert.ok(granted.includes(access))
  assert.deepEqual(granted.filter((id) => !id.startsWith('kickside.forms.admin:')), [])
})
