// SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
/**
 * One colour for one name on a page. A name that comes from the data (a series value, a slice label) takes a palette slot,
 * and every chart on the page that shows the name draws it in that slot.
 *
 * Every name has one slot on the whole page, found once for the page in page order (see `assignSlots`). Only a page that
 * has more names than a name has room for repeats a slot, and then a chart gives a local slot to keep its own names apart.
 *
 * The rule is a pure function. The registry holds the charts of a page on the document, so that `dash-chart` and
 * `dash-echarts` (two bundles, two custom elements) work on the same map, also when each tile stands in a shadow root of its own.
 */

/** The number of palette slots of both chart engines. A page with more names wraps around. */
export const PALETTE_SLOTS = 8

/** A chart with fewer names than this keeps its own colours: one series gets the first slot. */
const LEAST_NAMES = 2

/**
 * The slot of each name in each chart. `charts` are the name lists in the order of the page; a list holds the names
 * of one chart in its own order. A chart with fewer than two names is left out: its map is empty and it takes no part.
 *
 * First every name of the page gets one slot. The names are taken in page order, chart by chart. A name takes the lowest
 * slot that no neighbour uses. Its neighbours are the names that share a chart with it, in any chart of the page, and
 * that have a slot already. The first chart of a page therefore takes the slots 0, 1, 2 and so on in its own order. With at
 * most `size` names on the page, a name always finds a free slot: every name has one slot, and no chart has a slot twice.
 *
 * Only when all slots are used by neighbours does a name repeat a slot (the one that its charts use least). Then a chart
 * with at most `size` names gives a local slot to the later one of two names that look the same, the lowest slot that no name
 * of the chart uses. The local slot belongs to this chart only. A chart with more names than slots wraps as it is.
 */
export function assignSlots(charts: ReadonlyArray<readonly string[]>, size = PALETTE_SLOTS): Array<Map<string, number>> {
  const taking = charts.map(names => (names.length < LEAST_NAMES ? [] : [...new Set(names)]))
  const chartsOf = new Map<string, number[]>()
  taking.forEach((names, chart) => names.forEach(name => chartsOf.set(name, [...(chartsOf.get(name) ?? []), chart])))
  // How many names of each chart have each slot. A name takes the slot that is least used in the chart where it is used most,
  // so a later chart never changes the slots of the first one.
  const used = taking.map(() => Array.from({ length: size }, () => 0))
  const page = new Map<string, number>()
  for (const [name, around] of chartsOf) {
    const neighbours = (slot: number) => Math.max(...around.map(chart => used[chart]?.[slot] ?? 0))
    let best = 0
    for (let slot = 1; slot < size; slot++) {
      if (neighbours(slot) < neighbours(best))
        best = slot
    }
    page.set(name, best)
    around.forEach((chart) => {
      const slots = used[chart] as number[]
      slots[best] = (slots[best] ?? 0) + 1
    })
  }
  return taking.map((names) => {
    const slots = new Map<string, number>()
    for (const name of names)
      slots.set(name, page.get(name) as number)
    if (names.length <= size) {
      const seen = new Set<number>()
      const taken = new Set(slots.values())
      for (const name of names) {
        let slot = slots.get(name) as number
        if (seen.has(slot)) {
          slot = Array.from({ length: size }, (_, i) => i).find(i => !taken.has(i)) as number
          slots.set(name, slot)
          taken.add(slot)
        }
        seen.add(slot)
      }
    }
    return slots
  })
}

/** The elements from the outermost shadow host down to `element`, the path through the shadow roots. */
function hostPath(element: Element): Element[] {
  const path: Element[] = []
  let node: Element | null = element
  while (node) {
    path.unshift(node)
    const root: Node = node.getRootNode()
    node = 'host' in root ? (root as ShadowRoot).host : null
  }
  return path
}

/** Order of two elements in the document, also when they stand in different shadow roots. Negative: `a` comes first. */
export function pageOrder(a: Element, b: Element): number {
  const first = hostPath(a)
  const second = hostPath(b)
  for (let i = 0; i < Math.min(first.length, second.length); i++) {
    const left = first[i] as Element
    const right = second[i] as Element
    if (left !== right)
      return left.compareDocumentPosition(right) & 4 /* FOLLOWING */ ? -1 : 1
  }
  return first.length - second.length
}

interface Member {
  element: () => Element | null
  names: readonly string[]
  slots: Map<string, number>
  /** Did the chart take part in the last settling? */
  joined: boolean
  notify: () => void
}

interface Registry {
  members: Set<Member>
  settling: boolean
}

const KEY = Symbol.for('kickside.dashboards.name-colors')

function registryOf(): Registry {
  const holder = globalThis.document as unknown as Record<symbol, Registry | undefined>
  const registry = holder[KEY] ?? { members: new Set<Member>(), settling: false }
  holder[KEY] = registry
  return registry
}

const same = (a: ReadonlyMap<string, number>, b: ReadonlyMap<string, number>) => a.size === b.size && [...a].every(([name, slot]) => b.get(name) === slot)
const sameNames = (a: readonly string[], b: readonly string[]) => a.length === b.length && a.every((name, i) => name === b[i])
const connected = (member: Member) => member.element()?.isConnected === true

/**
 * Work out the slots of every chart on the page and tell the charts whose slots changed. A chart that is not in the page
 * takes no part. A notice can ask for a new round: the loop runs until nothing changes.
 */
function settle(registry: Registry) {
  if (registry.settling)
    return
  registry.settling = true
  try {
    for (let round = 0; round < 8; round++) {
      const live = [...registry.members].filter(member => member.names.length >= LEAST_NAMES && connected(member))
      live.sort((a, b) => pageOrder(a.element() as Element, b.element() as Element))
      const slots = assignSlots(live.map(member => member.names))
      const changed: Member[] = []
      for (const member of registry.members) {
        const index = live.indexOf(member)
        const next = index < 0 ? new Map<string, number>() : slots[index] as Map<string, number>
        member.joined = connected(member)
        if (!same(member.slots, next)) {
          member.slots = next
          changed.push(member)
        }
      }
      changed.forEach(member => member.notify())
      if (changed.length === 0)
        return
    }
  }
  finally {
    registry.settling = false
  }
}

export interface PageNames {
  /** The names that this chart draws, in its own order, hidden ones included. Call it again when the list or the element changes. */
  names: (names: readonly string[]) => void
  /** The slot of a name on this chart, or undefined when the chart keeps its own colours. */
  slot: (name: string) => number | undefined
  /** The chart leaves the page and gives up its names. */
  leave: () => void
}

/**
 * Put a chart on the page. `element` gives a node of the chart, so that the page can order the charts; until it is in the
 * document the chart takes no part. `notify` runs when the slots of this chart change, and only then.
 */
export function joinPage(element: () => Element | null, notify: () => void): PageNames {
  const registry = registryOf()
  const member: Member = { element, names: [], slots: new Map(), joined: false, notify }
  registry.members.add(member)
  return {
    names(names) {
      if (sameNames(member.names, names) && member.joined === connected(member))
        return
      member.names = [...names]
      settle(registry)
    },
    slot: name => member.slots.get(name),
    leave() {
      registry.members.delete(member)
      settle(registry)
    },
  }
}
