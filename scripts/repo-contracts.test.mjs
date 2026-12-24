// SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
// Rules of this repository. The rules that every repository keeps are in kicksideai/.github, actions/repo-rules.
import { test } from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { fileURLToPath } from 'node:url'
import { parse } from 'yaml'
import { checkRepoModuleReadmes, validateModuleReadme } from './module-readmes.mjs'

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

test('module README guard rejects missing, traversing, empty, or dev-stub Hub READMEs', () => {
  assert.ok(validateModuleReadme({ modulePath: 'demo', definitionFile: 'demo/src/_index.yaml', readmeDecl: undefined, readmeFile: 'demo/src/README.md', readmeContent: '# Demo\n' + 'x'.repeat(100) }).length > 0)
  assert.ok(validateModuleReadme({ modulePath: 'demo', definitionFile: 'demo/src/_index.yaml', readmeDecl: 'file://../README.md', readmeFile: 'demo/src/README.md', readmeContent: '# Demo\n' + 'x'.repeat(100) }).length > 0)
  assert.ok(validateModuleReadme({ modulePath: 'demo', definitionFile: 'demo/src/_index.yaml', readmeDecl: 'file://README.md', readmeFile: 'demo/src/README.md', readmeContent: null }).length > 0)
  assert.ok(validateModuleReadme({ modulePath: 'demo', definitionFile: 'demo/src/_index.yaml', readmeDecl: 'file://README.md', readmeFile: 'demo/src/README.md', readmeContent: '# Demo source\n\nSee the package README for installation and usage across hosts.' }).length > 0)
  assert.deepEqual(validateModuleReadme({ modulePath: 'demo', definitionFile: 'demo/src/_index.yaml', readmeDecl: 'file://README.md', readmeFile: 'demo/src/README.md', readmeContent: '# kickside/demo\n\nUser-facing overview of what this module provides and how to install it.' }), [])
})

test('every published module declares and ships a non-empty user-facing Hub README', () => {
  const root = fileURLToPath(new URL('..', import.meta.url))
  const findings = checkRepoModuleReadmes(root, { parseYaml: text => parse(text, { version: '1.1', maxAliasCount: -1 }) })
  assert.deepEqual(findings, [])
})
