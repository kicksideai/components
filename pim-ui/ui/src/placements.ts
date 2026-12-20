// SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
// Placement protocol v1: the pages read the placements of the catalog's active,
// admitted plugins from get_schema, keep those the reader's catalog access and
// the catalog's adopted aspects admit, and order them by `order`, then tag.
import type { Placement, SchemaView, Slots } from './types'

export const emptySlots = (): Slots => ({ panels: [], columns: [], actions: [], editors: {}, links: {} })

function adoptedAspects(schema: SchemaView): Set<string> {
  const out = new Set<string>()
  for (const code of Object.keys(schema.attributes)) {
    const dot = code.indexOf('.')
    if (dot > 0) out.add(code.slice(0, dot))
  }
  return out
}

function byOrder(a: Placement, b: Placement): number {
  return (a.order ?? 100) - (b.order ?? 100) || a.tag.localeCompare(b.tag)
}

export function slotsOf(schema: SchemaView): Slots {
  const aspects = adoptedAspects(schema)
  const visible = schema.plugins
    .filter(plugin => plugin.active && !plugin.problem)
    .flatMap(plugin => plugin.placements ?? [])
    .filter(placement => schema.access[placement.access] === true)
    .filter(placement => !placement.aspects?.length || placement.aspects.some(aspect => aspects.has(aspect)))
    .sort(byOrder)
  const slots = emptySlots()
  for (const placement of visible) {
    switch (placement.slot) {
      case 'panel': slots.panels.push(placement); break
      case 'column': slots.columns.push(placement); break
      case 'action': slots.actions.push(placement); break
      case 'editor':
        if (placement.type_ref && !(placement.type_ref in slots.editors)) slots.editors[placement.type_ref] = placement.tag
        break
      case 'link':
        if (placement.kind && (placement.target === 'picker' || placement.target === 'detail')) {
          const roles = slots.links[placement.kind] ??= {}
          roles[placement.target] ??= placement.tag
        }
        break
    }
  }
  return slots
}

export function slotTags(slots: Slots): string[] {
  return [...new Set([
    ...slots.panels.map(p => p.tag), ...slots.columns.map(p => p.tag), ...slots.actions.map(p => p.tag),
    ...Object.values(slots.editors),
    ...Object.values(slots.links).flatMap(link => [link.picker, link.detail]).filter((tag): tag is string => !!tag),
  ])]
}
