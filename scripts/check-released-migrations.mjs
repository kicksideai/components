#!/usr/bin/env node
// SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
// Check the migrations a supported Components release has already shipped.
import { execFileSync } from 'node:child_process'
import { readFileSync } from 'node:fs'
import { posix } from 'node:path'
import { isDeepStrictEqual } from 'node:util'
import { parse } from 'yaml'

const git = (...args) => execFileSync('git', args, { maxBuffer: 1 << 26 })
const load = (source) => parse(source.toString('utf8'), { version: '1.1' })

function fail(message) {
  console.error(message)
  process.exit(1)
}

function check(module) {
  const tag = git('describe', '--tags', '--first-parent', '--abbrev=0', '--match', `${module}-v[0-9]*`, 'HEAD')
    .toString().trim()
  const folder = posix.join(module, 'src', 'migrations')
  const index = posix.join(folder, '_index.yaml')
  const released = load(git('show', `${tag}:${index}`))
  const current = load(readFileSync(index))
  if (current.namespace !== released.namespace) fail(`${index}: released namespace changed since ${tag}`)
  const entries = new Map(current.entries.map((entry) => [entry.name, entry]))
  for (const old of released.entries) {
    if (old.meta?.type !== 'migration') continue
    const { name } = old
    if (!isDeepStrictEqual(entries.get(name), old)) fail(`${index}: released migration ${name} changed since ${tag}`)
    const source = posix.join(folder, old.source.replace(/^file:\/\//, ''))
    if (!readFileSync(source).equals(git('show', `${tag}:${source}`))) {
      fail(`${source}: released migration changed since ${tag}`)
    }
  }
  console.log(`${module}: released migrations match ${tag}`)
}

for (const module of process.argv.slice(2)) check(module)
