// SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
import assert from 'node:assert/strict'
import { readFileSync, readdirSync, existsSync } from 'node:fs'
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
assert.equal(manifest.module, 'work-planning')
assert.deepEqual(manifest.embed, ['kickside.work.planning:ui_fs'])
for (const pattern of ['test/**', 'test:**', 'wippy.lock', 'ui/build-inputs/**', 'ui/node_modules/**', 'static/*.map']) assert(manifest.exclude.includes(pattern), pattern)
const assets = walk(resolve(root, 'static'))
assert.deepEqual(assets.filter(path => path.endsWith('.map')), [])
for (const path of assets.filter(path => /\.(?:js|css)$/.test(path))) {
  assert.doesNotMatch(readFileSync(path, 'utf8'), /(?:\/\/[#@]|\/\*[#@])\s*sourceMappingURL\s*=/, path)
}

const targetDb = owned.get('kickside.work.planning:target_db')
assert.equal(targetDb.meta.value_kind, 'db.sql')
assert.equal(targetDb.default, 'app:db', 'Existing installs can omit the database parameter')

const apiRouter = owned.get('kickside.work.planning:api_router')
assert.equal(apiRouter.meta.value_kind, 'http.router')
assert.equal(apiRouter.default, 'app:api', 'Existing installs can omit the API router parameter')

const uiServer = owned.get('kickside.work.planning:ui_server')
assert.equal(uiServer.meta.value_kind, 'http.service')
assert.equal(uiServer.default, 'app:gateway', 'Existing installs can omit the UI server parameter')

const views = entries.filter(entry => entry.meta?.type === 'view.component')
assert.deepEqual(views.map(entry => entry.id), ['kickside.work.planning:sprints_panel'])
const [panel] = views
assert.equal(panel.meta.announced, true)
assert.equal(panel.meta.auto_register, true)
const bundle = read('static/' + panel.meta.entry_point)
const implementation = bundle.match(/\bimport\(["']\.\/(mount-[^"']+\.js)["']\)/)?.[1]
assert(implementation && existsSync(resolve(root, 'static', implementation)), 'lazy Planning implementation')
assert(!bundle.split('\n').some(line => line.startsWith('import ') && line.includes(implementation)), 'Planning implementation is deferred')
assert.equal(owned.get('kickside.work.planning:ui_static').path, '/' + panel.meta.base_path)
assert.deepEqual(Object.keys(panel.meta.props.properties).sort(), ['board-id', 'can-write', 'sequence'])
assert.deepEqual(Object.keys(panel.meta.events).sort(), ['board-changed', 'error', 'issue-open'])

const ui = JSON.parse(read('ui/package.json'))
assert.equal(ui.wippy.tagName, panel.meta.tag_name)
assert.deepEqual(ui.wippy.props.properties, panel.meta.props.properties)

// The plugin's describe names the same element for Work's board panel slot.
const describe = read('src/binding/plugin.lua')
for (const field of [`id = "${panel.id}"`, 'kind = "panel"', 'target = "board:sprints"', `tag = "${panel.meta.tag_name}"`, 'access = "read"']) {
  assert(describe.includes(field), 'describe placement ' + field)
}

const uiAccess = owned.get('kickside.work.planning.security:member_ui')
assert.deepEqual([...uiAccess.policy.resources].sort(), ['kickside.work.planning:sprints_panel', 'kickside.work.planning:ui_static'])
const moduleAccess = owned.get('kickside.work.planning.security:module_access')
assert(moduleAccess.meta.includes.includes(uiAccess.id))
assert(moduleAccess.policy.resources.includes(panel.id))
const scope = owned.get('kickside.work.planning.security:user_security_scope')
assert.deepEqual(scope.targets.map(target => target.entry).sort(), [moduleAccess.id, ...moduleAccess.meta.includes].sort())
for (const policy of entries.filter(entry => entry.kind === 'security.policy')) {
  assert(policy.policy.resources.every(id => owned.has(id) || !id.startsWith('kickside.work.planning')), policy.id)
}

const installed = JSON.parse(execFileSync(process.env.WIPPY || 'wippy', ['registry', 'list', '--ns', 'kickside.work.planning*', '--json'], { cwd: resolve(root, 'test'), encoding: 'utf8' }))
assert.deepEqual(installed.map(entry => entry.id).sort(), entries.map(entry => entry.id).sort(), 'installed source is current')
const installedById = new Map(installed.map(entry => [entry.id, entry]))
assert.equal(installedById.get('kickside.work.planning:db_config')?.meta?.db_id, 'app:db', 'unbound target_db resolves to app:db')
assert.equal(installedById.get('kickside.work.planning.migrations:00_released_stage')?.meta?.target_db, 'app:db', 'unbound stage migration target_db resolves to app:db')
assert.equal(installedById.get('kickside.work.planning.migrations:01_planning')?.meta?.target_db, 'app:db', 'unbound migration target_db resolves to app:db')
assert.equal(installedById.get('kickside.work.planning.migrations:02_released_restore')?.meta?.target_db, 'app:db', 'unbound restore migration target_db resolves to app:db')
assert.equal(installedById.get('kickside.work.planning.api:plan_sprint.endpoint')?.meta?.router, 'app:api', 'unbound api_router resolves to app:api')
assert.equal(installedById.get('kickside.work.planning:ui_static')?.meta?.server, 'app:gateway', 'unbound ui_server resolves to app:gateway')
console.log(`Module checks passed: ${entries.length} entries, board panel ${panel.meta.tag_name}`)
