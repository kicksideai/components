// SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'

const read = path => readFileSync(new URL(path, import.meta.url), 'utf8')
const { initialized, identity } = JSON.parse(read('../.kickside-module.json'))
assert.equal(initialized, true)

const manifest = read('../wippy.yaml')
assert.ok(manifest.includes(`organization: ${identity.organization}\n`))
assert.ok(manifest.includes(`module: ${identity.module}\n`))
assert.doesNotMatch(manifest, /^version:/m)
assert.match(manifest, /^\s*- test\/\*\*$/m)
assert.match(manifest, /^\s*- test:\*\*$/m)

const root = read('../src/_index.yaml')
assert.ok(root.includes(`namespace: ${identity.namespace}\n`))
assert.match(root, /- name: target_db\n  kind: ns\.requirement\n  default: app:db\n/)
assert.match(root, /- name: api_router\n  kind: ns\.requirement\n  default: app:api\n/)

const security = read('../src/security/_index.yaml')
assert.match(security, /\bintent: module_access\b/)
assert.match(security, /default: kickside\.security\.groups:members/)
assert.match(security, /value_kind: security\.scope/)

const lines = read('../README.md').split('\n')
let fenced = false
for (let index = 0; index < lines.length - 1; index += 1) {
  if (/^\s*(```|~~~)/.test(lines[index])) fenced = !fenced
  if (!fenced && /^\s*\|.*\|\s*$/.test(lines[index])) {
    assert.doesNotMatch(lines[index + 1], /^\s*\|(?:\s*:?-{3,}:?\s*\|)+\s*$/, 'Hub cannot render Markdown pipe tables')
  }
}
console.log(`Module checks passed for ${identity.organization}/${identity.module}`)
