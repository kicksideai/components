// SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
// Each Work module declares the lowest published Work version that has every entry and field it uses.
import { fileURLToPath } from 'node:url'
import { parseYamlDocuments, run } from './module-rules.mjs'

const root = fileURLToPath(new URL('..', import.meta.url))
const WORK = 'kickside/work'
const modules = ['work-admin', 'work-agent-queue', 'work-kanban', 'work-pack-case', 'work-pack-cicd', 'work-planning',
  'work-search', 'work-templates', 'work-time']
// Fields of Work's contract answers that a module reads or passes on.
const fields = {
  'work-kanban': [['kickside.work:board', 'list_packs', 'ui_app']],
  'work-pack-case': [['kickside.work:board', 'list_packs', 'ui_app']],
  'work-pack-cicd': [['kickside.work:board', 'list_packs', 'ui_app']],
  'work-planning': [['kickside.work:board', 'apply', 'token']],
  'work-templates': [['kickside.work:board', 'apply', 'token']],
}
const git = (...args) => run('git', ['-C', root, ...args])

async function moduleAt(ref, module) {
  const paths = (await git('ls-tree', '-r', '--name-only', ref, `${module}/src/`)).split('\n')
    .filter(path => /\.(yaml|lua)$/.test(path))
  const sources = await Promise.all(paths.map(path => git('show', `${ref}:${path}`)))
  const documents = await parseYamlDocuments(sources.filter((_, index) => paths[index].endsWith('.yaml')))
  const entries = new Map(documents.filter(document => document?.namespace)
    .flatMap(document => (document.entries || []).map(entry => [`${document.namespace}:${entry.name}`, entry])))
  return { entries, text: sources.join('\n') }
}

const names = schema => schema && typeof schema === 'object'
  ? [...Object.keys(schema.properties || {}), ...Object.values(schema).flatMap(names)] : []
const answers = (work, contract, method, field) => (work.entries.get(contract)?.methods || [])
  .filter(item => item.name === method).flatMap(item => item.output_schemas || [])
  .some(schema => names(JSON.parse(schema.definition)).includes(field))

const failures = []
const current = await moduleAt('HEAD', 'work')
for (const name of modules) {
  const module = await moduleAt('HEAD', name)
  const declared = [...module.entries.values()].find(entry => entry.kind === 'ns.dependency' && entry.component === WORK)
  const floor = declared?.version?.match(/^>=(\d+\.\d+\.\d+)$/)?.[1]
  if (!floor) {
    failures.push(`${name} declares no lowest Work version`)
    continue
  }
  const tag = `refs/tags/work-v${floor}`
  if (!(await git('tag', '--list', `work-v${floor}`)).trim()) {
    failures.push(`${name} declares Work ${floor}, which is not released`)
    continue
  }
  const work = await moduleAt(tag, 'work')
  const used = new Set((module.text.match(/kickside\.work(?:\.[a-z_]+)*:[a-z][a-z0-9_]*(?:\.[a-z0-9_]+)*/g) || [])
    .filter(id => current.entries.has(id)))
  for (const id of [...used].sort()) {
    if (!work.entries.has(id)) failures.push(`${name} uses ${id}, which Work ${floor} does not have`)
  }
  for (const [contract, method, field] of fields[name] || []) {
    if (!answers(work, contract, method, field)) {
      failures.push(`${name} reads ${field} from ${contract} ${method}, which Work ${floor} does not answer`)
    }
  }
}
for (const failure of failures) console.error(failure)
if (failures.length) process.exit(1)
console.log(`${modules.length} Work modules declare a sufficient Work version`)
