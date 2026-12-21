// SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
import { expect, it } from 'vitest'
import { boardWindow, columnStride, moveIntent, rowAt, rowLayout, rowWindow } from './window'

const uniform = (count: number, height: number, gap = 6) => rowLayout(Array.from({ length: count }, () => height), gap)

it('mounts the columns in view and keeps a pinned one at the end of a large board', () => {
  const columns = boardWindow(5200, 1750, 260, 20, 0)
  expect(columns).toContain(19)
  expect(columns).toContain(0)
  expect(columns.length).toBeLessThanOrEqual(8)
})

it('stacks cards of different heights with one gap between them', () => {
  const layout = rowLayout([62, 80, 62], 6)
  expect(layout.tops).toEqual([0, 68, 154])
  expect(layout.size).toBe(222)
  expect(rowLayout([], 6)).toEqual({ tops: [], heights: [], size: 0 })
})

it('mounts every card the viewport shows and one more on either side', () => {
  const layout = uniform(500, 62)
  for (const height of [400, 850, 1300, 2160]) {
    const rows = rowWindow(17_000, height, layout)
    const first = rows[0], last = rows.at(-1)!
    expect(layout.tops[first]).toBeLessThanOrEqual(17_000)
    expect(layout.tops[last] + 62).toBeGreaterThanOrEqual(17_000 + height)
    expect(rows.length).toBeLessThanOrEqual(Math.ceil(height / 68) + 3)
  }
  expect(rowWindow(0, 850, uniform(2, 62))).toEqual([0, 1])
  expect(rowWindow(0, 850, uniform(0, 62))).toEqual([])
})

it('mounts the cards in view when tall and short cards mix', () => {
  const layout = rowLayout(Array.from({ length: 100 }, (_, index) => index % 2 ? 80 : 62), 6)
  const offset = layout.tops[40] + 10
  expect(rowWindow(offset, 200, layout)).toEqual([39, 40, 41, 42, 43])
})

it('finds the place between two cards from the middle of each card', () => {
  const layout = rowLayout([62, 80, 62], 6)
  expect(rowAt(-20, layout)).toBe(0)
  expect(rowAt(30, layout)).toBe(0)
  expect(rowAt(32, layout)).toBe(1)
  expect(rowAt(107, layout)).toBe(1)
  expect(rowAt(109, layout)).toBe(2)
  expect(rowAt(5000, layout)).toBe(3)
})

it('preserves Work neighbor IDs when moving across a virtual window', () => {
  expect(moveIntent('a', 'todo', 'done', ['b', 'a', 'c', 'd'], 'c', 'after')).toEqual({
    item: 'a', source: 'todo', target: 'done', after: 'c', before: 'd',
  })
  expect(moveIntent('only', 'todo', 'todo', ['only'], 'only', 'before')).toBeUndefined()
})

it('fills the board with up to five columns and shows the edge of the next one when there are more', () => {
  const stride = (width: number, count: number) => columnStride(width, count, 12, 216, 40)
  expect(stride(1168, 5)).toBe(236)
  expect(stride(1168, 3)).toBeCloseTo((1168 + 12) / 3)
  const six = stride(1168, 6)
  expect(1168 - 5 * six).toBeCloseTo(40 - 12 + 0)
  const narrow = stride(700, 5)
  expect(narrow).toBeGreaterThanOrEqual(228)
  const shown = Math.floor((700 + 12) / narrow)
  expect(shown).toBeLessThan(5)
  expect(700 - shown * narrow).toBeGreaterThanOrEqual(28)
})
