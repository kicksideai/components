// SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
import assert from 'node:assert/strict'
import { existsSync, readFileSync, readdirSync } from 'node:fs'
import { dirname, relative, resolve, sep } from 'node:path'
import { fileURLToPath } from 'node:url'

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..')
const repoRoot = resolve(root, '..')

function unquote(raw) {
  const value = raw.trim()
  if (value.length >= 2 && value.startsWith("'") && value.endsWith("'")) return value.slice(1, -1).replace(/''/g, "'")
  if (value.length >= 2 && value.startsWith('"') && value.endsWith('"')) {
    try { return JSON.parse(value) } catch { return value.slice(1, -1) }
  }
  return value.replace(/\s+#.*$/, '').trim()
}

function parseManifest(text) {
  const doc = {}
  let currentList = null
  for (const rawLine of String(text).replace(/\r/g, '').split('\n')) {
    const trimmed = rawLine.trim()
    if (!trimmed || trimmed.startsWith('#')) continue
    const indent = rawLine.length - rawLine.trimStart().length
    if (indent === 0) {
      currentList = null
      const match = /^([A-Za-z0-9_-]+):\s*(.*)$/.exec(trimmed)
      if (!match) continue
      if (match[2] === '') {
        doc[match[1]] = []
        currentList = doc[match[1]]
      } else {
        doc[match[1]] = unquote(match[2])
      }
    } else if (currentList && trimmed.startsWith('- ')) {
      currentList.push(unquote(trimmed.slice(2)))
    }
  }
  return doc
}

function parseRegistryIndex(text) {
  const doc = { namespace: '', entries: [] }
  let inEntries = false
  let entry = null
  let entryIndent = -1
  let inMeta = false
  let metaIndent = -1
  for (const rawLine of String(text).replace(/\r/g, '').split('\n')) {
    const trimmed = rawLine.trim()
    if (!trimmed || trimmed.startsWith('#')) continue
    const indent = rawLine.length - rawLine.trimStart().length
    if (indent === 0) {
      inMeta = false
      const ns = /^namespace:\s*(.+)$/.exec(trimmed)
      if (ns) { doc.namespace = unquote(ns[1]); inEntries = false; continue }
      inEntries = /^entries:\s*$/.test(trimmed)
      continue
    }
    if (!inEntries) continue
    if (trimmed.startsWith('- ') && (entryIndent === -1 || indent === entryIndent)) {
      entryIndent = indent
      entry = { meta: {} }
      doc.entries.push(entry)
      inMeta = false
      metaIndent = -1
      const pair = /^-\s+([A-Za-z0-9_-]+):\s*(.*)$/.exec(trimmed)
      if (pair && pair[2] !== '') entry[pair[1]] = unquote(pair[2])
      continue
    }
    if (!entry) continue
    if (inMeta && indent <= metaIndent) inMeta = false
    if (indent === entryIndent + 2) {
      const pair = /^([A-Za-z0-9_-]+):\s*(.*)$/.exec(trimmed)
      if (!pair) continue
      if (pair[1] === 'meta') {
        inMeta = true
        metaIndent = indent
      } else if (pair[2] !== '') {
        entry[pair[1]] = unquote(pair[2])
      }
      continue
    }
    if (inMeta && indent === metaIndent + 2) {
      const pair = /^([A-Za-z0-9_-]+):\s*(.*)$/.exec(trimmed)
      if (pair && pair[2] !== '') entry.meta[pair[1]] = unquote(pair[2])
    }
  }
  return doc
}
const { identity } = JSON.parse(readFileSync(resolve(root, '.kickside-module.json'), 'utf8'))
const read = path => readFileSync(resolve(root, path), 'utf8')
const walk = directory => readdirSync(directory, { withFileTypes: true }).flatMap(entry => {
  const path = resolve(directory, entry.name)
  if (entry.isDirectory() && ['.git', '.wippy', 'node_modules', 'dist'].includes(entry.name)) return []
  return entry.isDirectory() ? walk(path) : [path]
})

// 1. Validate local markdown links inside dashboards/src/docs and READMEs
for (const page of walk(root).filter(path => path.endsWith('.md'))) {
  if (page.includes(`${sep}frontend${sep}`) || page.includes(`${sep}ui${sep}`)) continue
  const markdown = readFileSync(page, 'utf8').replace(/```[\s\S]*?```/g, '').replace(/`[^`\n]+`/g, '')
  const sourceRelative = relative(root, page).split(sep).join('/')
  for (const match of markdown.matchAll(/\[[^\]]*\]\(([^)]+)\)/g)) {
    const target = match[1].trim().replace(/^<|>$/g, '')
    if (!target || target.startsWith('#') || target.startsWith('/') || /^[a-z][a-z0-9+.-]*:/i.test(target)) continue
    const resolved = resolve(dirname(page), decodeURIComponent(target.split('#', 1)[0]))
    if (!resolved.startsWith(`${root}${sep}`) || !existsSync(resolved)) {
      assert.fail(`${sourceRelative} has a broken local link: ${target}`)
    }
  }
}

// 2. Validate registry files and namespaces
const registryFiles = walk(resolve(root, 'src')).filter(path => path.endsWith('.yaml'))
assert(registryFiles.every(path => path.endsWith(`${sep}_index.yaml`)), 'one registry index per folder')
const source = registryFiles.map(path => parseRegistryIndex(readFileSync(path, 'utf8')))
const entries = source.flatMap(doc => (doc.entries ?? []).map(entry => ({ ...entry, id: `${doc.namespace}:${entry.name}` })))
const manifest = parseManifest(read('wippy.yaml'))

assert.equal(manifest.organization, identity.organization)
assert.equal(manifest.module, identity.module)
assert.equal(typeof manifest.version, 'string')
assert.deepEqual(manifest.embed, ['kickside.dashboards:ui_fs', 'kickside.dashboards:tile_helper_fs'])
assert.equal(entries.filter(entry => entry.kind === 'ns.definition').length, 1)
assert(source.every(doc => doc.namespace === identity.namespace || doc.namespace.startsWith(identity.namespace + '.')))

// 3. No app:* defaults on requirements and no _v1 contract or entry names
for (const requirement of entries.filter(entry => entry.kind === 'ns.requirement')) {
  assert(!/^app[:.]/.test(String(requirement.default ?? '')), `${requirement.id} has app:* default`)
}
for (const entry of entries) {
  assert(!/_v1\b/.test(entry.name), `${entry.id} must not use _v1 suffix`)
}

// 4. Zero legacy dependencies or forbidden module references in src/
const deps = entries.filter(entry => entry.kind === 'ns.dependency').map(entry => entry.component)
for (const forbidden of ['wippy/dashboards', 'wippy/dashboards-data-adapter', 'kickside/dashboards-plugin', 'spiralscout/storage']) {
  assert(!deps.includes(forbidden), `forbidden dependency: ${forbidden}`)
}
for (const file of walk(resolve(root, 'src'))) {
  if (!/\.(lua|yaml|yml|md|json)$/.test(file)) continue
  const text = readFileSync(file, 'utf8')
  const rel = relative(root, file).split(sep).join('/')
  assert.doesNotMatch(text, /\bspiralscout\.storage\b/, `${rel} must not reference spiralscout.storage`)
  assert.doesNotMatch(text, /\bwippy\.dashboards\b/, `${rel} must not reference wippy.dashboards`)
  assert.doesNotMatch(text, /\bwippy\.data:/, `${rel} must not reference wippy.data:*`)
  assert.doesNotMatch(text, /\bkickside\.dashboards_plugin\b/, `${rel} must not reference kickside.dashboards_plugin`)
}

// 5. Validate built static bundles and zero source maps
const views = entries.filter(entry => entry.meta?.type === 'view.component')
assert(views.length >= 10, `expected >= 10 view.component entries, got ${views.length}`)
for (const view of views) {
  const entryPoint = view.meta.entry_point
  if (view.meta.base_path) {
    assert.equal(view.meta.base_path, 'kickside-dashboards', `${view.id} base_path`)
    assert(existsSync(resolve(root, 'static', entryPoint)), `${view.id} missing static/${entryPoint}`)
  } else {
    assert(typeof view.meta.url === 'string' && view.meta.url.startsWith('/kickside-dashboards/'), `${view.id} url must start with /kickside-dashboards/`)
    const subDir = view.meta.url.slice('/kickside-dashboards/'.length)
    assert(existsSync(resolve(root, 'static', subDir, entryPoint)), `${view.id} missing static/${subDir}/${entryPoint}`)
  }
}
for (const file of walk(resolve(root, 'static'))) {
  const chunk = relative(root, file)
  assert(!file.endsWith('.map'), `${chunk} is a source map in the embedded UI`)
  if (file.endsWith('.js')) {
    assert.doesNotMatch(readFileSync(file, 'utf8'), /^\s*\/\/[#@]\s*sourceMappingURL=/m, `${chunk} references a source map`)
  }
}

// 6. Validate tile helper version matches release-please manifest
const helperPkg = JSON.parse(read('frontend/packages/dash-tile-helper/package/package.json'))
assert.equal(helperPkg.name, '@kickside/dashboards-tile-helper')
if (existsSync(resolve(repoRoot, '.release-please-manifest.json'))) {
  const manifestVersions = JSON.parse(readFileSync(resolve(repoRoot, '.release-please-manifest.json'), 'utf8'))
  if (manifestVersions.dashboards) {
    assert.equal(helperPkg.version, manifestVersions.dashboards, 'tile helper version must equal dashboards release version')
  }
}

console.log(`dashboards check-module passed: ${entries.length} entries, ${views.length} view components, 0 findings`)
