// SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
import { test } from 'node:test'
import assert from 'node:assert/strict'
import { resolve as pathResolve } from 'node:path'
import { fileURLToPath } from 'node:url'
import {
  buildDependencyGraph,
  computeAffectedModules,
  loadMatrix,
  loadModules,
  selectModules,
} from './select-modules.mjs'

const REPO_ROOT = pathResolve(fileURLToPath(new URL('..', import.meta.url)))
const loadedModules = loadModules(REPO_ROOT)
const fullMatrix = loadMatrix(REPO_ROOT)
const graph = buildDependencyGraph(REPO_ROOT, loadedModules)
const allModules = [...loadedModules.modules.keys()].sort()

test('module-matrix.json covers every module declared in modules.json with unique keys and compact output', () => {
  const matrixModules = new Set(fullMatrix.include.map((row) => row.module))
  for (const mod of allModules) {
    assert.ok(matrixModules.has(mod), `missing matrix entries for module ${mod}`)
  }
  for (const mod of matrixModules) {
    assert.ok(loadedModules.modules.has(mod), `matrix references undeclared module ${mod}`)
  }
  const seenKeys = new Set()
  for (const row of fullMatrix.include) {
    const key = `${row.module}:${row.engine}:${row.shard ?? ''}`
    assert.ok(!seenKeys.has(key), `duplicate matrix key ${key}`)
    seenKeys.add(key)
    assert.ok(typeof row.commands === 'string' && row.commands.trim().length > 0, `missing commands for ${key}`)
  }
  const fullRes = selectModules({ eventName: 'push', refName: 'main', loadedModules, graph, fullMatrix })
  assert.ok(fullRes.matrix.include.every((row) => row.commands === undefined))
  assert.ok(JSON.stringify(fullRes.matrix).length < 16384)
})

test('leaf module source change selects only that leaf module', () => {
  const res = selectModules({
    eventName: 'pull_request',
    headRef: 'fix/docscout-ocr',
    changedFiles: ['docscout/src/engine/ai.lua'],
    loadedModules,
    graph,
    fullMatrix,
  })
  assert.equal(res.full, false)
  assert.deepEqual(res.modules, ['docscout'])
  assert.equal(res.has_modules, true)
  assert.ok(res.matrix.include.length > 0)
  assert.ok(res.matrix.include.every((row) => row.module === 'docscout'))
})

test('upstream shared module change fans out transitively to dependent modules', () => {
  const workRes = selectModules({
    eventName: 'pull_request',
    headRef: 'fix/work-board',
    changedFiles: ['work/src/board/service.lua'],
    loadedModules,
    graph,
    fullMatrix,
  })
  assert.equal(workRes.full, false)
  for (const expected of [
    'work',
    'work-admin',
    'work-agent-queue',
    'work-kanban',
    'work-pack-case',
    'work-pack-cicd',
    'work-planning',
    'work-search',
    'work-templates',
    'work-time',
  ]) {
    assert.ok(workRes.modules.includes(expected), `expected ${expected} in work fan-out`)
  }
  assert.equal(workRes.modules.includes('docscout'), false)
  assert.equal(workRes.modules.includes('pim'), false)

  const mailRes = selectModules({
    eventName: 'pull_request',
    headRef: 'fix/mail-send',
    changedFiles: ['mail/src/service.lua'],
    loadedModules,
    graph,
    fullMatrix,
  })
  assert.deepEqual(mailRes.modules, ['mail', 'mail-admin'])

  const kanbanRes = selectModules({
    eventName: 'pull_request',
    headRef: 'fix/kanban-view',
    changedFiles: ['work-kanban/src/view.lua'],
    loadedModules,
    graph,
    fullMatrix,
  })
  assert.ok(kanbanRes.modules.includes('work-kanban'))
  assert.ok(kanbanRes.modules.includes('work-pack-case'))
  assert.ok(kanbanRes.modules.includes('work-pack-cicd'))
  assert.equal(kanbanRes.modules.includes('docscout'), false)
})

test('transitive reverse-dependency closure propagates across multiple hops', () => {
  const syntheticGraph = {
    srcConsumers: new Map([
      ['core-a', new Set(['mid-b'])],
      ['mid-b', new Set(['leaf-c'])],
      ['leaf-c', new Set()],
      ['other-d', new Set()],
    ]),
    harnessConsumers: new Map([
      ['leaf-c', new Set(['harness-e'])],
    ]),
  }
  const affected = computeAffectedModules(new Set(['core-a']), new Set(), syntheticGraph)
  assert.deepEqual(affected, ['core-a', 'harness-e', 'leaf-c', 'mid-b'])
})

test('test-only change inside an upstream module selects only that module', () => {
  const res = selectModules({
    eventName: 'pull_request',
    headRef: 'test/work-cases',
    changedFiles: ['work/test/src/board_test.lua'],
    loadedModules,
    graph,
    fullMatrix,
  })
  assert.equal(res.full, false)
  assert.deepEqual(res.modules, ['work'])
})

test('repo-wide or shared files fall back to full matrix', () => {
  for (const file of [
    '.github/workflows/ci.yml',
    'scripts/select-modules.mjs',
    'package.json',
    'Makefile',
    'release-please-config.json',
    'test-support/postgres.sh',
  ]) {
    const res = selectModules({
      eventName: 'pull_request',
      headRef: 'chore/ci-update',
      changedFiles: ['docscout/src/a.lua', file],
      loadedModules,
      graph,
      fullMatrix,
    })
    assert.equal(res.full, true, `expected full matrix for ${file}`)
    assert.deepEqual(res.modules, allModules)
    assert.equal(res.matrix.include.length, fullMatrix.include.length)
  }
})

test('push, workflow_dispatch, workflow_call, release-please, and release-labeled PRs always run full matrix', () => {
  for (const ctx of [
    { eventName: 'push', refName: 'main', changedFiles: ['docscout/src/a.lua'] },
    { eventName: 'workflow_dispatch', refName: 'main', changedFiles: ['docscout/src/a.lua'] },
    { eventName: 'workflow_call', refName: 'main', changedFiles: ['docscout/src/a.lua'] },
    { eventName: 'pull_request', headRef: 'release-please--branches--main', changedFiles: ['docscout/src/a.lua'] },
    { eventName: 'pull_request', headRef: 'feat/x', labels: ['release'], changedFiles: ['docscout/src/a.lua'] },
  ]) {
    const res = selectModules({ ...ctx, loadedModules, graph, fullMatrix })
    assert.equal(res.full, true)
    assert.equal(res.matrix.include.length, fullMatrix.include.length)
  }
})

test('docs-only PR skips module matrix while module src/README.md still selects its module', () => {
  const docsOnly = selectModules({
    eventName: 'pull_request',
    headRef: 'docs/readme',
    changedFiles: ['README.md', 'docs/overview.md', 'docscout/README.md', 'docscout/CHANGELOG.md'],
    loadedModules,
    graph,
    fullMatrix,
  })
  assert.equal(docsOnly.full, false)
  assert.deepEqual(docsOnly.modules, [])
  assert.deepEqual(docsOnly.matrix, { include: [] })
  assert.equal(docsOnly.has_modules, false)

  const srcReadme = selectModules({
    eventName: 'pull_request',
    headRef: 'docs/module-src-readme',
    changedFiles: ['docscout/src/README.md'],
    loadedModules,
    graph,
    fullMatrix,
  })
  assert.equal(srcReadme.full, false)
  assert.deepEqual(srcReadme.modules, ['docscout'])
  assert.equal(srcReadme.has_modules, true)
})
