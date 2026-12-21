// SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
import { checkDependencies, checkEndpoints, parseYamlDocuments, run } from './module-rules.mjs'
import { access, readFile, readdir, stat } from 'node:fs/promises'
import { dirname, relative, resolve, sep } from 'node:path'
import { fileURLToPath } from 'node:url'

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..')
let failed = false

function report(message) {
  console.error(`check-module: ${message}`)
  failed = true
}

async function exists(path) {
  try { await access(path); return true } catch { return false }
}

async function walk(directory, includeSymlinks = false) {
  const out = []
  for (const item of await readdir(directory, { withFileTypes: true })) {
    if (item.isDirectory() && ['.git', '.wippy', '.local', 'node_modules'].includes(item.name)) continue
    const full = resolve(directory, item.name)
    if (item.isDirectory()) out.push(...await walk(full, includeSymlinks))
    else if (item.isFile() || (includeSymlinks && item.isSymbolicLink())) out.push(full)
  }
  return out
}

const { identity } = JSON.parse(await readFile(resolve(root, '.kickside-module.json'), 'utf8'))
const yamlFiles = (await walk(resolve(root, 'src'))).filter(path => /\.ya?ml$/.test(path))
const documents = await parseYamlDocuments(await Promise.all([
  readFile(resolve(root, 'wippy.yaml'), 'utf8'),
  ...yamlFiles.map(file => readFile(file, 'utf8')),
]))
const [moduleManifest, ...registries] = documents
const rootIndex = registries[yamlFiles.indexOf(resolve(root, 'src/_index.yaml'))]
const securityIndex = registries[yamlFiles.indexOf(resolve(root, 'src/security/_index.yaml'))]
if (moduleManifest.organization !== identity.organization) report('manifest organization differs from module identity')
if (moduleManifest.module !== identity.module) report('manifest module differs from module identity')
if (Object.hasOwn(moduleManifest, 'version')) report('manifest must leave the release version to the publisher')
if (rootIndex.namespace !== identity.namespace) report('root namespace differs from module identity')
if (!securityIndex.entries.some(entry => entry.default === 'kickside.security.groups:members')) report('member scope must use the platform default')
if (!registries.some(registry => registry.namespace === 'kickside.pim.security' && registry.entries.some(entry => entry.meta?.intent === 'module_access'))) report('module_access capability is missing')
for (const pattern of ['test/**', 'test:**', '.wippy/**', 'wippy.lock']) {
  if (!moduleManifest.exclude.includes(pattern)) report(`manifest must exclude ${pattern}`)
}
const entries = []
const sources = new Set()
const ids = new Set()
const namespaces = new Set()
for (let index = 0; index < registries.length; index += 1) {
  const registry = registries[index]
  const file = yamlFiles[index]
  if (!file.endsWith(`${sep}_index.yaml`) || namespaces.has(registry.namespace)) {
    report(`${relative(root, file)} needs one registry index per namespace`)
  }
  namespaces.add(registry.namespace)
  for (const entry of registry.entries) {
    if (entry.kind === 'ns.requirement' && !entry.meta?.value_kind && !entry.meta?.value_type) report(`${entry.name} needs a declared requirement value kind`)
    if (entry.kind === 'ns.requirement' && typeof entry.default === 'string' && /^app[:.]/.test(entry.default)) report(`${relative(root, file)}:${entry.name} selects a host-owned default`)
    const id = `${registry.namespace}:${entry.name}`
    if (ids.has(id)) report(`duplicate registry entry ${id}`)
    if (entry.source?.startsWith('file://')) {
      const source = resolve(dirname(file), entry.source.slice(7))
      if (!await exists(source)) report(`${id} has a missing source file`)
      sources.add(source)
    }
    ids.add(id)
    entries.push({ ...entry, id })
  }
  for (const failure of checkDependencies(registry.entries)) report(`${relative(root, file)}:${failure}`)
}
for (const failure of checkEndpoints(entries.filter(entry => entry.id.startsWith('kickside.pim.api:')))) report(failure)
if (entries.filter(entry => entry.kind === 'ns.definition').length !== 1) report('module needs one root ns.definition')
const sourceFiles = await walk(resolve(root, 'src'))
for (const path of sourceFiles.filter(file => file.endsWith('.lua'))) {
  if (!sources.has(path)) report(`S3 ${relative(root, path)}:1 source file has no registry entry`)
}
if (process.argv.includes('--structure-only')) {
  if (!failed) console.log('pim: 0 findings')
  process.exit(failed ? 1 : 0)
}
const runtime = process.env.WIPPY || 'wippy'
const installed = JSON.parse(await run(runtime, ['registry', 'list', '--ns', 'kickside.pim*', '--json'], { cwd: resolve(root, 'test') }))
if (installed.filter(entry => entry.kind === 'ns.definition').length !== 1) report('module needs one root ns.definition')
if (!installed.some(entry => entry.id === 'kickside.pim:types' && entry.kind === 'library.lua')) report('shared root types are missing')

const installedIds = new Map(installed.map(entry => [entry.id, entry.kind]))
for (const entry of entries) {
  if (installedIds.get(entry.id) !== entry.kind) report(`${entry.id} is missing or has a different kind in the installed registry; run make setup`)
}
const sourceIds = new Set(entries.map(entry => entry.id))
for (const entry of installed) {
  if (!sourceIds.has(entry.id)) report(`${entry.id} is absent from the source registry; run make setup`)
}

const shippedLua = new Map()
for (const file of sourceFiles.filter(path => path.endsWith('.lua'))) {
  shippedLua.set(await readFile(file, 'utf8'), relative(root, file))
}
const storageTestImports = new Map(Object.entries({
  'test/src/_index.yaml:collection_sources_test': ['release_repo'],
  'test/src/_index.yaml:durability_test': ['history_repo'],
  'test/src/_index.yaml:idempotency_test': ['receipt_repo'],
  'test/src/_index.yaml:migration_shape_test': ['maintenance_repo', 'release_job_repo'],
  'test/src/_index.yaml:model_release_test': ['maintenance_repo'],
  'test/src/_index.yaml:query_plan_test': ['index_query', 'layout'],
  'test/src/_index.yaml:trash_retention_test': ['history_repo', 'maintenance_repo', 'product_repo'],
  'test/src/_index.yaml:full_schema_media_cases': ['asset_repo'],
  'test/src/_index.yaml:archive_retention_test': ['catalog_repo', 'maintenance_repo'],
  'test/src/_index.yaml:spec_contracts_test': ['receipt_repo'],
  'test/src/_index.yaml:subject_retirement_test': ['maintenance_repo'],
  'test/src/_index.yaml:workload_upgrade_test': ['merge_repo', 'release_job_repo'],
}))
const harnessRoot = resolve(root, 'test')
const harnessFiles = await walk(harnessRoot, true)
for (const file of harnessFiles.filter(path => path.endsWith('.lua'))) {
  const original = shippedLua.get(await readFile(file, 'utf8'))
  if (original) report(`${relative(root, file)} duplicates ${original}`)
}
const registrations = harnessFiles.filter(path => path.includes(`${sep}src${sep}`) && /\.ya?ml$/.test(path))
const harnessRegistries = await parseYamlDocuments(await Promise.all(registrations.map(file => readFile(file, 'utf8'))))
for (const [index, registry] of harnessRegistries.entries()) {
  for (const entry of registry.entries || []) {
    const registration = `${relative(root, registrations[index])}:${entry.name}`
    for (const id of Object.values(entry.imports || {})) {
      if (!/^kickside\.pim[.:]/.test(id) || /^kickside\.pim(?::(?:client|types)$|\.domain:)/.test(id)) continue
      if (registration === 'test/src/_index.yaml:retention_pass' && id === 'kickside.pim.jobs:retention') continue
      const allowed = storageTestImports.get(registration) || []
      if (!allowed.some(name => id === `kickside.pim.persist:${name}`)) {
        report(`${registration} imports private PIM entry ${id}`)
      }
    }
  }
}
for (const file of sourceFiles.filter(path => /\.(lua|ya?ml)$/.test(path))) {
  const content = await readFile(file, 'utf8')
  const contentWithoutCustody = content.replace(/^\s+kickside\.pim\.plugin: \[kickside\.pim\.jobs:plugins_batch\]$/m, '')
  const oldManifest = /['"]kickside\.pim\.plugin['"]|\btype:\s*kickside\.pim\.plugin\b|\bmanifest_(?:reader|metadata)\b/
  const pluginDiscovery = /(?:^|\/)plugins\/(?:catalog|schemas|lifecycle_calls)\.lua$/.test(file)
  if (oldManifest.test(contentWithoutCustody) || (pluginDiscovery && /\bregistry\s*\.\s*(?:get|find)\b/.test(content))) {
    report(`${relative(root, file)} must discover plugins through kickside.pim:plugin`)
  }
}

const markdownFiles = (await walk(root)).filter(path => path.endsWith('.md'))
for (const page of markdownFiles) {
  const markdown = await readFile(page, 'utf8')
  const sourceRelative = relative(root, page).split(sep).join('/')
  const lines = markdown.split('\n')
  let fenced = false
  for (let index = 0; index + 1 < lines.length; index += 1) {
    if (/^\s*(```|~~~)/.test(lines[index])) { fenced = !fenced; continue }
    if (!fenced && /^\s*\|.*\|\s*$/.test(lines[index])
        && /^\s*\|(?:\s*:?-{3,}:?\s*\|)+\s*$/.test(lines[index + 1])) {
      report(`${sourceRelative}:${index + 1} uses a pipe table unsupported by the Hub renderer`)
    }
  }
  for (const match of markdown.matchAll(/\[[^\]]*\]\(([^)]+)\)/g)) {
    const target = match[1].trim().replace(/^<|>$/g, '')
    if (!target || target.startsWith('#') || /^[a-z][a-z0-9+.-]*:/i.test(target)) continue
    const fileTarget = target.split('#', 1)[0]
    if (!fileTarget) continue
    const resolved = resolve(dirname(page), decodeURIComponent(fileTarget))
    if (!resolved.startsWith(`${root}${sep}`) || !await exists(resolved)) report(`${sourceRelative} has a broken local link: ${target}`)
  }
}

const allFiles = await walk(root)
const secretPatterns = [
  /\b(?:gh[oprsu]_[A-Za-z0-9]{20,}|glpat-[A-Za-z0-9_-]{20,}|wpy_[A-Za-z0-9_-]{20,})\b/,
  /-----BEGIN (?:RSA |OPENSSH |EC )?PRIVATE KEY-----/,
]
for (const file of allFiles) {
  const info = await stat(file)
  if (info.size > 4 * 1024 * 1024) continue
  const buffer = await readFile(file)
  if (buffer.includes(0)) continue
  const content = buffer.toString('utf8')
  if (secretPatterns.some((pattern) => pattern.test(content))) report(`${relative(root, file)} contains credential-like material`)
}


try {
  const tracked = (await run('git', ['ls-files'], {
    cwd: root,
    encoding: 'utf8',
    stdio: ['ignore', 'pipe', 'ignore'],
  })).trim().split('\n').filter(Boolean)
  for (const path of tracked) {
    if (path.startsWith('.wippy/') || path.includes('/node_modules/')
        || path.endsWith('.wapp') || path.endsWith('.env') || path.endsWith('.map')) {
      report(`generated or sensitive file is tracked: ${path}`)
    }
  }
} catch {
  // Allow checks on an exported module tree without repository metadata.
}

if (failed) process.exit(1)
console.log(`Module checks passed for ${identity.organization}/${identity.module}: every endpoint resolves to a handler and every API handler has exactly one endpoint (${entries.filter(entry => entry.kind === 'http.endpoint').length} endpoints)`)
