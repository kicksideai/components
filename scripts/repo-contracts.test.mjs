// SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
// Rules of this repository. The rules that every repository keeps are in kicksideai/.github, actions/repo-rules.
import { test } from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { parse } from 'yaml'

const read = path => readFileSync(new URL(`../${path}`, import.meta.url), 'utf8')
const load = path => parse(read(path), { version: '1.1', maxAliasCount: -1 })
const dependencies = path => load(path).entries.filter(entry => entry.kind === 'ns.dependency').map(entry => entry.component)

test('the agent onboarding interface takes what the host provides as peer dependencies', () => {
  const peers = Object.keys(JSON.parse(read('agent-onboarding/ui/package.json')).peerDependencies ?? {})
  assert.deepEqual(['vue', '@wippy-fe/proxy'].filter(name => !peers.includes(name)), [])
})

test('the agent onboarding plugin does not install the application', () => {
  for (const path of ['agent-onboarding/src/_index.yaml', 'agent-onboarding/test/_index.yaml']) {
    assert.ok(!dependencies(path).includes('kickside/kickside'), `${path} depends on kickside/kickside`)
  }
})

test('the npm lock of agent onboarding holds published packages only', () => {
  const { packages } = JSON.parse(read('agent-onboarding/ui/package-lock.json'))
  const linked = Object.entries(packages)
    .filter(([name, value]) => name && (!name.startsWith('node_modules/') || value.link))
    .filter(([name, value]) => name !== '.wippy/npm/@kickside/ui-kit' && value.resolved !== '.wippy/npm/@kickside/ui-kit')
    .map(([name]) => name)
  assert.deepEqual(linked, [])
  assert.match(read('agent-onboarding/build-inputs/wippy.lock'), /name:\s*kickside\/ui-kit\b/)
})

test('research depends on Blocks and resumes through it', () => {
  assert.ok(dependencies('research/src/_index.yaml').includes('kickside/blocks'), 'research/src/_index.yaml lacks kickside/blocks')
  assert.match(read('research/src/blocks/block_signal.lua'), /kickside\.blocks:resume\b/)
})
