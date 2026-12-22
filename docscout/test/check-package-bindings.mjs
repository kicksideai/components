#!/usr/bin/env node
// SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
// Check that a reusable package preserves host-selected member authority.
import { execFileSync } from 'node:child_process'
import { createHash } from 'node:crypto'
import { copyFileSync, mkdirSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { dirname, join } from 'node:path'
import { fileURLToPath } from 'node:url'
import { isDeepStrictEqual, parseArgs } from 'node:util'

const { values: args } = parseArgs({ options: { wippy: { type: 'string', default: 'wippy' } } })
const repository = fileURLToPath(new URL('../..', import.meta.url)).replace(/\/$/, '')
const module = join(repository, 'docscout')
const version = JSON.parse(readFileSync(join(repository, '.release-please-manifest.json'), 'utf8')).docscout
const identity = 'kickside/docscout'
const selected = 'app:restricted_members'
const requirement = 'kickside.docscout.security:user_security_scope'
const policy = 'kickside.docscout.security:module_access'

function write(path, value) {
  mkdirSync(dirname(path), { recursive: true })
  writeFileSync(path, `${JSON.stringify(value, null, 2)}\n`)
}

const run = (command, commandArgs, cwd) =>
  execFileSync(command, commandArgs, { cwd, encoding: 'utf8', timeout: 120000, stdio: ['ignore', 'pipe', 'pipe'] })

const root = mkdtempSync(join(tmpdir(), 'docscout-package-bindings-'))
try {
  mkdirSync(join(root, 'empty'))
  write(join(root, 'pack.lock'), {
    directories: { src: join(root, 'empty'), modules: join(root, 'pack-modules') },
    modules: [{ name: identity, version }],
  })
  write(join(root, 'pack.yaml'), { version: '1.0', workspace: { replacements: { [identity]: module } } })
  const artifact = join(root, 'docscout.wapp')
  run(args.wippy, ['pack', '--lock-file', join(root, 'pack.lock'), '--config', join(root, 'pack.yaml'),
    '--module', identity, '--embed', 'kickside.docscout:ui_fs', artifact], repository)
  const digest = createHash('sha256').update(readFileSync(artifact)).digest('hex')
  const vendor = join(root, 'modules/vendor')
  const artifactCopy = join(vendor, `kickside/docscout-${version}.wapp`)
  mkdirSync(dirname(artifactCopy), { recursive: true })
  copyFileSync(artifact, artifactCopy)
  write(join(root, 'wippy.lock'), {
    directories: { src: join(root, 'src'), modules: join(root, 'modules') },
    modules: [{ name: identity, version, hash: digest }],
  })

  const groups = (source, explicit) => {
    const dependency = { name: 'docscout', kind: 'ns.dependency', component: identity, version }
    if (explicit) dependency.parameters = [{ name: requirement, value: selected }]
    write(join(root, 'src/_index.yaml'), {
      version: '1.0',
      namespace: 'app',
      entries: [{ name: 'restricted_members', kind: 'security.scope' }, dependency],
    })
    const config = {
      version: '1.0',
      registry: { dependency_lock_path: join(root, 'wippy.lock'), dependency_vendor_dir: vendor },
      workspace: { include_host_dependencies: false },
    }
    if (source) config.workspace.replacements = { [identity]: module }
    write(join(root, '.wippy.yaml'), config)
    const result = JSON.parse(run(args.wippy, ['registry', 'show', policy, '--json'], root))
    return result.data.groups ?? []
  }

  const observed = {
    source_selected: groups(true, true),
    package_default: groups(false, false),
    package_selected: groups(false, true),
  }
  console.log(JSON.stringify(observed))
  const expected = {
    source_selected: [selected],
    package_default: ['kickside.security.groups:members'],
    package_selected: [selected],
  }
  const failures = Object.entries(expected)
    .filter(([name, value]) => !isDeepStrictEqual(observed[name], value))
    .map(([name, value]) => `${name}: expected ${JSON.stringify(value)}, got ${JSON.stringify(observed[name])}`)
  if (failures.length) {
    console.error(failures.join('\n'))
    process.exitCode = 1
  }
} finally {
  rmSync(root, { recursive: true, force: true })
}
