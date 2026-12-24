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
  for (const match of markdown.matchAll(/\[[^\]]*\]\(([^)]+)\)/g)) {
    const target = match[1].trim().replace(/^<|>$/g, '')
    if (!target || target.startsWith('#') || /^[a-z][a-z0-9+.-]*:/i.test(target)) continue
    const resolved = resolve(dirname(page), decodeURIComponent(target.split('#', 1)[0]))
    if (!resolved.startsWith(`${root}${sep}`) || !existsSync(resolved)) assert.fail(`${relative(root, page)} has a broken local link: ${target}`)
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
assert.deepEqual(manifest.embed, ['kickside.pim.inventory:ui_fs'])
for (const pattern of ['test/**', 'test:**', 'wippy.lock', 'ui/build-inputs/**', 'ui/node_modules/**', 'static/*.map']) assert(manifest.exclude.includes(pattern), pattern)
assert.equal(entries.filter(entry => entry.kind === 'ns.definition').length, 1)
assert(source.every(doc => doc.namespace === identity.namespace || doc.namespace.startsWith(identity.namespace + '.')))
for (const requirement of entries.filter(entry => entry.kind === 'ns.requirement')) {
  assert(requirement.meta?.value_kind, requirement.id)
  assert(!/^app[:.]/.test(requirement.default ?? ''), requirement.id)
}
assert.equal(entries.find(entry => entry.kind === 'ns.dependency' && entry.component === 'kickside/pim')?.version, '>=0.2.2')

// PIM plugin contract: one binding, a custody manifest in its namespace and
// bindings PIM opens through its plugin group.
const plugin = owned.get('kickside.pim.inventory.binding:plugin')
assert.equal(plugin?.kind, 'contract.binding')
assert.equal(plugin.contracts[0].contract, 'kickside.pim:plugin')
const custody = owned.get('kickside.pim.inventory.binding:manifest')
assert.deepEqual([custody?.meta.type, custody?.meta.binding, custody?.meta.attachment], ['kickside.pim.plugin', plugin.id, 'kickside.pim.inventory.binding:attachment'])
assert.equal(entries.filter(entry => entry.meta?.type === 'kickside.pim.plugin').length, 1, 'one custody manifest')
for (const type of ['kickside.pim.scope', 'kickside.pim.ui.panel', 'kickside.pim.ui.column', 'kickside.pim.ui.action', 'kickside.pim.ui.link', 'kickside.pim.ui.editor']) {
  assert.equal(entries.filter(entry => entry.meta?.type === type).length, 0, `${type} belongs in the plugin description`)
}
const opened = owned.get('kickside.pim.inventory.security:pim_plugin')
assert.deepEqual(opened.groups, ['kickside.pim.security:plugins'])
for (const id of opened.policy.resources) assert.equal(owned.get(id)?.kind, 'contract.binding', id)

// Exact ids in every policy; member policies bind to the host scope.
for (const policy of entries.filter(entry => entry.kind === 'security.policy')) {
  const resources = Array.isArray(policy.policy.resources) ? policy.policy.resources : []
  for (const id of resources) assert(!id.includes('*'), `${policy.id} names ${id} by pattern`)
}
assert.equal(owned.get('kickside.pim.inventory.security:user_security_scope').default, 'kickside.security.groups:members')
assert.equal(owned.get('kickside.pim.inventory.security:module_access').meta.intent, 'module_access')
assert.equal(owned.get('kickside.pim.inventory.security:tool_access').meta.intent, 'tool_access')

const views = entries.filter(entry => entry.meta?.type === 'view.component')
assert.deepEqual(views.map(entry => entry.meta.entry_point).sort(), ['cell.js', 'detail.js', 'locations.js', 'panel.js', 'picker.js'])
for (const view of views) {
  assert.equal(view.meta.base_path, 'kickside-pim-inventory')
  assert(view.meta.announced && view.meta.auto_register, view.id)
  const bundle = read('static/' + view.meta.entry_point)
  assert(bundle.includes('import.meta.url') && /export\s*\{[^}]*\bwebComponent\b/.test(bundle), `${view.meta.entry_point} keeps its own URL and webComponent export`)
}
for (const file of walk(resolve(root, 'static'))) {
  assert(!file.endsWith('.map'), `${relative(root, file)} is a source map in the embedded UI`)
  if (file.endsWith('.js')) assert.doesNotMatch(readFileSync(file, 'utf8'), /^\s*\/\/[#@]\s*sourceMappingURL=/m, `${relative(root, file)} references a source map`)
}
const harness = parse(read('test/.wippy.yaml'))
assert.deepEqual(Object.keys(harness.workspace.replacements), ['kickside/pim-inventory'])
assert.equal(harness.profiles['local-pim'].workspace.replacements['kickside/pim'], '../../pim')
if (process.argv.includes('--structure-only')) {
  console.log('pim-inventory: 0 findings')
  process.exit(0)
}
const installed = JSON.parse(execFileSync(process.env.WIPPY || 'wippy', ['registry', 'list', '--ns', 'kickside.pim.inventory*', '--json', ...(process.env.PIM_SOURCE_PROFILE === 'local-pim' ? ['--profile', 'local-pim'] : [])], { cwd: resolve(root, 'test'), encoding: 'utf8' }))
assert.deepEqual(installed.map(entry => entry.id).sort(), entries.map(entry => entry.id).sort(), 'installed source is current')
console.log(`Module checks passed: ${entries.length} entries, one PIM plugin binding, ${views.length} placement views`)
