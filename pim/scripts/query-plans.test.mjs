// SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
// Measure production queries against the PIM migration schema.
// The sqlite3 shell runs them: it reports the VM steps a statement takes.
import { beforeEach, afterEach, test } from 'node:test'
import assert from 'node:assert/strict'
import { execFileSync } from 'node:child_process'
import { mkdtempSync, readFileSync, rmSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { join } from 'node:path'
import { fileURLToPath } from 'node:url'

const ROOT = fileURLToPath(new URL('..', import.meta.url))
let directory
let database

const source = (name) => readFileSync(join(ROOT, 'src', name), 'utf8')

function extract(text, pattern) {
  const match = text.match(pattern)
  assert.ok(match, `production query ${pattern} is missing`)
  return match[1]
}

const literal = (value) => value === null ? 'NULL'
  : typeof value === 'number' ? String(value)
    : `'${value.replaceAll("'", "''")}'`

const sqlite = (script) => execFileSync('sqlite3', ['-batch', '-bail', database],
  { input: script, encoding: 'utf8', maxBuffer: 1 << 26 })

function execute(...statements) {
  sqlite(`BEGIN;\n${statements.join(';\n')};\nCOMMIT;\n`)
}

function insert(head, rows) {
  const statements = []
  for (let at = 0; at < rows.length; at += 500) {
    const values = rows.slice(at, at + 500).map((row) => `(${row.map(literal).join(',')})`)
    statements.push(`${head} VALUES ${values.join(',')}`)
  }
  execute(...statements)
}

// Binds positional values to the $1..$n placeholders the production queries use.
const bind = (values) => ['.parameter init', ...values.map((value, index) =>
  `INSERT INTO temp.sqlite_parameters(key,value) VALUES('$${index + 1}',${literal(value)});`)].join('\n')

function measure(query, values) {
  const output = sqlite(`${bind(values)}\n.mode json\n.stats vmstep\n${query};\n`)
  const steps = output.match(/^VM-steps: (\d+)\s*$/m)
  assert.ok(steps, output)
  const rows = output.replace(/^VM-steps: \d+\s*$/m, '').trim()
  return { rows: rows ? JSON.parse(rows).map((row) => Object.values(row)) : [], steps: Number(steps[1]) }
}

const rowsOf = (query, values) => measure(query, values).rows
const planOf = (query, values) => sqlite(`${bind(values)}\nEXPLAIN QUERY PLAN ${query};\n`)

const range = (from, to) => Array.from({ length: to - from }, (_, index) => from + index)
const pad = (n) => String(n).padStart(5, '0')
const count = (text, part) => assert.ok(text.includes(part), `${part}\n${text}`)
const unsorted = (plan) => assert.ok(!plan.includes('TEMP B-TREE'), plan)

beforeEach(() => {
  directory = mkdtempSync(join(tmpdir(), 'pim-plans-'))
  database = join(directory, 'pim.sqlite')
  const migration = source('migrations/01_catalog.lua').split('local POSTGRES = {')[1].split('local SQLITE')[0]
  execute(...[...migration.matchAll(/\[\[(.*?)\]\]/gs)].map((match) => match[1].trim().replace(/;$/, '')))
  insert('INSERT INTO kickside_pim_publication',
    range(0, 4000).map((n) => ['catalog', 'web', pad(n), pad(n), 'published', 1, '2000']))
})
afterEach(() => rmSync(directory, { recursive: true, force: true }))

const PRODUCT = `INSERT INTO kickside_pim_product(catalog_id,product_id,sku,root_id,family,level,is_item,state,status,version,document,source_seq,created_seq,updated_seq)`
const product = (catalog, id, sku, root, family, state) => [catalog, id, sku, root, family, 0, 1, state, 'active', 1, '{}', '{}', 1, 1]

test('asset retention seeks only collectible versions', () => {
  const repo = source('persist/asset_repo.lua')
  execute(`INSERT INTO kickside_pim_catalog
    (catalog_id,generation,compiled,digest,layout_digest,item_table,applied_seq,product_count,item_count,trashed_count,tombstone_floor_seq,created_at,updated_at)
    VALUES('catalog',1,'{}','','','',1,0,0,0,0,'','')`)
  insert('INSERT INTO kickside_pim_asset(catalog_id,asset_id,due_at,reaping)', [
    ...range(0, 10000).map((n) => ['catalog', pad(n), null, 0]),
    ['catalog', 'due', '2000', 0], ['catalog', 'later', '2100', 0], ['catalog', 'reaping', '2000', 1],
  ])
  for (const [method, bindings, index] of [
    ['due', ['catalog', '2026', 10], 'kickside_pim_asset_due'],
    ['deadline', ['catalog', '2026'], 'kickside_pim_asset_due'],
  ]) {
    const plan = planOf(extract(repo, new RegExp(`function M\\.${method}.*?db:query\\(\\[\\[(.*?)\\]\\]`, 's')), bindings)
    count(plan, index)
    unsorted(plan)
    console.log(`asset retention ${method} plan:`, plan)
  }
})

test('release seeks product', () => {
  const query = extract(source('persist/release_repo.lua'), /query\(\[\[(SELECT p\.channel, p\.release_id, r\.hash.*?)\]\]/s)
  const plan = planOf(query, ['catalog', '00100'])
  count(plan, 'catalog_id=? AND product_id=?')
  console.log('release publication lookup plan:', plan)
})

test('trash retention seeks and excludes the exact cutoff', () => {
  const query = extract(source('persist/product_repo.lua'), /function M.trashed.*?db:query\(\[\[(.*?)\]\]/s)
  const [before, edge, after] = ['2026-11-25T12:00:00Z', '2026-11-25T12:00:01Z', '2026-11-25T12:00:02Z']
  insert(`INSERT INTO kickside_pim_product
    (catalog_id,product_id,sku,root_id,family,level,is_item,state,status,version,document,source_seq,
    created_seq,updated_seq,state_at)`, [['earlier-a', 'trashed', before], ['earlier-b', 'trashed', before],
    ['at-edge', 'trashed', edge], ['later', 'trashed', after], ['other-state', 'purged', before]]
    .map(([id, state, at]) => [...product('catalog', id, id, id, 'generic', state), at]))
  const first = ['catalog', edge, '', '', 1]
  const second = ['catalog', edge, before, 'earlier-a', 10]
  const nextSecond = ['catalog', after, before, 'earlier-b', 10]
  assert.deepEqual(rowsOf(query, first), [['earlier-a', 1, before]])
  assert.deepEqual(rowsOf(query, second), [['earlier-b', 1, before]])
  assert.deepEqual(rowsOf(query, nextSecond), [['at-edge', 1, edge]])
  for (const params of [first, second, nextSecond]) {
    const plan = planOf(query, params)
    count(plan, 'kickside_pim_product_retention')
    unsorted(plan)
    console.log('trash retention keyset plan:', plan)
  }
})

test('model release seeks only open requests for the version', () => {
  const query = extract(source('persist/release_job_repo.lua'), /function M.active.*?ex:query\(\[\[(.*?)\]\]/s)
  insert(`INSERT INTO kickside_pim_release_job
    (catalog_id,request_id,model_id,version,root,identity,job_id,after_product,status)`, [
    ...range(0, 10000).map((n) => [`completed-${pad(n)}`, 1, 'done']),
    ...range(0, 10000).map((n) => [`other-version-${pad(n)}`, 2, 'queued']),
    ['active', 1, 'queued'],
  ].map(([request, version, status]) => ['catalog', request, 'model', version, 1, '{}', 'job', '', status]))
  const params = ['catalog', 'model', 1]
  const { rows, steps } = measure(query, params)
  const plan = planOf(query, params)
  assert.deepEqual(rows, [['active', 'job']])
  count(plan, 'kickside_pim_release_job_model (catalog_id=? AND model_id=? AND version=?)')
  assert.ok(steps < 100, String(steps))
  console.log('model release admission plan:', plan, 'VM steps:', steps)
})

test('proposal quota and decision use indexed access', () => {
  const repo = source('persist/proposal_repo.lua')
  const quota = extract(repo, /\[\[(SELECT COUNT\(\*\) AS n FROM.*?)\]\]/s)
  const decision = extract(repo, /\[\[(UPDATE kickside_pim_proposal.*?)\]\]/s)
  insert(`INSERT INTO kickside_pim_proposal
    (catalog_id,proposal_id,origin,items,base,generation,status,created_by,created_at)`,
  range(0, 2000).map((n) => ['catalog', String(n), '{}', '[]', '{}', 1, 'pending', 'actor', '2000']))
  const params = ['catalog', 5]
  assert.deepEqual(rowsOf(quota, params), [[5]])
  const quotaPlan = planOf(quota, params)
  count(quotaPlan, 'SEARCH kickside_pim_proposal USING COVERING INDEX')
  count(quotaPlan, 'catalog_id=?')
  const decisionPlan = planOf(decision, ['rejected', null, 'reviewer', '2000', 'catalog', '5'])
  count(decisionPlan, 'catalog_id=? AND proposal_id=?')
  console.log('proposal quota and decision plans:', quotaPlan, decisionPlan)
})

test('channel cleanup page work is constant', () => {
  const query = extract(source('persist/release_repo.lua'), /\[\[(SELECT product_id FROM kickside_pim_publication.*?)\]\]/s)
  const steps = []
  for (let page = 0; page < 80; page++) {
    const measured = measure(query, ['catalog', 'web', 50])
    assert.equal(measured.rows.length, 50)
    steps.push(measured.steps)
    const ids = measured.rows.map((row) => literal(row[0])).join(',')
    execute(`UPDATE kickside_pim_publication SET state='withdrawn' WHERE catalog_id='catalog' AND channel='web' AND product_id IN (${ids})`)
  }
  console.log('channel cleanup VM steps pages 1/20/80:', steps[0], steps[19], steps[79])
  // Page cost stays flat as withdrawn rows accumulate; a prefix rescan grows ~50x over 80 pages.
  assert.ok(Math.max(...steps) <= Math.min(...steps) * 1.25, String(steps))
  unsorted(planOf(query, ['catalog', 'web', 50]))
})

test('catalog maintenance page work is bounded', () => {
  insert(`INSERT INTO kickside_pim_catalog(catalog_id,generation,compiled,digest,layout_digest,item_table,applied_seq,product_count,item_count,trashed_count,tombstone_floor_seq,created_at,updated_at)`,
    range(0, 100001).map((n) => [String(n).padStart(6, '0'), 1, '{}', '', '', '', 1, 0, 0, 0, 0, '', '']))
  const query = extract(source('persist/maintenance_repo.lua'), /local CATALOGS_POSTGRES = \[\[(.*?)\]\]/s)
    .replaceAll(' COLLATE "C"', '')
  // One catalog slot plus one lookahead.
  const costs = [['000000', 1], ['049999', 0], ['099999', 0]]
    .map(([cursor, inclusive]) => measure(query, [cursor, inclusive, 2]).steps)
  console.log('maintenance catalog page VM steps:', costs)
  assert.ok(Math.max(...costs) < 200, `catalog discovery must not walk a prefix to fill the page: ${costs}`)
})

test('live family occupancy is an indexed existence seek', () => {
  const query = extract(source('persist/product_repo.lua'), /function M.family_occupied.*?db:query\(\[\[(.*?)\]\]/s)
  insert(PRODUCT, [['occupied', 'live'], ['trashed', 'trashed']].flatMap(([family, state]) =>
    range(0, 10000).map((n) => product('catalog', `${state}-${n}`, `${state}-${n}`, `${state}-${n}`, family, state))))
  execute('ANALYZE')
  const present = measure(query, ['catalog', 'occupied'])
  const missing = measure(query, ['catalog', 'before_occupied'])
  const trashed = measure(query, ['catalog', 'trashed'])
  const costs = [present.steps, missing.steps, trashed.steps]
  console.log('family occupancy VM steps for hit, miss, and trashed-only family:', costs)
  assert.ok(Math.max(...costs) < 100, String(costs))
  assert.equal(present.rows.length, 1)
  assert.deepEqual(missing.rows, [])
  assert.deepEqual(trashed.rows, [])
  const plan = planOf(query, ['catalog', 'occupied'])
  console.log('family occupancy plan:', plan)
  count(plan, 'kickside_pim_product_live_family ((catalog_id,family)>(?,?))')
  unsorted(plan)
  // Keep the one-catalog statistics above and check a candidate in the next catalog.
  insert(PRODUCT, [product('next_catalog', 'other', 'other', 'other', 'trashed', 'live')])
  const cross = measure(query, ['catalog', 'trashed'])
  console.log('family occupancy VM steps for a cross-catalog miss:', cross.steps)
  assert.deepEqual(cross.rows, [])
  assert.ok(cross.steps < 100, String(cross.steps))
})

test('publication tuple seek', () => {
  execute("UPDATE kickside_pim_publication SET state='withdrawn'")
  insert('INSERT INTO kickside_pim_publication',
    range(4000, 8000).map((n) => ['catalog', 'web', pad(n), pad(n), 'withdrawn', 1, '2000']))
  const query = extract(source('persist/release_repo.lua'), /function M.feed.*?db:query\(\[\[(.*?)\]\]/s)
  const costs = []
  for (const cursor of ['00000', '04000', '07799']) {
    const params = query.includes('(p.seq, p.product_id)')
      ? ['catalog', 'web', 1, cursor, 200] : ['catalog', 'web', 1, 1, cursor, 200]
    const plan = planOf(query, params)
    const { rows, steps } = measure(query, params)
    assert.equal(rows.length, 200)
    costs.push(steps)
    unsorted(plan)
    count(plan.replaceAll(' ', ''), '(seq,product_id)>')
  }
  console.log('publication feed steps:', costs)
  assert.ok(Math.max(...costs) < 15000, String(costs))
})

test('publication expiry and floor use index seeks', () => {
  execute("UPDATE kickside_pim_publication SET state='withdrawn' WHERE product_id >= '03900'")
  const repo = source('persist/release_repo.lua')
  const expiry = extract(repo, /function M.prune_publications.*?tx:query\(\[\[(.*?)\]\]/s)
  const params = ['catalog', '2001', 50]
  const plan = planOf(expiry, params)
  count(plan, 'kickside_pim_publication_expiry (catalog_id=? AND updated_at<?)')
  unsorted(plan)
  const { rows, steps } = measure(expiry, params)
  assert.equal(rows.length, 50)
  assert.ok(steps < 1000, String(steps))
  execute("INSERT INTO kickside_pim_publication_floor VALUES('catalog','web',1,'03950')")
  const floor = extract(repo, /function M.publication_floor.*?db:query\(\[\[(.*?)\]\]/s)
  const bindings = ['catalog', 'web', 1, '03949', 0, '']
  count(planOf(floor, bindings), 'catalog_id=? AND channel=?')
  assert.deepEqual(rowsOf(floor, bindings), [[1, '03950', 1]])
  assert.deepEqual(rowsOf(floor, ['catalog', 'web', 1, '03949', 1, '03950']), [[1, '03950', 0]])
})

test('export tuple seek', () => {
  insert(PRODUCT, range(0, 8000).map((n) => product('catalog', pad(n), `sku${n}`, pad(n), 'generic', 'live')))
  const query = extract(source('persist/product_repo.lua'), /function M.export_page.*?db:query\(\[\[(.*?)\]\]/s)
  const costs = []
  for (const cursor of ['00000', '03000', '06999']) {
    const params = query.includes('(p.level, p.product_id)')
      ? ['catalog', 0, cursor, 1000] : ['catalog', 0, 0, cursor, 1000]
    const plan = planOf(query, params)
    const { rows, steps } = measure(query, params)
    assert.equal(rows.length, 1000)
    costs.push(steps)
    unsorted(plan)
    count(plan.replaceAll(' ', ''), '(level,product_id)>')
  }
  console.log('product export steps:', costs)
  assert.ok(Math.max(...costs) < 40000, String(costs))
})

test('merge page seeks only selected holders', () => {
  const refs = [['catalog', 'v:from'], ['catalog', 'v:other'], ['other', 'v:from']].flatMap(([catalog, target]) =>
    range(0, 25000).flatMap((n) => ['1', '2'].map((path) =>
      [catalog, pad(n), target === 'v:other' ? 2 : 1, '', path, 'term', target])))
  insert('INSERT INTO kickside_pim_ref', refs)
  execute('ANALYZE')
  const repo = source('persist/derived_repo.lua')
  const excluded = ' AND product_id NOT IN ($4)'
  const holders = `${extract(repo, /\[\[(SELECT DISTINCT product_id.*?)\]\]/s)}${excluded} ORDER BY product_id LIMIT $5`
  const page = extract(repo, /\[\[(SELECT product_id, attribute_id, ctx, path.*?)\]\]/s)
  const query = `${page}${holders}) holders)${excluded} ORDER BY product_id`
  const params = ['catalog', 'term', 'v:from', '00000', 500]
  count(planOf(query, params), 'kickside_pim_ref_target (catalog_id=? AND kind=? AND target=? AND product_id<?)')
  const { rows, steps } = measure(query, params)
  assert.deepEqual(rows.map((row) => row[0]), range(1, 501).flatMap((n) => [pad(n), pad(n)]))
  assert.ok(steps < 60000, String(steps))
  assert.deepEqual(rowsOf(`SELECT COUNT(*) FROM (${holders}) holders`, [...params.slice(0, 4), 20001]), [[20001]])
})
