// SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
import { describe, expect, it } from 'vitest'
import type { PanelSlotProp, PanelTreeProp } from '../types'
import { CHART_MAX, CHART_MIN, HIDDEN_ROW_PX, contentLayout, contentTree, growthAbove, holdHeight, isContentMode, newHold, storedHeights } from './rows'
import type { TileNeed } from './rows'

const content = (height: number | null, fallback = 200): TileNeed => ({ height, fallback })
const chart = (height: number | null = null, fallback = 388): TileNeed => ({ chart: true, height, fallback })
const row = (size: string | undefined, ...children: Array<PanelSlotProp | PanelTreeProp>): PanelTreeProp => ({ direction: 'horizontal', ...(size ? { size } : {}), children })
const stack = (size: string | undefined, ...children: Array<PanelSlotProp | PanelTreeProp>): PanelTreeProp => ({ direction: 'vertical', ...(size ? { size } : {}), children })
const slot = (panel: string, size?: string, minSize?: string): PanelSlotProp => ({ panel, ...(size ? { size } : {}), ...(minSize ? { minSize } : {}) }) as PanelSlotProp

/** The height of each panel in a derived tree, where every vertical size is in px. */
function heights(tree: PanelTreeProp): Record<string, number> {
  const found: Record<string, number> = {}
  const walk = (node: PanelSlotProp | PanelTreeProp, height: number) => {
    if ('panel' in node) {
      found[node.panel] = height
      return
    }
    for (const child of node.children)
      walk(child, node.direction === 'vertical' ? Number.parseFloat(child.size ?? 'NaN') : height)
  }
  walk(tree, Number.NaN)
  return found
}

describe('the row height mode', () => {
  it('is content when the layout does not name a mode, and fixed only on request', () => {
    expect(isContentMode({ layouts: {} })).toBe(true)
    expect(isContentMode({ layouts: {}, row_height: 'content' })).toBe(true)
    expect(isContentMode({ layouts: {}, row_height: 'fixed' })).toBe(false)
  })
})

describe('storedHeights', () => {
  it('reads the px size of the row of each tile, also the rest of a stack', () => {
    const tree = stack(undefined,
      stack('644px', slot('revenue', '256px'), slot('annual', '1fr', '388px')),
      row('417px', slot('categories', '1fr', '284px'), slot('support', '284px')),
      slot('notes', '579px'))
    expect(storedHeights(tree)).toEqual({ revenue: 256, annual: 388, categories: 417, support: 417, notes: 579 })
  })

  it('has no height for a size that is not px, and takes the px minimum of a flexible track', () => {
    expect(storedHeights(stack(undefined, slot('a', '1fr'), slot('b', '50%'), slot('c'), slot('d', '1fr', '300px'), row(undefined, slot('e', '1fr')))))
      .toEqual({ a: null, b: null, c: null, d: 300, e: null })
  })
})

describe('contentTree', () => {
  it('gives each row the largest need of its columns and keeps the widths', () => {
    const tree = stack(undefined, row('308px', slot('ten', '1fr', '524px'), slot('four', '2fr')), slot('note', '579px'))
    const derived = contentTree(tree, { ten: content(522.4), four: content(294), note: content(120) }, 1160)
    expect(derived).toEqual(stack(undefined, row('523px', slot('ten', '1fr', '524px'), slot('four', '2fr')), slot('note', '120px')))
  })

  it('does not change the tree that it gets', () => {
    const tree = stack(undefined, slot('note', '579px', '400px'))
    const before = JSON.stringify(tree)
    contentTree(tree, { note: content(120) }, 1160)
    expect(JSON.stringify(tree)).toBe(before)
  })

  it('drops the px minimum and maximum of a height, which would win over the content', () => {
    const tree = stack(undefined, { panel: 'a', size: '1fr', minSize: '388px', maxSize: '400px' })
    expect(contentTree(tree, { a: content(120) }, 1160).children[0]).toEqual({ panel: 'a', size: '120px' })
  })

  it('uses the stored size before the first measurement, and the default when there is none', () => {
    const tree = stack(undefined, slot('a', '300px'), slot('b'), slot('c', '1fr'))
    expect(heights(contentTree(tree, { a: content(null), b: content(null, 210), c: content(null, 220) }, 1160))).toEqual({ a: 300, b: 210, c: 220 })
  })

  it('takes the px size of its row as the preferred height of a chart, between the limits', () => {
    const tree = stack(undefined, slot('low', '100px'), slot('good', '380px'), slot('high', '900px'), slot('none'), slot('legend', '300px'))
    expect(heights(contentTree(tree, { low: chart(), good: chart(), high: chart(), none: chart(null, 388), legend: chart(460) }, 1160)))
      .toEqual({ low: CHART_MIN, good: 380, high: CHART_MAX, none: 388, legend: 460 })
  })

  it('gives a chart without a preferred height less room on a phone', () => {
    const tree = stack(undefined, slot('a'))
    expect(heights(contentTree(tree, { a: chart(null, 388) }, 390)).a).toBeLessThan(388)
  })

  it('fills a short stack beside a tall tile: the chart of the stack takes the rest', () => {
    const tree = row(undefined, stack('1fr', slot('kpi'), slot('trend', '300px')), slot('table', '2fr'))
    const derived = contentTree(tree, { kpi: content(160), trend: chart(), table: content(560) }, 1160)
    expect(heights(derived)).toEqual({ kpi: 160, trend: 400, table: 560 })
    expect(derived.direction).toBe('vertical')
  })

  it('shares the rest of a stack without a chart, so that no tile is cut', () => {
    const tree = stack(undefined, row(undefined, stack('1fr', slot('a'), slot('b')), slot('chart', '2fr')))
    expect(heights(contentTree(tree, { a: content(100), b: content(151), chart: chart(null, 388) }, 1160))).toEqual({ a: 169, b: 219, chart: 388 })
  })

  it('makes a row as tall as the stack in it, and the chart beside the stack fills the row', () => {
    const tree = stack(undefined, row('400px', stack('1fr', slot('a', '200px'), slot('b', '200px'), slot('c', '200px')), slot('chart', '2fr')))
    expect(heights(contentTree(tree, { a: content(180), b: content(180), c: content(180), chart: chart() }, 1160))).toEqual({ a: 180, b: 180, c: 180, chart: 540 })
  })

  it('keeps equal tracks in stacks that stand side by side', () => {
    const tree = stack(undefined, row(undefined, stack('1fr', slot('k1'), slot('c1')), stack('1fr', slot('k2'), slot('c2'))))
    expect(heights(contentTree(tree, { k1: content(150), k2: content(190), c1: chart(null, 300), c2: chart(null, 340) }, 1160)))
      .toEqual({ k1: 190, k2: 190, c1: 340, c2: 340 })
  })

  it('gives a chart the height of the shorter tiles beside it, so that no card stays half empty', () => {
    const beside = (size: string | undefined, other: TileNeed, own = chart()) => {
      const found = heights(contentTree(stack(undefined, row(size, slot('chart', '2fr'), slot('table', '1fr'))), { chart: own, table: other }, 1160))
      expect(found.chart).toBe(found.table)
      return found.chart
    }
    // No height, or the one that the engine writes: the claim of the tallest tile with its frame.
    expect(beside(undefined, content(310))).toBe(310)
    expect(beside('388px', content(310))).toBe(310)
    expect(beside('428px', content(310, 428))).toBe(310)
    // Never lower than the chart can be drawn, and the preferred height stays the most that the chart asks for.
    expect(beside('388px', content(150))).toBe(CHART_MIN)
    expect(beside('388px', content(310), chart(345))).toBe(345)
    expect(beside('388px', content(560))).toBe(560)
    // The height that the page sets stays, and so does the estimate until the table has data.
    expect(beside('380px', content(310))).toBe(380)
    expect(beside('388px', content(null, 308))).toBe(388)
    // A hidden tile says nothing.
    expect(beside('388px', content(0))).toBe(388)
  })

  it('keeps the height of charts that stand side by side, and fits both to a table in their row', () => {
    const tree = (...names: string[]) => stack(undefined, row('388px', ...names.map(name => slot(name, '1fr'))))
    expect(heights(contentTree(tree('a', 'b'), { a: chart(), b: chart(300) }, 1160))).toEqual({ a: 388, b: 388 })
    expect(heights(contentTree(tree('a', 'b', 'c'), { a: chart(), b: chart(), c: content(310) }, 1160))).toEqual({ a: 310, b: 310, c: 310 })
  })

  it('leaves one pixel for a hidden tile, so that the engine keeps its place', () => {
    expect(heights(contentTree(stack(undefined, slot('a', '300px')), { a: content(0) }, 1160)).a).toBe(HIDDEN_ROW_PX)
  })

  it('gives a width to a column without a size', () => {
    const derived = contentTree(stack(undefined, row(undefined, slot('a'), slot('b', '2fr'))), { a: content(100), b: content(100) }, 1160)
    expect((derived.children[0] as PanelTreeProp).children).toEqual([{ panel: 'a', size: '1fr' }, { panel: 'b', size: '2fr' }])
  })

  it('derives every layout of the page', () => {
    const layout = { breakpoints: { md: 640 }, layouts: { default: stack(undefined, slot('a')), md: stack(undefined, row(undefined, slot('a'))) } }
    const derived = contentLayout(layout, { a: content(140) }, 1160)
    expect(derived.breakpoints).toEqual({ md: 640 })
    expect(heights(derived.layouts.default).a).toBe(140)
    expect(heights(derived.layouts.md).a).toBe(140)
  })
})

describe('holdHeight', () => {
  it('takes the first measurement, grows at once and shrinks only for more than 24 px', () => {
    const first = holdHeight(newHold(), 300, { now: 0 })
    expect(first.height).toBe(300)
    expect(holdHeight(first, 301, { now: 10 }).height).toBe(301)
    expect(holdHeight(first, 276, { now: 10 }).height).toBe(300)
    expect(holdHeight(first, 275, { now: 10 }).height).toBe(275)
  })

  it('keeps the height of a number tile while its number changes, and fits it again at another width', () => {
    const first = holdHeight(newHold(), 208, { now: 0, steady: true })
    expect(holdHeight(first, 178, { now: 10, steady: true }).height).toBe(208)
    expect(holdHeight(first, 178, { now: 10, steady: true, resized: true }).height).toBe(178)
    expect(holdHeight(first, 120, { now: 10, steady: true }).height).toBe(120)
  })

  it('stops to shrink a tile that changes back and forth, until its width changes', () => {
    let hold = holdHeight(newHold(), 300, { now: 0 })
    const seen: Array<number | null> = []
    for (let n = 1; n <= 10; n++) {
      hold = holdHeight(hold, n % 2 ? 200 : 300, { now: n * 100 })
      seen.push(hold.height)
    }
    expect(seen.slice(-6)).toEqual([300, 300, 300, 300, 300, 300])
    expect(holdHeight(hold, 200, { now: 2000, resized: true }).height).toBe(200)
  })

  it('returns the same object when nothing changes', () => {
    const first = holdHeight(newHold(), 300, { now: 0 })
    expect(holdHeight(first, 290, { now: 10 })).toBe(first)
  })
})

describe('growthAbove', () => {
  const tree = (...sizes: number[]) => stack(undefined, ...sizes.map((size, n) => slot(`t${n}`, `${size}px`)))

  it('counts only the rows that ended above the line', () => {
    expect(growthAbove(tree(100, 200, 300), tree(150, 260, 400), 300)).toBe(110)
    expect(growthAbove(tree(100, 200, 300), tree(150, 260, 400), 200)).toBe(50)
    expect(growthAbove(tree(100, 200, 300), tree(150, 260, 400), 0)).toBe(0)
  })

  it('counts a row of which the viewer sees only the last pixels', () => {
    expect(growthAbove(tree(100, 200), tree(100, 260), 280)).toBe(60)
  })

  it('counts nothing when the rows are not the same', () => {
    expect(growthAbove(tree(100, 200), tree(150), 300)).toBe(0)
  })
})
