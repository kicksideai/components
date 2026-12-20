// SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
import { expect, it } from 'vitest'
import { slotsOf, slotTags } from './placements'
import { createSchema, plugin, withPlacements } from './test/fixtures'
import type { Placement } from './types'

const panel = (tag: string, extra: Partial<Placement> = {}): Placement => ({ slot: 'panel', tag, title: tag, access: 'read', target: 'product', ...extra })

it('mounts placements of active, admitted plugins only', () => {
  const schema = { ...createSchema(), plugins: [
    plugin([panel('kickside-on')]),
    plugin([panel('kickside-off')], { plugin: 'off', active: false }),
    plugin([panel('kickside-broken')], { plugin: 'broken', problem: { code: 'plugin_not_admitted', message: 'not admitted' } }),
  ] }
  expect(slotsOf(schema).panels.map(p => p.tag)).toEqual(['kickside-on'])
})

it('keeps placements the reader can use on this catalog', () => {
  const reader = { ...withPlacements([
    panel('kickside-read'),
    { slot: 'action', tag: 'kickside-admin', title: 'Locations', access: 'admin', target: 'catalog' },
  ]), access: { read: true, write: false, admin: false } }
  const slots = slotsOf(reader)
  expect(slots.panels.map(p => p.tag)).toEqual(['kickside-read'])
  expect(slots.actions).toEqual([])
})

it('follows the adopted aspects of the catalog', () => {
  const schema = withPlacements([
    { slot: 'column', tag: 'kickside-core', title: 'Core', access: 'read', aspects: ['core'] },
    { slot: 'column', tag: 'kickside-stock', title: 'Stock', access: 'read', aspects: ['inventory'] },
  ])
  expect(slotsOf(schema).columns.map(p => p.tag)).toEqual(['kickside-core'])
})

it('orders by order, then tag, and groups editors and link roles', () => {
  const schema = withPlacements([
    panel('kickside-b', { order: 10 }), panel('kickside-a', { order: 10 }), panel('kickside-first', { order: 1 }),
    { slot: 'editor', tag: 'kickside-editor', title: 'Editor', access: 'read', type_ref: 'example:type' },
    { slot: 'link', tag: 'kickside-picker', title: 'Location', access: 'read', target: 'picker', kind: 'shelf.location' },
    { slot: 'link', tag: 'kickside-detail', title: 'Location', access: 'read', target: 'detail', kind: 'shelf.location' },
  ])
  const slots = slotsOf(schema)
  expect(slots.panels.map(p => p.tag)).toEqual(['kickside-first', 'kickside-a', 'kickside-b'])
  expect(slots.editors).toEqual({ 'example:type': 'kickside-editor' })
  expect(slots.links).toEqual({ 'shelf.location': { picker: 'kickside-picker', detail: 'kickside-detail' } })
  expect(slotTags(slots).sort()).toEqual(['kickside-a', 'kickside-b', 'kickside-detail', 'kickside-editor', 'kickside-first', 'kickside-picker'])
})
