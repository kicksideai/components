#!/usr/bin/env node
// SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
/* Self-test for check_structure.mjs: run `node --test scripts/test_check_structure.mjs`. */

import assert from 'node:assert/strict'
import { spawnSync } from 'node:child_process'
import fs from 'node:fs'
import path from 'node:path'
import { test } from 'node:test'
import { fileURLToPath } from 'node:url'
import {
  Module,
  Platform,
  RULES,
  StrictYaml,
  checkS14,
  foreignPrivate,
  luaLex,
  platformPrivate,
  run,
} from './check_structure.mjs'

const HERE = path.dirname(fileURLToPath(import.meta.url))
const REPO = path.resolve(HERE, '..')
const FIXTURES = path.join(HERE, 'fixtures')
const PLATFORM = [path.join(FIXTURES, 'platform')]

const fixture = name => path.join(FIXTURES, name)

const EXPECTED_BAD = [
  'S1:src/api/_index.yaml:10',
  'S1:src/api/list.lua:3',
  'S1:src/api/list.lua:4',
  'S1:src/domain/_index.yaml:9',
  'S2:src/command/_index.yaml:10',
  'S2:src/command/_index.yaml:11',
  'S2:src/domain/_index.yaml:12',
  'S2:src/read/_index.yaml:10',
  'S3:src/helpers.lua:1',
  'S4:src/command/_index.yaml:3',
  'S4:src/command/extra.yaml:5',
  'S4:src/orphan/lost.lua:1',
  'S5:src/_index.yaml:19',
  'S5:src/_index.yaml:23',
  'S5:src/_index.yaml:27',
  'S5:src/domain/_index.yaml:13',
  'S5:src/domain/_index.yaml:14',
  'S5:src/domain/_index.yaml:18',
  'S5:src/orphan/lost.lua:1',
  'S5:src/persist/broken.yaml:5',
  'S6:src/api/_index.yaml:12',
  'S6:src/api/list.lua:4',
  'S7:src/api/_index.yaml:15',
  'S7:src/migrations/_index.yaml:12',
  'S8:src/domain/_index.yaml:9',
  'S9:src/sink/_index.yaml:11',
  'S10:src/migrations/_index.yaml:12',
  'S11:src/api/_index.yaml:13',
  'S12:src/persist/_index.yaml:9',
  'S12:src/persist/_index.yaml:12',
  'S12:src/persist/_index.yaml:19',
  'S13:src/api/list.lua:5',
  'S14:src/security/_index.yaml:14',
  'S14:src/security/_index.yaml:21',
  'S14:src/security/_index.yaml:29',
  'S14:src/security/_index.yaml:34',
  'S15:src/_index.yaml:12',
  'S16:src/persist/repo.lua:3',
].sort()

const EXPECTED_BAD_PLATFORM = [
  ['src/jobs/_index.yaml', 12, 'meta.private: true'],
  ['src/jobs/_index.yaml', 13, "private 'persist' namespace"],
  ['src/jobs/_index.yaml', 14, 'meta.service_only: true'],
  ['src/jobs/_index.yaml', 16, "private 'persist' namespace"],
  ['src/jobs/worker.lua', 3, 'meta.private: true'],
  ['src/jobs/worker.lua', 4, 'binding namespace'],
  ['src/jobs/worker.lua', 5, 'handler of kplat.jobs:other_binding method run'],
  ['src/jobs/worker.lua', 6, "private 'persist' namespace (no such entry declared)"],
  ['src/jobs/worker.lua', 7, 'handler of kplat.jobs:port_binding method write'],
  ['src/security/_index.yaml', 9, 'used as a policy resource'],
  ['src/security/_index.yaml', 16, "neither a contract's default binding, a component kind nor a published port"],
]

const EXPECTED_BAD_PLUGIN = [
  'S6:src/_index.yaml:18',
  'S6:src/_index.yaml:24',
].sort()

function withTempDir(parent, prefix, fn) {
  const dir = fs.mkdtempSync(path.join(parent, prefix))
  try {
    return fn(dir)
  } finally {
    fs.rmSync(dir, { recursive: true, force: true })
  }
}

function collectYaml(dir) {
  const out = []
  const visit = (cur) => {
    for (const entry of fs.readdirSync(cur, { withFileTypes: true })) {
      const full = path.join(cur, entry.name)
      if (entry.isDirectory()) visit(full)
      else if (entry.isFile() && entry.name.endsWith('.yaml')) out.push(full)
    }
  }
  if (fs.existsSync(dir)) visit(dir)
  return out
}

const tuples = findings => [...new Set(findings.map(f => `${f.rule}:${f.file}:${f.line}`))].sort()

test('mail transport binding declares the driver layout', () => {
  withTempDir(HERE, 'mail-structure-', (root) => {
    const transport = path.join(root, 'src', 'transport')
    fs.mkdirSync(transport, { recursive: true })
    fs.writeFileSync(
      path.join(root, 'src', '_index.yaml'),
      `namespace: example.relay
entries:
  - name: transport
    kind: contract.binding
    contracts:
      - contract: kickside.mail:transport
        methods: { send: "example.relay.transport:send" }
`,
    )
    fs.writeFileSync(
      path.join(transport, '_index.yaml'),
      `namespace: example.relay.transport
entries:
  - name: send
    kind: function.lua
    source: "return {}"
`,
    )
    const module = run(root)
    assert.deepEqual(module.findings.map(String), [])
    assert.equal(module.level('transport'), 'transport')
  })
})

test('work plugins are below reads and above domain', () => {
  const module = run(fixture('good-work'))
  assert.deepEqual(module.findings.map(String), [])
  assert.equal(module.level('plugins'), 'persist')
})

test('work harness yamls load strictly', () => {
  const files = []
  for (const entry of fs.readdirSync(REPO, { withFileTypes: true })) {
    if (entry.isDirectory() && entry.name.startsWith('work')) {
      files.push(...collectYaml(path.join(REPO, entry.name, 'test', 'src')))
    }
  }
  files.sort()
  assert.ok(files.length > 0)
  for (const file of files) {
    const loader = new StrictYaml()
    loader.load(fs.readFileSync(file, 'utf8'))
    assert.deepEqual(loader.problems, [], path.relative(REPO, file))
  }
})

test('work structure target fails on findings', () => {
  withTempDir(HERE, 'work-structure-', (root) => {
    fs.cpSync(fixture('good-work'), path.join(root, 'work'), { recursive: true })
    fs.copyFileSync(path.join(REPO, 'work', 'Makefile'), path.join(root, 'work', 'Makefile'))
    fs.writeFileSync(path.join(root, 'work', 'src', 'violation.lua'), 'return {}\n')
    fs.mkdirSync(path.join(root, 'scripts'))
    fs.copyFileSync(path.join(REPO, 'scripts', 'check_structure.mjs'), path.join(root, 'scripts', 'check_structure.mjs'))
    const result = spawnSync('make', ['-C', 'work', 'structure', 'STRUCTURE_PEERS=work', 'STRUCTURE_PLATFORM_ARGS='], {
      cwd: root,
      encoding: 'utf8',
    })
    const output = `${result.stdout}${result.stderr}`
    assert.notEqual(result.status, 0, output)
    assert.ok(output.includes('S3 src/violation.lua:1'), output)
    assert.match(output, /work \(kickside\.work\): [1-9][0-9]* findings/)
  })
})

test('mail structure target passes on mail', () => {
  const result = spawnSync('make', ['-C', 'mail', 'structure'], { cwd: REPO, encoding: 'utf8' })
  const output = `${result.stdout}${result.stderr}`
  assert.equal(result.status, 0, output)
  assert.ok(output.includes('mail (kickside.mail): 0 findings'), output)
})

test('mail admin tab can name its dependency http endpoint', () => {
  const module = run(path.join(REPO, 'mail-admin'), [], [path.join(REPO, 'mail')])
  assert.deepEqual(module.findings.map(String), [])
})

test('mail structure target rejects a violation', () => {
  withTempDir(HERE, 'mail-structure-', (root) => {
    fs.cpSync(fixture('good'), path.join(root, 'mail'), { recursive: true })
    fs.writeFileSync(path.join(root, 'mail', 'src', 'violation.lua'), 'return {}\n')
    for (const rel of [
      'mail/Makefile',
      'mail/scripts/check-module.mjs',
      'scripts/check_structure.mjs',
      'scripts/module-rules.mjs',
    ]) {
      const target = path.join(root, ...rel.split('/'))
      fs.mkdirSync(path.dirname(target), { recursive: true })
      fs.copyFileSync(path.join(REPO, ...rel.split('/')), target)
    }
    const result = spawnSync('make', ['-C', 'mail', 'structure'], { cwd: root, encoding: 'utf8' })
    const output = `${result.stdout}${result.stderr}`
    assert.ok(output.includes('S3 src/violation.lua:1'), output)
    assert.notEqual(result.status, 0, output)
  })
})

test('pim event port allows only the documented catalog binding field', () => {
  withTempDir(REPO, '.pim-port-', (directory) => {
    const plugin = path.join(directory, 'third-plugin')
    fs.cpSync(path.join(REPO, 'pim', 'test', 'plugins', 'third-plugin'), plugin, { recursive: true })
    const peers = [path.join(REPO, 'pim')]
    const clean = run(plugin, [], peers)
    assert.deepEqual(clean.findings.map(String), [])

    const events = path.join(plugin, 'src', 'events', '_index.yaml')
    const source = fs.readFileSync(events, 'utf8')
    fs.writeFileSync(
      events,
      source
        .replace('binding: example.third.binding:attachment', 'binding: kickside.pim.binding:catalog')
        .replace('type: kickside.automation.port', 'type: other.port'),
    )
    const bad1 = run(plugin, [], peers)
    assert.deepEqual(bad1.findings.map(f => f.rule), ['S6'])

    fs.writeFileSync(
      events,
      source
        .replace('binding: example.third.binding:attachment', 'binding: kickside.pim.binding:catalog')
        .replace('event: example.third.events:sample.recorded', 'event: example.third.events:absent'),
    )
    const bad2 = run(plugin, [], peers)
    assert.deepEqual(bad2.findings.map(f => f.rule), ['S6'])
  })
})

test('pim structure target enforces findings', () => {
  withTempDir(REPO, '.pim-structure-', (root) => {
    for (const rel of [
      'pim/Makefile',
      'pim/wippy.yaml',
      'pim/.kickside-module.json',
      'pim/scripts/check-module.mjs',
      'pim/scripts/module-rules.mjs',
    ]) {
      const dest = path.join(root, ...rel.split('/'))
      fs.mkdirSync(path.dirname(dest), { recursive: true })
      fs.copyFileSync(path.join(REPO, ...rel.split('/')), dest)
    }
    fs.cpSync(path.join(REPO, 'pim', 'src'), path.join(root, 'pim', 'src'), { recursive: true })

    const clean = spawnSync('make', ['-C', path.join(root, 'pim'), 'structure'], { encoding: 'utf8' })
    assert.equal(clean.status, 0, `${clean.stdout}${clean.stderr}`)
    assert.ok(clean.stdout.includes('0 findings'))

    fs.writeFileSync(path.join(root, 'pim', 'src', 'structure_fixture.lua'), 'return {}\n')
    const planted = spawnSync('make', ['-C', path.join(root, 'pim'), 'structure'], { encoding: 'utf8' })
    const output = `${planted.stdout}${planted.stderr}`
    assert.ok(output.includes('S3 src/structure_fixture.lua:1'), output)
    assert.notEqual(planted.status, 0, output)
  })
})

test('pim plugin adapters cannot import reads', () => {
  const m = run(fixture('pim'))
  assert.equal(m.level('plugins'), 'persist')
  assert.deepEqual(tuples(m.findings), ['S2:src/plugins/_index.yaml:10'])
})

test('conforming module is clean', () => {
  const m = run(fixture('good'), ['good'], [fixture('good-plugin')])
  assert.deepEqual(m.findings.map(String), [])
})

test('migration objects use the root namespace prefix', () => {
  withTempDir(HERE, 'migration-prefix-', (root) => {
    const migrations = path.join(root, 'src', 'migrations')
    fs.mkdirSync(migrations, { recursive: true })
    fs.writeFileSync(
      path.join(root, 'src', '_index.yaml'),
      'namespace: kickside.work.time\n' +
      'entries:\n' +
      '  - name: target_db\n' +
      '    kind: ns.requirement\n' +
      '    targets:\n' +
      '      - entry: kickside.work.time.migrations:schema\n' +
      '        path: .meta.target_db\n',
    )
    fs.writeFileSync(
      path.join(migrations, '_index.yaml'),
      'namespace: kickside.work.time.migrations\n' +
      'entries:\n' +
      '  - name: schema\n' +
      '    kind: function.lua\n' +
      '    source: file://schema.lua\n' +
      '    meta: {type: migration}\n',
    )
    const schema = path.join(migrations, 'schema.lua')
    const valid =
      'local schema = [[\n' +
      'CREATE TABLE IF NOT EXISTS public."kickside_work_time_item" (id TEXT);\n' +
      'CREATE INDEX kickside_work_time_item_id ON kickside_work_time_item(id);\n' +
      ']]\n'
    fs.writeFileSync(schema, valid)
    assert.deepEqual(run(root).findings.map(String), [])

    fs.writeFileSync(
      schema,
      valid +
      'local invalid = [[\n' +
      'create table work_time_item (id TEXT);\n' +
      'CREATE UNIQUE INDEX IF NOT EXISTS "work_time_item_id" ON work_time_item(id);\n' +
      ']]\n',
    )
    assert.deepEqual(run(root).findings.map(String), [
      'S18 src/migrations/schema.lua:6 table work_time_item must start with kickside_work_time_',
      'S18 src/migrations/schema.lua:7 index work_time_item_id must start with kickside_work_time_',
    ])
  })
})

test('generated table bases use the root namespace prefix', () => {
  withTempDir(HERE, 'generated-prefix-', (root) => {
    const persist = path.join(root, 'src', 'persist')
    fs.mkdirSync(persist, { recursive: true })
    fs.writeFileSync(path.join(root, 'src', '_index.yaml'), 'namespace: kickside.work.time\nentries: []\n')
    fs.writeFileSync(
      path.join(persist, '_index.yaml'),
      'namespace: kickside.work.time.persist\nentries:\n' +
      '  - name: generated\n    kind: library.lua\n    source: file://generated.lua\n',
    )
    fs.writeFileSync(
      path.join(persist, 'generated.lua'),
      'local names = {}\n' +
      'local base = "wrong_" .. token\n' +
      'local valid = names.from_base("kickside_work_time_" .. token)\n' +
      '-- local base = "comment_" .. token\n' +
      'local message = "wrong_" .. token\n' +
      "return names.from_base('work_time_' .. token .. suffix)\n",
    )
    assert.deepEqual(run(root).findings.map(String), [
      'S18 src/persist/generated.lua:2 generated table base wrong_ must start with kickside_work_time_',
      'S18 src/persist/generated.lua:6 generated table base work_time_ must start with kickside_work_time_',
    ])
  })
})

test('violating module hits every rule at exact locations', () => {
  const m = run(fixture('bad'), ['bad'], [fixture('bad-plugin')])
  assert.deepEqual(tuples(m.findings), EXPECTED_BAD)
  const rulesHit = new Set(m.findings.map(f => f.rule))
  const expectedRules = new Set(Object.keys(RULES).filter(r => r !== 'S17' && r !== 'S18'))
  assert.deepEqual([...rulesHit].sort(), [...expectedRules].sort())
})

test('s10 applies only to greenfield modules', () => {
  const m = run(fixture('bad'))
  assert.ok(!m.findings.some(f => f.rule === 'S10'))
})

test('s13 needs the dependent as peer', () => {
  const m = run(fixture('bad'))
  assert.ok(!m.findings.some(f => f.rule === 'S13'))
})

test('plugin reaches host through contracts client types and public groups', () => {
  const m = run(fixture('good-plugin'), [], [fixture('good')])
  assert.deepEqual(m.findings.map(String), [])
})

test('plugin private group and requirement target on host are refused', () => {
  const m = run(fixture('bad-plugin'), [], [fixture('bad')])
  assert.deepEqual(tuples(m.findings), EXPECTED_BAD_PLUGIN)
})

test('module without command layer keeps writer in persist', () => {
  const m = run(fixture('small'))
  assert.deepEqual(m.findings.map(String), [])
})

test('http prefixes from own policy requirement defaults are allowed', () => {
  const m = run(fixture('good-http-prefix'))
  assert.deepEqual(m.findings.map(String), [])
})

test('http prefixes are refused without the own http requirement', () => {
  const m = run(fixture('bad-http-prefix'), [], [fixture('good-http-prefix')])
  assert.deepEqual(tuples(m.findings), [
    'S14:src/_index.yaml:10',
    'S14:src/_index.yaml:16',
    'S14:src/_index.yaml:22',
    'S14:src/_index.yaml:28',
    'S14:src/security/_index.yaml:8',
  ].sort())
})

test('layer overrides place module specific folders', () => {
  const m = run(fixture('mail'))
  assert.equal(m.level('persist'), 'persist')
  assert.equal(m.level('delivery'), 'jobs')
  assert.equal(m.level('render'), 'persist')
  assert.equal(m.level('settings'), 'jobs')
  assert.deepEqual(m.findings.filter(f => f.rule === 'S2').map(String), [])
  assert.equal(new Module(fixture('good')).level('settings'), 'persist')
})

test('mail overlay wildcards allow template get only on draft sets', () => {
  const m = run(fixture('mail'))
  const got = m.findings.filter(f => f.rule === 'S14').map(f => `${f.file}:${f.line}`)
  assert.deepEqual(got, [26, 26, 32, 39, 51].map(line => `src/security/_index.yaml:${line}`))
})

test('identity wildcards need a private service policy with own producers', () => {
  const m = new Module(fixture('identity'))
  checkS14(m)
  const got = m.findings.filter(f => f.rule === 'S14').map(f => f.message.split(/\s+/)[1]).sort()
  assert.deepEqual(got, [
    'acme.identity.security:extra_action',
    'acme.identity.security:foreign_producer',
    'acme.identity.security:grouped',
    'acme.identity.security:no_producers',
    'acme.identity.security:not_service_only',
    'acme.identity.security:scope_create',
  ])
})

test('a folder outside the module layout is reported', () => {
  withTempDir(REPO, '.layout-', (directory) => {
    const mod = path.join(directory, 'good')
    fs.cpSync(fixture('good'), mod, { recursive: true })
    const extra = path.join(mod, 'src', 'time')
    fs.mkdirSync(extra)
    fs.writeFileSync(path.join(extra, '_index.yaml'), 'version: "1.0"\nnamespace: acme.good.time\nentries: []\n')
    const got = run(mod).findings.filter(f => f.rule === 'S4').map(String)
    assert.deepEqual(got, ['S4 src/time/_index.yaml:1 folder src/time/ is not part of the module layout'])
  })
})

test('mail owns its overlay namespaces without index files', () => {
  const m = run(fixture('mail'), [], [fixture('good')])
  const got = m.findings.filter(f => f.rule === 'S6').map(f => f.message.split(/\s+/)[1].replace(/:$/, '')).sort()
  assert.deepEqual(got, ['kickside.mail.driver_example.draft:*', 'kickside.mail.other:*'])
  const peer = new Module(fixture('good'))
  assert.equal(foreignPrivate(peer, 'kickside.mail.projection:marker', [m]), 'private namespace kickside.mail.projection of mail')
})

test('mail overlay wildcards do not apply to other modules', () => {
  const m = new Module(fixture('mail'))
  m.rootNs = 'kickside.mail.admin'
  checkS14(m)
  const got = m.findings.filter(f => f.rule === 'S14').map(f => f.line)
  assert.ok(got.includes(8))
  assert.ok(got.includes(14))
  assert.ok(got.includes(20))
})

test('peer module allows root client and contracts only', () => {
  const peer = new Module(fixture('good'))
  const fake = new Module(fixture('bad'))
  assert.equal(foreignPrivate(fake, 'acme.good:client', [peer]), null)
  assert.notEqual(foreignPrivate(fake, 'acme.good:db_config', [peer]), null)
  assert.notEqual(foreignPrivate(fake, 'acme.good.read:reader', [peer]), null)
  assert.equal(foreignPrivate(fake, 'acme.good.security:plugins', [peer], 'groups'), null)
  assert.notEqual(foreignPrivate(fake, 'acme.good.security:plugins', [peer]), null)
})

test('peer ui app declaration is bindable by id', () => {
  withTempDir(HERE, 'ui-app-', (root) => {
    const src = path.join(root, 'app', 'src')
    fs.mkdirSync(src, { recursive: true })
    fs.writeFileSync(path.join(root, 'app', 'wippy.yaml'), 'organization: acme\nmodule: app\n')
    fs.writeFileSync(
      path.join(src, '_index.yaml'),
      "version: '1.0'\nnamespace: acme.app\nentries:\n" +
      '- name: board_app\n  kind: registry.entry\n  meta: {type: kickside.work.ui.app, title: App}\n' +
      '- name: page\n  kind: registry.entry\n  meta: {type: view.component}\n',
    )
    const peer = new Module(path.join(root, 'app'))
    const fake = new Module(fixture('bad'))
    assert.equal(foreignPrivate(fake, 'acme.app:board_app', [peer]), null)
    assert.notEqual(foreignPrivate(fake, 'acme.app:page', [peer]), null)
  })
})

test('platform index records entry facts', () => {
  const p = new Platform(PLATFORM)
  assert.deepEqual(p.modules.map(m => m.rootNs).sort(), ['kickside.settings', 'kplat.jobs'])
  const runtime = p.entries.get('kplat.jobs.security:module_runtime')
  assert.equal(runtime.private, true)
  assert.equal(runtime.where, 'core/kjobs/src/security/_index.yaml:15')
  assert.equal(p.entries.get('kplat.jobs.security:module_access').role, 'module_access policy')
  assert.equal(p.entries.get('kplat.jobs.security:worker_only').serviceOnly, true)
  assert.equal(p.entries.get('kplat.jobs.persist:repo').segment, 'persist')
  assert.equal(p.entries.get('kplat.jobs:api_binding').defaultBinding, true)
  assert.equal(p.entries.get('kplat.jobs:other_binding').defaultBinding, false)
  assert.equal(p.entries.get('kplat.jobs:other_binding').publishedPort, false)
  assert.equal(p.entries.get('kplat.jobs:port_binding').publishedPort, true)
  assert.equal(p.entries.get('kplat.jobs.binding:run_func').role, 'binding function')
  assert.equal(p.entries.get('kplat.jobs:list_handler').handlerOf, 'kplat.jobs:other_binding method run')
  assert.equal(p.entries.get('kplat.jobs.api:status').handlerOf, 'endpoint kplat.jobs.api:status.endpoint')
  assert.equal(p.entries.get('kplat.jobs.api:status.endpoint').role, 'endpoint')
  assert.equal(p.owner('kplat.jobs.persist'), p.owner('kplat.jobs'))
  assert.equal(p.resolve('kplat.jobs:jobs.enqueue'), p.entries.get('kplat.jobs:jobs'))
})

test('public platform references pass', () => {
  const m = run(fixture('good-platform'), [], [], PLATFORM)
  assert.deepEqual(m.findings.map(String), [])
})

test('private platform references are refused with the platform file', () => {
  const m = run(fixture('bad-platform'), [], [], PLATFORM)
  assert.deepEqual([...new Set(m.findings.map(f => f.rule))], ['S17'])
  assert.deepEqual(
    m.findings.map(f => `${f.file}:${f.line}`).sort(),
    EXPECTED_BAD_PLATFORM.map(([rel, line]) => `${rel}:${line}`).sort(),
  )
  for (const [rel, line, why] of EXPECTED_BAD_PLATFORM) {
    const message = m.findings.find(f => f.file === rel && f.line === line).message
    assert.ok(message.includes(why), `${rel}:${line} ${message}`)
    assert.match(message, /\((?:core|platform)\/[\w/]+_index\.yaml:\d+\)$|no such entry declared\)$/)
  }
})

test('published platform group passes and unpublished group is refused', () => {
  const good = run(fixture('good-platform-group'), [], [], PLATFORM)
  assert.deepEqual(good.findings.map(String), [])
  const bad = run(fixture('bad-platform-group'), [], [], PLATFORM)
  assert.deepEqual(tuples(bad.findings), ['S7:src/jobs/_index.yaml:13'])
  assert.ok(bad.findings[0].message.includes('kplat.jobs.security:unpublished_consumer, which no policy of'))
})

test('platform group is a host group without a platform index', () => {
  const m = run(fixture('good-platform-group'))
  const s7 = m.findings.filter(f => f.rule === 'S7')
  assert.deepEqual(s7.map(f => `${f.rule}:${f.line}`), ['S7:13'])
  assert.ok(s7[0].message.includes('host security group'))
})

test('platform index records published groups', () => {
  const p = new Platform(PLATFORM)
  const owner = p.owner('kplat.jobs.security')
  assert.deepEqual([...owner.publicGroups], ['kplat.jobs.security:consumer'])
})

test('endpoint outside policy resources and allowlisted endpoint pass', () => {
  const p = new Platform(PLATFORM)
  assert.equal(platformPrivate(p, 'kplat.jobs.api:status.endpoint', false), null)
  assert.notEqual(platformPrivate(p, 'kplat.jobs.api:status.endpoint', true), null)
  assert.equal(platformPrivate(p, 'kickside.settings.api:list_settings.endpoint', true), null)
})

test('platform namespaces move from s6 heuristic to s17', () => {
  const without = run(fixture('bad-platform'))
  assert.ok(!without.findings.some(f => f.rule === 'S17'))
  assert.ok(without.findings.some(f => f.rule === 'S6'))
  const withPlat = run(fixture('bad-platform'), [], [], PLATFORM)
  assert.ok(!withPlat.findings.some(f => f.rule === 'S6'))
})

test('lua lexer ignores comments and keeps string lines', () => {
  const source = '-- SELECT x FROM t\nlocal a = [[\nSELECT 1 FROM t]]\nlocal b = "x"\n'
  const [strings, code, spans] = luaLex(source)
  assert.deepEqual(strings, [[2, '\nSELECT 1 FROM t'], [4, 'x']])
  assert.deepEqual(spans.map(([s, e]) => source.slice(s, e)), ['[[\nSELECT 1 FROM t]]', '"x"'])
  assert.ok(!code.includes('SELECT'))
  assert.equal((code.match(/\n/g) || []).length, 4)
})

test('yaml merge keys are not duplicates', () => {
  const parser = new StrictYaml()
  const doc = parser.load('base: &b { a: 1, c: 3 }\nm:\n  <<: *b\n  a: 2\n')
  assert.deepEqual(parser.problems, [])
  assert.deepEqual(Object.fromEntries(doc.get('m').entries()), { a: 2, c: 3 })
})
