// SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
// Materialize the installed build input when the npm lock records an older one.
import { test } from 'node:test'
import assert from 'node:assert/strict'
import { spawnSync } from 'node:child_process'
import { copyFileSync, mkdirSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { join } from 'node:path'
import { fileURLToPath } from 'node:url'

const ROOT = fileURLToPath(new URL('..', import.meta.url))

const STUB = `#!/usr/bin/env node
const fs = require('node:fs')
const path = require('node:path')
const root = __dirname
const args = process.argv.slice(2)
fs.appendFileSync(path.join(root, 'calls.jsonl'), JSON.stringify(args) + '\\n')
if (JSON.stringify(args) === '["install"]') {
  const artifact = '.wippy/vendor/kickside/ui-kit-2.3.4.wapp'
  fs.mkdirSync(path.dirname(artifact), { recursive: true })
  fs.writeFileSync(artifact, 'native artifact')
} else if (args[0] === 'artifacts' && args[1] === 'materialize') {
  if (!fs.existsSync(args[2])) {
    console.error('selected artifact is not installed')
    process.exit(1)
  }
} else {
  console.error('unexpected native command')
  process.exit(1)
}
`

test('ui-kit uses the native lock version', (t) => {
  const root = mkdtempSync(join(tmpdir(), 'build-inputs-'))
  t.after(() => rmSync(root, { recursive: true, force: true }))
  copyFileSync(join(ROOT, 'Makefile'), join(root, 'Makefile'))
  mkdirSync(join(root, 'build-inputs'))
  writeFileSync(join(root, 'build-inputs/wippy.lock'), `modules:
  - name: example/other
    version: 9.0.0
  - name: kickside/ui-kit
    version: 2.3.4
`)
  mkdirSync(join(root, 'ui'))
  writeFileSync(join(root, 'ui/package-lock.json'), JSON.stringify({ packages: {
    '.wippy/npm/@kickside/ui-kit': { version: '1.0.0' } } }))
  const binary = join(root, 'wippy')
  writeFileSync(binary, STUB, { mode: 0o755 })
  const done = spawnSync('make', ['ui-kit', `WIPPY=${binary}`], { cwd: root, encoding: 'utf8', timeout: 30000 })
  assert.ifError(done.error)
  assert.equal(done.status, 0, done.stdout + done.stderr)
  const calls = readFileSync(join(root, 'calls.jsonl'), 'utf8').split('\n').filter(Boolean).map((line) => JSON.parse(line))
  assert.deepEqual(calls.at(-1), ['artifacts', 'materialize',
    'build-inputs/.wippy/vendor/kickside/ui-kit-2.3.4.wapp',
    'kickside.ui_kit:package_fs', '--root', 'ui/.wippy'])
})
