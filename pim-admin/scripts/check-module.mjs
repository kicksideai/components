// SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
import assert from 'node:assert/strict'
import { readFileSync, readdirSync, existsSync } from 'node:fs'
import { resolve, dirname, relative, sep } from 'node:path'
import { fileURLToPath } from 'node:url'
import { execFileSync } from 'node:child_process'
import { createRequire } from 'node:module'

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..')
const { parse } = createRequire(resolve(root, 'ui/package.json'))('yaml')
const { identity } = JSON.parse(readFileSync(resolve(root, '.kickside-module.json'), 'utf8'))
const read = path => readFileSync(resolve(root, path), 'utf8')
const walk = directory => readdirSync(directory, { withFileTypes: true }).flatMap(entry => {
  const path = resolve(directory, entry.name)
  if (entry.isDirectory() && [".git", ".wippy", "node_modules"].includes(entry.name)) return []
  return entry.isDirectory() ? walk(path) : [path]
})
const markdownFiles = walk(root).filter(path => path.endsWith('.md'))
for (const page of markdownFiles) {
  const markdown = readFileSync(page, 'utf8')
  const sourceRelative = relative(root, page).split(sep).join('/')
  const lines = markdown.split('\n')
  let fenced = false
  for (let index = 0; index + 1 < lines.length; index += 1) {
    if (/^\s*(```|~~~)/.test(lines[index])) { fenced = !fenced; continue }
    if (!fenced && /^\s*\|.*\|\s*$/.test(lines[index])
        && /^\s*\|(?:\s*:?-{3,}:?\s*\|)+\s*$/.test(lines[index + 1])) {
      assert.fail(`${sourceRelative}:${index + 1} uses a pipe table unsupported by the Hub renderer`)
    }
  }
  for (const match of markdown.matchAll(/\[[^\]]*\]\(([^)]+)\)/g)) {
    const target = match[1].trim().replace(/^<|>$/g, '')
    if (!target || target.startsWith('#') || /^[a-z][a-z0-9+.-]*:/i.test(target)) continue
    const fileTarget = target.split('#', 1)[0]
    if (!fileTarget) continue
    const resolved = resolve(dirname(page), decodeURIComponent(fileTarget))
    if (!resolved.startsWith(`${root}${sep}`) || !existsSync(resolved)) assert.fail(`${sourceRelative} has a broken local link: ${target}`)
  }
}

const registryFiles = walk(resolve(root, 'src')).filter(path => path.endsWith('.yaml'))
assert(registryFiles.every(path => path.endsWith(`${sep}_index.yaml`)), 'one registry index per folder')
const source = registryFiles.map(path => parse(readFileSync(path, 'utf8')))
assert.equal(new Set(source.map(doc => doc.namespace)).size, source.length, 'one registry index per namespace')
const entries = source.flatMap(doc => doc.entries.map(entry => ({ ...entry, id: `${doc.namespace}:${entry.name}` })))
const manifest = parse(read('wippy.yaml'))
assert.equal(manifest.organization, identity.organization)
assert.equal(manifest.module, identity.module)
assert.equal(manifest.version, undefined)
assert.deepEqual(manifest.embed, ['kickside.pim.admin:ui_fs'])
assert.equal(entries.filter(entry => entry.kind === 'ns.definition').length, 1)
assert(source.every(doc => doc.namespace === identity.namespace || doc.namespace.startsWith(identity.namespace + '.')))
for (const requirement of entries.filter(entry => entry.kind === 'ns.requirement')) {
  assert(requirement.meta?.value_kind, requirement.id)
  assert(!/^app[:.]/.test(requirement.default ?? ''), requirement.id)
}
const dependencies = entries.filter(entry => entry.kind === 'ns.dependency')
assert.equal(dependencies.find(dep => dep.component === 'kickside/pim')?.version, '>=0.1.10')
assert.equal(dependencies.find(dep => dep.component === 'kickside/widgets')?.version, '>=0.1.74')
for (const dep of dependencies.filter(dep => !['kickside/pim', 'kickside/widgets'].includes(dep.component))) {
  assert.equal(dep.version, '*', dep.id)
}
for (const pattern of ['test/**', 'test:**', 'wippy.lock', 'ui/build-inputs/**', 'ui/node_modules/**', 'static/*.map']) assert(manifest.exclude.includes(pattern), pattern)
const owned = new Map(entries.map(entry => [entry.id, entry]))
const endpoints = entries.filter(entry => entry.kind === 'http.endpoint')
assert.deepEqual(endpoints.map(entry => `${entry.method} ${entry.path}`).sort(), [
  'GET /pim-admin/catalogs/{id}/policy_defaults',
  'POST /pim-admin/catalogs/{id}/principal_labels',
])
const access = owned.get('kickside.pim.admin.security:member_endpoints').policy
const runtime = owned.get('kickside.pim.admin.security:module_runtime').policy
assert.equal(access.actions, 'access')
assert.deepEqual(runtime.actions, ['registry.get', 'funcs.call'])
assert.deepEqual([...access.resources].sort(), [
  'kickside.pim.admin:admin', 'kickside.pim.admin:catalog_settings', 'kickside.pim.admin:ui_static',
  ...endpoints.map(entry => entry.id),
].sort())
assert.deepEqual([...runtime.resources].sort(), endpoints.flatMap(entry => [entry.id, `kickside.pim.admin.api:${entry.func}`]).sort())
for (const endpoint of endpoints) {
  const handler = owned.get(`kickside.pim.admin.api:${endpoint.func}`)
  assert.equal(handler?.kind, 'function.lua', endpoint.id)
  assert(read('src/api/' + handler.source.replace('file://', '')).includes(`function M.${handler.method}(`))
}
for (const policy of entries.filter(entry => entry.kind === 'security.policy')) {
  assert(Array.isArray(policy.policy.resources))
  assert(policy.policy.resources.every(id => owned.has(id)), policy.id)
}
assert.equal(owned.get('kickside.pim.admin.security:user_security_scope').default, 'kickside.security.groups:members')
assert.deepEqual(entries.filter(entry => entry.meta?.type === 'view.component').map(entry => entry.name).sort(), ['admin', 'catalog_settings'])
assert.equal(entries.filter(entry => entry.meta?.type === 'ui.nav_item').length, 0)
const tab = owned.get('kickside.pim.admin:settings_tab')
assert.equal(tab.component_tag, 'kickside-pim-admin')
assert.equal(tab.access, 'kickside.pim.admin.api:defaults.endpoint')
for (const view of entries.filter(entry => entry.meta?.type === 'view.component')) {
  assert.equal(view.meta.base_path, 'kickside-pim-admin')
  assert(view.meta.announced && view.meta.auto_register)
  assert(existsSync(resolve(root, 'static', view.meta.entry_point)))
}
const entryFiles = entries.filter(entry => entry.meta?.type === 'view.component').map(entry => entry.meta.entry_point)
for (const file of entryFiles) {
  const bundle = read('static/' + file)
  assert(bundle.includes('import.meta.url') && /export\s*\{[^}]*\bwebComponent\b/.test(bundle), `${file} keeps its own URL and webComponent export`)
  assert(/import\("\.\/[^"]+\.js"\)/.test(bundle), `${file} loads its root lazily`)
}
for (const file of walk(resolve(root, 'static'))) {
  const chunk = relative(root, file)
  assert(!file.endsWith('.map'), `${chunk} is a source map in the embedded UI`)
  if (!file.endsWith('.js')) continue
  const bundle = readFileSync(file, 'utf8')
  assert.doesNotMatch(bundle, /^\s*\/\/[#@]\s*sourceMappingURL=/m, `${chunk} references a source map`)
  const imports = [...bundle.matchAll(/(?:from|import)\s*\(?\s*"\.\/([^"]+)"/g)].map(match => match[1])
  assert(!imports.some(name => entryFiles.includes(name)), `${chunk} imports an entry file`)
}
for (const name of ['index.js', 'product.js', 'layout.js', 'history.js']) assert(!existsSync(resolve(root, 'static', name)), name)
const harness = parse(read('test/.wippy.yaml'))
assert.equal(harness.workspace.replacements['kickside/pim-admin'], '..')
assert.equal(harness.profiles['local-pim'].workspace.replacements['kickside/pim'], '../../pim')
assert.deepEqual(Object.keys(harness.workspace.replacements), ['kickside/pim-admin'])
if (process.argv.includes('--structure-only')) {
  console.log('pim-admin: 0 findings')
  process.exit(0)
}
const lock = parse(read('test/wippy.lock'))
const floors = { 'kickside/component': '0.3.20', 'kickside/core': '0.3.17', 'kickside/jobs': '0.1.80', 'kickside/widgets': '0.1.74' }
const version = value => value.split('.').map(Number)
for (const [name, floor] of Object.entries(floors)) {
  const current = version(lock.modules.find(module => module.name === name).version), minimum = version(floor)
  assert(current[0] > minimum[0] || current[0] === minimum[0] && (current[1] > minimum[1] || current[1] === minimum[1] && current[2] >= minimum[2]), name)
}
const installed = JSON.parse(execFileSync(process.env.WIPPY || 'wippy', ['registry', 'list', '--ns', 'kickside.pim.admin*', '--json', ...(process.env.PIM_SOURCE_PROFILE === 'local-pim' ? ['--profile', 'local-pim'] : [])], { cwd: resolve(root, 'test'), encoding: 'utf8' }))
assert.deepEqual(installed.map(entry => entry.id).sort(), entries.map(entry => entry.id).sort(), 'installed source is current')
console.log(`Module checks passed: ${entries.length} entries, ${endpoints.length} exact helper endpoints, administration-only bundles`)
