// SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
import assert from 'node:assert/strict'
import { readFileSync, readdirSync, existsSync, mkdirSync, rmSync, writeFileSync, copyFileSync, symlinkSync } from 'node:fs'
import { resolve, dirname } from 'node:path'
import { fileURLToPath } from 'node:url'
import { execFileSync } from 'node:child_process'
import { parse } from '../ui/node_modules/yaml/dist/index.js'

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..')
const read = path => readFileSync(resolve(root, path), 'utf8')
const walk = directory => readdirSync(directory, { withFileTypes: true }).flatMap(entry => {
  const path = resolve(directory, entry.name)
  return entry.isDirectory() ? walk(path) : [path]
})
const source = walk(resolve(root, 'src')).filter(path => path.endsWith('.yaml')).map(path => parse(readFileSync(path, 'utf8')))
const entries = source.flatMap(doc => doc.entries.map(entry => ({ ...entry, id: `${doc.namespace}:${entry.name}` })))
const owned = new Map(entries.map(entry => [entry.id, entry]))

const manifest = parse(read('wippy.yaml'))
assert.equal(manifest.module, 'work-search')
assert.deepEqual(manifest.embed, ['kickside.work.search:ui_fs'])
for (const pattern of ['test/**', 'test:**', 'wippy.lock', 'ui/build-inputs/**', 'ui/node_modules/**', 'static/*.map']) assert(manifest.exclude.includes(pattern), pattern)
const assets = walk(resolve(root, 'static'))
assert.deepEqual(assets.filter(path => path.endsWith('.map')), [])
for (const path of assets.filter(path => /\.(?:js|css)$/.test(path))) {
  assert.doesNotMatch(readFileSync(path, 'utf8'), /(?:\/\/[#@]|\/\*[#@])\s*sourceMappingURL\s*=/, path)
}

const targetDb = owned.get('kickside.work.search:target_db')
assert.equal(targetDb.meta.value_kind, 'db.sql')
assert.equal(targetDb.default, 'app:db', 'Existing installs can omit the database parameter')

const uiServer = owned.get('kickside.work.search:ui_server')
assert.equal(uiServer.meta.value_kind, 'http.service')
assert.equal(uiServer.default, 'app:gateway', 'Existing installs can omit the UI server parameter')

const views = entries.filter(entry => entry.meta?.type === 'view.component')
assert.deepEqual(views.map(entry => entry.id), ['kickside.work.search:search_panel'])
const [panel] = views
assert.equal(panel.meta.announced, true)
assert.equal(panel.meta.auto_register, true)
const bundle = read('static/' + panel.meta.entry_point)
const implementation = bundle.match(/\bimport\(["']\.\/(mount-[^"']+\.js)["']\)/)?.[1]
assert(implementation && existsSync(resolve(root, 'static', implementation)), 'lazy Search implementation')
assert(!bundle.split('\n').some(line => line.startsWith('import ') && line.includes(implementation)), 'Search implementation is deferred')
assert.equal(owned.get('kickside.work.search:ui_static').path, '/' + panel.meta.base_path)
assert.deepEqual(Object.keys(panel.meta.props.properties).sort(), ['board-id', 'can-write', 'sequence'])
assert.deepEqual(Object.keys(panel.meta.events).sort(), ['error', 'issue-open'])

const ui = JSON.parse(read('ui/package.json'))
assert.equal(ui.wippy.tagName, panel.meta.tag_name)
assert.deepEqual(ui.wippy.props.properties, panel.meta.props.properties)

// The plugin's describe names the same element for Work's board panel slot.
const describe = read('src/binding/plugin.lua')
for (const field of [`id = "${panel.id}"`, 'kind = "panel"', 'target = "board:search"', `tag = "${panel.meta.tag_name}"`, 'access = "read"']) {
  assert(describe.includes(field), 'describe placement ' + field)
}

const uiAccess = owned.get('kickside.work.search.security:member_ui')
assert.deepEqual([...uiAccess.policy.resources].sort(), ['kickside.work.search:search_panel', 'kickside.work.search:ui_static'])
const moduleAccess = owned.get('kickside.work.search.security:module_access')
assert(moduleAccess.meta.includes.includes(uiAccess.id))
assert(moduleAccess.policy.resources.includes(panel.id))
const scope = owned.get('kickside.work.search.security:user_security_scope')
assert.deepEqual(scope.targets.map(target => target.entry).sort(), [moduleAccess.id, ...moduleAccess.meta.includes].sort())
for (const policy of entries.filter(entry => entry.kind === 'security.policy')) {
  assert(policy.policy.resources.every(id => owned.has(id) || !id.startsWith('kickside.work.search')), policy.id)
}

const installed = JSON.parse(execFileSync(process.env.WIPPY || 'wippy', ['registry', 'list', '--ns', 'kickside.work.search*', '--json'], { cwd: resolve(root, 'test'), encoding: 'utf8' }))
assert.deepEqual(installed.map(entry => entry.id).sort(), entries.map(entry => entry.id).sort(), 'installed source is current')

// Verify kickside/work-search links cleanly with zero explicit dependency parameters (existing installs updating from 0.1.7).
const unboundRoot = resolve(root, '.wippy', 'unbound-check')
rmSync(unboundRoot, { recursive: true, force: true })
mkdirSync(resolve(unboundRoot, 'src'), { recursive: true })
mkdirSync(resolve(unboundRoot, '.wippy'), { recursive: true })
try {
  const testIndex = read('test/src/_index.yaml')
  const stripped = testIndex.replace(
    /(- name: dep\.search\n(?:  .*\n)*?)  parameters:\n  - \{ name: 'kickside\.work\.search:target_db', value: 'app:search_db' \}\n/,
    '$1',
  )
  assert.notEqual(stripped, testIndex, 'stripped explicit target_db parameter from dep.search')
  writeFileSync(resolve(unboundRoot, 'src', '_index.yaml'), stripped)
  for (const entry of readdirSync(resolve(root, 'test', 'src'))) {
    if (entry === '_index.yaml') continue
    symlinkSync(resolve(root, 'test', 'src', entry), resolve(unboundRoot, 'src', entry))
  }
  const testWippy = read('test/.wippy.yaml').replace(/kickside\/work-search: \.\./, 'kickside/work-search: ../..')
    .replaceAll(': ../../', ': ../../../')
  writeFileSync(resolve(unboundRoot, '.wippy.yaml'), testWippy)
  copyFileSync(resolve(root, 'test', 'wippy.lock'), resolve(unboundRoot, 'wippy.lock'))
  symlinkSync(resolve(root, 'test', '.wippy', 'vendor'), resolve(unboundRoot, '.wippy', 'vendor'))
  const unbound = JSON.parse(execFileSync(process.env.WIPPY || 'wippy', ['registry', 'list', '--ns', 'kickside.work.search*', '--json'], { cwd: unboundRoot, encoding: 'utf8' }))
  const unboundById = new Map(unbound.map(entry => [entry.id, entry]))
  assert.equal(unboundById.get('kickside.work.search:db_config')?.meta?.db_id, 'app:db', 'unbound target_db resolves to app:db')
  assert.equal(unboundById.get('kickside.work.search.migrations:00_released_stage')?.meta?.target_db, 'app:db', 'unbound stage migration target_db resolves to app:db')
  assert.equal(unboundById.get('kickside.work.search.migrations:01_search')?.meta?.target_db, 'app:db', 'unbound migration target_db resolves to app:db')
  assert.equal(unboundById.get('kickside.work.search.migrations:02_released_restore')?.meta?.target_db, 'app:db', 'unbound restore migration target_db resolves to app:db')
  assert.equal(unboundById.get('kickside.work.search:ui_static')?.meta?.server, 'app:gateway', 'unbound ui_server resolves to app:gateway')
} finally {
  rmSync(unboundRoot, { recursive: true, force: true })
}
console.log(`Module checks passed: ${entries.length} entries, board panel ${panel.meta.tag_name}`)
