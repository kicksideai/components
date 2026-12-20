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
  if (entry.isDirectory() && ['.git', '.wippy', 'node_modules'].includes(entry.name)) return []
  return entry.isDirectory() ? walk(path) : [path]
})

for (const page of walk(root).filter(path => path.endsWith('.md'))) {
  const markdown = readFileSync(page, 'utf8')
  const sourceRelative = relative(root, page).split(sep).join('/')
  for (const match of markdown.matchAll(/\[[^\]]*\]\(([^)]+)\)/g)) {
    const target = match[1].trim().replace(/^<|>$/g, '')
    if (!target || target.startsWith('#') || /^[a-z][a-z0-9+.-]*:/i.test(target)) continue
    const resolved = resolve(dirname(page), decodeURIComponent(target.split('#', 1)[0]))
    if (!resolved.startsWith(`${root}${sep}`) || !existsSync(resolved)) assert.fail(`${sourceRelative} has a broken local link: ${target}`)
  }
}

const registryFiles = walk(resolve(root, 'src')).filter(path => path.endsWith('.yaml'))
assert(registryFiles.every(path => path.endsWith(`${sep}_index.yaml`)), 'one registry index per folder')
const source = registryFiles.map(path => parse(readFileSync(path, 'utf8')))
const entries = source.flatMap(doc => doc.entries.map(entry => ({ ...entry, id: `${doc.namespace}:${entry.name}` })))
const owned = new Map(entries.map(entry => [entry.id, entry]))
const manifest = parse(read('wippy.yaml'))
assert.equal(manifest.organization, identity.organization)
assert.equal(manifest.module, identity.module)
assert.equal(manifest.version, undefined)
assert.deepEqual(manifest.embed, ['kickside.pim.ui:ui_fs'])
for (const pattern of ['test/**', 'test:**', 'wippy.lock', 'ui/build-inputs/**', 'ui/node_modules/**', 'static/*.map']) assert(manifest.exclude.includes(pattern), pattern)
assert.equal(entries.filter(entry => entry.kind === 'ns.definition').length, 1)
assert(source.every(doc => doc.namespace === identity.namespace || doc.namespace.startsWith(identity.namespace + '.')))
for (const requirement of entries.filter(entry => entry.kind === 'ns.requirement')) {
  assert(requirement.meta?.value_kind, requirement.id)
  assert(!/^app[:.]/.test(requirement.default ?? ''), requirement.id)
}
const dependencies = entries.filter(entry => entry.kind === 'ns.dependency')
assert.equal(dependencies.find(dep => dep.component === 'kickside/pim')?.version, '>=0.2.2')
assert.equal(dependencies.find(dep => dep.component === 'kickside/widgets')?.version, '>=0.1.74')
assert.equal(entries.filter(entry => entry.kind === 'http.endpoint' || entry.kind === 'function.lua').length, 0, 'the pages call PIM endpoints only')
for (const policy of entries.filter(entry => entry.kind === 'security.policy')) {
  assert(Array.isArray(policy.policy.resources), policy.id)
  assert(policy.policy.resources.every(id => owned.has(id)), policy.id)
}
assert.equal(owned.get('kickside.pim.ui.security:user_security_scope').default, 'kickside.security.groups:members')
assert.equal(owned.get('kickside.pim.ui.security:module_access').meta.intent, 'module_access')
const views = entries.filter(entry => entry.meta?.type === 'view.component')
assert.deepEqual(views.map(entry => entry.name), ['page'])
assert.equal(entries.filter(entry => entry.meta?.type === 'ui.settings_tab').length, 0, 'administration belongs to pim-admin')
const nav = entries.filter(entry => entry.meta?.type === 'ui.nav_item')
assert.equal(nav.length, 1)
assert.equal(nav[0].meta.component_tag, identity.tag)
for (const view of views) {
  assert.equal(view.meta.base_path, 'kickside-pim')
  assert.equal(view.meta.tag_name, identity.tag)
  assert(view.meta.announced && view.meta.auto_register)
  const bundle = read('static/' + view.meta.entry_point)
  assert(bundle.includes('import.meta.url') && /export\s*\{[^}]*\bwebComponent\b/.test(bundle), `${view.meta.entry_point} keeps its own URL and webComponent export`)
}
for (const file of walk(resolve(root, 'static'))) {
  const chunk = relative(root, file)
  assert(!file.endsWith('.map'), `${chunk} is a source map in the embedded UI`)
  if (file.endsWith('.js')) assert.doesNotMatch(readFileSync(file, 'utf8'), /^\s*\/\/[#@]\s*sourceMappingURL=/m, `${chunk} references a source map`)
}
for (const name of ['admin.js', 'settings.js']) assert(!existsSync(resolve(root, 'static', name)), name)
const harness = parse(read('test/.wippy.yaml'))
assert.deepEqual(Object.keys(harness.workspace.replacements), ['kickside/pim-ui'])
assert.equal(harness.workspace.replacements['kickside/pim-ui'], '..')
assert.equal(harness.profiles['local-pim'].workspace.replacements['kickside/pim'], '../../pim')
if (process.argv.includes('--structure-only')) {
  console.log('pim-ui: 0 findings')
  process.exit(0)
}
const installed = JSON.parse(execFileSync(process.env.WIPPY || 'wippy', ['registry', 'list', '--ns', 'kickside.pim.ui*', '--json', ...(process.env.PIM_SOURCE_PROFILE === 'local-pim' ? ['--profile', 'local-pim'] : [])], { cwd: resolve(root, 'test'), encoding: 'utf8' }))
assert.deepEqual(installed.map(entry => entry.id).sort(), entries.map(entry => entry.id).sort(), 'installed source is current')
console.log(`Module checks passed: ${entries.length} entries, one page, no administration`)
