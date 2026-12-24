// SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
// @vitest-environment happy-dom
import { afterEach, describe, expect, it, vi } from 'vitest'
import type * as PageColors from './page-colors.ts'
import { PALETTE_SLOTS, assignSlots, joinPage, pageOrder } from './page-colors.ts'

const object = (map: Map<string, number>) => Object.fromEntries(map)

describe('the slot of a name on a page', () => {
  it('gives a single chart the slots of the order of its names', () => {
    expect(assignSlots([['a', 'b', 'c']]).map(object)).toEqual([{ a: 0, b: 1, c: 2 }])
  })

  it('stays fast with thousands of names', () => {
    const names = Array.from({ length: 20_000 }, (_, i) => `name ${i}`)
    const started = performance.now()
    const [first, second] = assignSlots([names, [...names].reverse()])
    expect(performance.now() - started).toBeLessThan(1000)
    expect(object(first as Map<string, number>)).toEqual(object(second as Map<string, number>))
  })

  it('leaves a chart with one name alone', () => {
    // The chart takes no part: the next chart is the first one that counts.
    expect(assignSlots([['solo'], ['x', 'y']]).map(object)).toEqual([{}, { x: 0, y: 1 }])
  })

  it('gives the three rows of a page one colour to each name', () => {
    const bars = ['Flight', 'Food', 'Hotel', 'Taxi']
    const swapped = ['Flight', 'Hotel', 'Food', 'Taxi']
    const [first, ring, second] = assignSlots([bars, bars, swapped]).map(object)
    expect(first).toEqual({ Flight: 0, Food: 1, Hotel: 2, Taxi: 3 })
    expect(ring).toEqual(first)
    expect(second).toEqual(first)
  })

  it('takes the slot of a name from the earlier chart, and gives a new name the lowest free slot of its chart', () => {
    const [, second] = assignSlots([['a', 'b'], ['c', 'b', 'd']]).map(object)
    // b stays at 1. The new names take 0 and 2, the lowest slots that b does not use, in the order of the chart.
    expect(second).toEqual({ c: 0, b: 1, d: 2 })
  })

  it('keeps the slot of a new name for the later charts, and gives it a slot that its neighbours do not use', () => {
    const [, second, third] = assignSlots([['a', 'b'], ['c', 'b'], ['c', 'a']]).map(object)
    // c stands with b (slot 1) and with a (slot 0), so it takes slot 2 for all its charts.
    expect(second).toEqual({ c: 2, b: 1 })
    expect(third).toEqual({ c: 2, a: 0 })
  })

  it('gives a name one slot on every chart, also when a later chart joins old names', () => {
    // Tea has the same slot on the second and the third chart.
    const [first, second, third] = assignSlots([['Gym', 'Fuel'], ['Tea', 'Gas'], ['Gym', 'Tea', 'Gas']]).map(object)
    expect(first).toEqual({ Gym: 0, Fuel: 1 })
    expect(second).toEqual({ Tea: 1, Gas: 2 })
    expect(third).toEqual({ Gym: 0, Tea: 1, Gas: 2 })
  })

  it('repeats a slot only when all slots belong to neighbours, and then a chart keeps its own names apart', () => {
    // Two slots. a and b are on the first chart, b and c on the second, c and a on the third.
    const result = assignSlots([['a', 'b'], ['b', 'c'], ['c', 'a'], ['c', 'x']], 2).map(object)
    expect(result[0]).toEqual({ a: 0, b: 1 })
    // c has both slots among its neighbours and takes slot 0, as a does.
    expect(result[1]).toEqual({ b: 1, c: 0 })
    // The third chart holds a and c with the same page slot: the later one takes the other slot, here only.
    expect(result[2]).toEqual({ c: 0, a: 1 })
    // c keeps its page slot elsewhere.
    expect(result[3]).toEqual({ c: 0, x: 1 })
  })

  it('does not repeat a slot inside a chart of at most eight names, however many names the page has', () => {
    const charts = [['a', 'b', 'c', 'd', 'e'], ['e', 'f', 'g', 'h', 'i'], ['i', 'a', 'j', 'k', 'l'], ['l', 'b', 'f', 'm', 'n', 'o', 'p', 'q']]
    for (const result of assignSlots(charts)) {
      const slots = [...result.values()]
      expect(new Set(slots).size).toBe(slots.length)
    }
  })

  it('wraps after the last slot, as a chart on its own always did', () => {
    const names = Array.from({ length: PALETTE_SLOTS + 3 }, (_, i) => `n${i}`)
    const [result] = assignSlots([names]).map(object)
    expect(Object.values(result ?? {})).toEqual([...Array.from({ length: PALETTE_SLOTS }, (_, i) => i), 0, 1, 2])
  })

  it('never lets a later chart change the slots of the first one, also when the first one wraps', () => {
    const names = ['A', 'B', 'C', 'D', 'E', 'F', 'G', 'H', 'I']
    const [alone] = assignSlots([names]).map(object)
    const [first, second] = assignSlots([names, ['A', 'I'], ['I', 'A', 'B']]).map(object)
    expect(first).toEqual(alone)
    expect(second?.A).not.toBe(second?.I)
  })

  it('wraps in order when a chart has more names than slots and knows some of them', () => {
    const names = Array.from({ length: 10 }, (_, i) => `n${i}`)
    const result = assignSlots([['n3', 'n4'], names], 4).map(object)
    expect(result[1]).toMatchObject({ n3: 0, n4: 1 })
    // Every slot is used before one repeats.
    const counts = [0, 1, 2, 3].map(slot => Object.values(result[1] ?? {}).filter(value => value === slot).length)
    expect(Math.max(...counts) - Math.min(...counts)).toBeLessThanOrEqual(1)
  })

  it('gives the same slots for the same page, however often it runs', () => {
    const page = [['a', 'b'], ['b', 'c'], ['c', 'a', 'd']]
    expect(assignSlots(page).map(object)).toEqual(assignSlots(page).map(object))
  })
})

describe('the slots of random pages', () => {
  // A small generator with a seed, so that a failure repeats.
  const generator = (seed: number) => () => {
    seed = (seed * 1664525 + 1013904223) % 4294967296
    return seed / 4294967296
  }

  it('gives every name one slot and no chart a slot twice, with at most eight names on the page', () => {
    for (let seed = 1; seed <= 400; seed++) {
      const next = generator(seed)
      const total = 2 + seed % 7
      const names = Array.from({ length: total }, (_, i) => `n${i}`)
      const charts = Array.from({ length: 1 + Math.floor(next() * 6) }, () => {
        const pool = [...names].sort(() => next() - 0.5)
        return pool.slice(0, Math.floor(next() * (total + 1)))
      })
      const result = assignSlots(charts)
      const page = new Map<string, number>()
      result.forEach((slots, i) => {
        const used = [...slots.values()]
        expect(new Set(used).size, `seed ${seed}, chart ${i}`).toBe(used.length)
        for (const [name, slot] of slots) {
          expect(slot, `seed ${seed} ${name}`).toBeLessThan(PALETTE_SLOTS)
          expect(page.get(name) ?? slot, `seed ${seed} ${name} has two slots`).toBe(slot)
          page.set(name, slot)
        }
      })
      // The first chart that takes part has the slots 0, 1, 2 in its own order.
      const first = result.findIndex(slots => slots.size > 0)
      if (first >= 0)
        expect([...(result[first] as Map<string, number>).values()]).toEqual(Array.from({ length: result[first]?.size ?? 0 }, (_, i) => i))
    }
  })

  it('keeps the names of a chart of at most eight names apart, with more names on the page', () => {
    for (let seed = 1; seed <= 300; seed++) {
      const next = generator(seed)
      const names = Array.from({ length: 12 }, (_, i) => `n${i}`)
      const charts = Array.from({ length: 2 + Math.floor(next() * 5) }, () => [...names].sort(() => next() - 0.5).slice(0, 2 + Math.floor(next() * 7)))
      for (const [i, slots] of assignSlots(charts).entries()) {
        const used = [...slots.values()]
        expect(new Set(used).size, `seed ${seed}, chart ${i}`).toBe(used.length)
      }
    }
  })
})

afterEach(() => {
  document.body.replaceChildren()
})

/** A node in a shadow root of its own, as a tile is. */
function tileIn(parent: Node): HTMLElement {
  const host = document.createElement('div')
  parent.appendChild(host)
  const node = document.createElement('figure')
  host.attachShadow({ mode: 'open' }).append(node)
  return node
}

describe('the order of tiles on a page', () => {
  it('follows the document in the light tree', () => {
    const a = document.createElement('p')
    const b = document.createElement('p')
    document.body.append(a, b)
    expect(pageOrder(a, b)).toBeLessThan(0)
    expect(pageOrder(b, a)).toBeGreaterThan(0)
  })

  it('follows the hosts when tiles stand in shadow roots', () => {
    const first = document.createElement('section').attachShadow({ mode: 'open' })
    const second = document.createElement('section').attachShadow({ mode: 'open' })
    // The second board stands before the first one in the document.
    document.body.append(second.host, first.host)
    const inFirst = [tileIn(first), tileIn(first)]
    const inSecond = [tileIn(second), tileIn(second)]
    expect(pageOrder(inSecond[1] as Element, inFirst[0] as Element)).toBeLessThan(0)
    expect(pageOrder(inFirst[0] as Element, inFirst[1] as Element)).toBeLessThan(0)
    expect(pageOrder(inSecond[0] as Element, inSecond[1] as Element)).toBeLessThan(0)
    expect(pageOrder(inFirst[0] as Element, inSecond[0] as Element)).toBeGreaterThan(0)
  })

  it('puts a tile in the light tree among the hosts', () => {
    const board = document.createElement('section').attachShadow({ mode: 'open' })
    const light = document.createElement('figure')
    document.body.append(light, board.host)
    expect(pageOrder(light, tileIn(board))).toBeLessThan(0)
  })
})

describe('the registry of a page', () => {
  const join = (node: Element | null, notice = vi.fn()) => ({ notice, page: joinPage(() => node, notice) })

  it('tells only the charts whose slots change', () => {
    const [x, y, z] = [tileIn(document.body), tileIn(document.body), tileIn(document.body)]
    const one = join(y)
    const two = join(z)
    one.page.names(['b', 'a'])
    two.page.names(['c', 'd'])
    expect(one.notice).toHaveBeenCalledTimes(1)
    expect(two.notice).toHaveBeenCalledTimes(1)
    // A chart in front of both has names of its own: neither one changes.
    const front = join(x)
    front.page.names(['p', 'q'])
    expect(front.notice).toHaveBeenCalledTimes(1)
    expect(one.notice).toHaveBeenCalledTimes(1)
    expect(two.notice).toHaveBeenCalledTimes(1)
    // The front chart takes b and a for itself. The first chart follows it, and the last chart keeps its slots.
    front.page.names(['b', 'q', 'a'])
    expect([front.page.slot('b'), front.page.slot('q'), front.page.slot('a')]).toEqual([0, 1, 2])
    expect([one.page.slot('b'), one.page.slot('a')]).toEqual([0, 2])
    expect(one.notice).toHaveBeenCalledTimes(2)
    expect(two.notice).toHaveBeenCalledTimes(1)
    // The same names again: nobody is told.
    front.page.names(['b', 'q', 'a'])
    expect([front.notice, one.notice, two.notice].map(notice => notice.mock.calls.length)).toEqual([2, 2, 1])
  })

  it('does not count a chart that is not in the document, and counts it once it is', () => {
    const lone = document.createElement('figure')
    const member = join(lone)
    member.page.names(['a', 'b'])
    expect(member.page.slot('a')).toBeUndefined()
    document.body.append(lone)
    member.page.names(['a', 'b'])
    expect(member.page.slot('a')).toBe(0)
    expect(member.page.slot('b')).toBe(1)
  })

  it('gives up the names of a chart that leaves', () => {
    const first = join(tileIn(document.body))
    const second = join(tileIn(document.body))
    first.page.names(['a', 'b'])
    second.page.names(['b', 'c'])
    expect(second.page.slot('b')).toBe(1)
    first.page.leave()
    expect(second.page.slot('b')).toBe(0)
    expect(second.page.slot('c')).toBe(1)
  })

  it('shares the registry through the document, also between two copies of the module', async () => {
    const copy = await vi.importActual<typeof PageColors>('./page-colors.ts?copy')
    expect(copy.joinPage).not.toBe(joinPage)
    const first = join(tileIn(document.body))
    const node = tileIn(document.body)
    const second = { page: copy.joinPage(() => node, () => {}) }
    first.page.names(['a', 'b'])
    second.page.names(['b', 'a'])
    expect(second.page.slot('a')).toBe(0)
    expect(second.page.slot('b')).toBe(1)
  })
})
