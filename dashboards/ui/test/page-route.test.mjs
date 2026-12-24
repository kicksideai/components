// SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
import { test } from 'node:test'
import assert from 'node:assert/strict'
import { resolvePage, pageLookup, surfacePath, componentTag, navProvider } from '../src/page-route.mjs'

const page = { id: 'kickside.dashboards.pages:sales', path: '/dashboards/dash/sales', provider: navProvider, render: 'component', component_tag: componentTag }
const match = { id: page.id, subPath: '' }
test('resolves the page by the complete custom nav path', () => {
  assert.deepEqual(resolvePage([page], page.path, '/'), match)
  assert.deepEqual(resolvePage([page], `${page.path}/?q=1#x`, '/'), match)
  assert.deepEqual(resolvePage([{ ...page, path: '/reports/dash/sales' }], '/reports/dash/sales', '/'), match)
})
test('uses the host base-path only when path is absent', () => {
  assert.deepEqual(resolvePage([page], '', page.path), match)
  assert.equal(resolvePage([page], '/missing', page.path), null)
})
test('returns the rest of the path for a prefix match', () => {
  assert.deepEqual(resolvePage([page], `${page.path}/region/east?q=1#x`, page.path), {
    id: page.id, subPath: '/region/east',
  })
})
test('requires a slash boundary after the listed path', () => {
  assert.equal(resolvePage([page], `${page.path}-2`, page.path), null)
})
test('chooses the longest listed path even when base-path names the shorter page', () => {
  const nested = { ...page, id: 'kickside.dashboards.pages:regional', path: `${page.path}/region` }
  assert.deepEqual(resolvePage([page, nested], `${nested.path}/east`, page.path), {
    id: nested.id, subPath: '/east',
  })
})
test('joins the shell base-path and route, and lets an explicit path win', () => {
  assert.equal(surfacePath('', page.path, '~inspect-768'), `${page.path}/~inspect-768`)
  assert.equal(surfacePath('', `${page.path}/`, '/region/east'), `${page.path}/region/east`)
  assert.equal(surfacePath('', page.path, ''), page.path)
  assert.equal(surfacePath(`${page.path}/~inspect-390`, '/other', '~inspect-768'), `${page.path}/~inspect-390`)
  assert.equal(surfacePath(undefined, undefined, undefined), '')
  assert.deepEqual(resolvePage([page], surfacePath('', page.path, '~inspect-768'), page.path), { id: page.id, subPath: '/~inspect-768' })
})
test('does not mount denied, removed, hidden or unrelated navigation', () => {
  assert.equal(resolvePage([], page.path, ''), null)
  assert.equal(resolvePage([{ ...page, hidden: true }], page.path, ''), null)
  assert.equal(resolvePage([{ ...page, component_tag: 'another-surface' }], page.path, ''), null)
  assert.equal(resolvePage([{ ...page, id: 'other:page' }], page.path, ''), null)
})
test('rejects custom, declared and other providers even when the page ID and tag match', () => {
  assert.equal(resolvePage([{ ...page, provider: undefined, source: 'custom' }], page.path, ''), null)
  assert.equal(resolvePage([{ ...page, provider: 'kickside.ui:registry_nav_provider', source: 'declared' }], page.path, ''), null)
  assert.equal(resolvePage([{ ...page, provider: 'other:nav_provider', source: 'provider' }], page.path, ''), null)
})
test('keeps the mounted page during a refresh that resolves the same ID', async () => {
  const pending = []
  const applied = []
  const lookup = pageLookup(() => new Promise(resolve => pending.push(resolve)), (...args) => applied.push(args))
  const first = lookup.load(page.path, '')
  pending[0]([page])
  await first
  const refresh = lookup.load(page.path, '')
  assert.deepEqual(applied.at(-1), [match, true])
  pending[1]([page])
  await refresh
  assert.deepEqual(applied.slice(1), [[match, false], [match, true], [match, false]])
})
test('replaces the mounted page only after a different ID or removal resolves', async () => {
  const applied = []
  let items = [page]
  const lookup = pageLookup(async () => items, (...args) => applied.push(args))
  await lookup.load(page.path, '')
  const other = { ...page, id: 'kickside.dashboards.pages:other' }
  items = [other]
  const change = lookup.load(page.path, '')
  assert.deepEqual(applied.at(-1), [match, true])
  await change
  assert.deepEqual(applied.at(-1), [{ id: other.id, subPath: '' }, false])
  items = []
  await lookup.load(page.path, '')
  assert.deepEqual(applied.at(-1), [null, false])
})
test('clears a mounted page when its provider disappears or the refresh fails', async () => {
  const applied = []
  let items = [page]
  let unavailable = false
  const lookup = pageLookup(async () => {
    if (unavailable) throw Error('unavailable')
    return items
  }, (...args) => applied.push(args))
  await lookup.load(page.path, '')
  items = [{ ...page, provider: undefined }]
  await lookup.load(page.path, '')
  assert.deepEqual(applied.at(-1), [null, false])
  items = [page]
  await lookup.load(page.path, '')
  unavailable = true
  await lookup.load(page.path, '')
  assert.deepEqual(applied.at(-1), [null, false])
})
test('ignores obsolete responses', async () => {
  const pending = []
  const applied = []
  const lookup = pageLookup(() => new Promise(resolve => pending.push(resolve)), (...args) => applied.push(args))
  const first = lookup.load(page.path, '')
  const second = lookup.load('/missing', '')
  pending[1]([])
  await second
  pending[0]([page])
  await first
  assert.deepEqual(applied.at(-1), [null, false])
})
test('clears unavailable responses and ignores loads after unmount', async () => {
  const applied = []
  const failed = pageLookup(async () => { throw Error('unavailable') }, (...args) => applied.push(args))
  await failed.load(page.path, '')
  assert.deepEqual(applied.at(-1), [null, false])
  let finish
  const lookup = pageLookup(() => new Promise(resolve => { finish = resolve }), (...args) => applied.push(args))
  const load = lookup.load(page.path, '')
  lookup.dispose()
  finish([page])
  await load
  assert.deepEqual(applied.at(-1), [null, true])
})
