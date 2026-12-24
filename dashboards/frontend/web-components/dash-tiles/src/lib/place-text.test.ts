// SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
import { describe, expect, it } from 'vitest'
import { placeText, touches } from './place-text.ts'
import type { Line, Point } from './place-text.ts'

const size = { width: 60, height: 14 }
const area = { width: 280, height: 200 }
const inside = ({ left, middle }: { left: number, middle: number }) => left >= 0 && left + size.width <= area.width && middle - 7 >= 0 && middle + 7 <= area.height

const placed = (point: Point, lines: Line[]) => {
  const place = placeText(point, size, area, lines)
  if (!place)
    throw new Error('no free place')
  return place
}

describe('the place of a short text at a point', () => {
  it('stands above its point when nothing is there, and moves in from the edge of the plot', () => {
    expect(placeText({ x: 140, y: 100 }, size, area, [])).toEqual({ left: 110, middle: 85 })
    expect(placeText({ x: 278, y: 100 }, size, area, [])).toEqual({ left: 220, middle: 85 })
  })

  it('goes beside or below its point when a line runs above it', () => {
    const line: Line = [{ x: 0, y: 80 }, { x: 280, y: 80 }]
    const place = placed({ x: 278, y: 100 }, [line])
    expect(touches(place, size, line)).toBe(false)
    expect(Math.abs(place.middle - 100)).toBeLessThan(16)
    expect(inside(placed({ x: 278, y: 2 }, []))).toBe(true)
    expect(inside(placed({ x: 278, y: 199 }, []))).toBe(true)
  })

  it('never covers a line and never leaves the plot, at any place of the point', () => {
    let seed = 7
    const random = () => (seed = (seed * 16807) % 2147483647) / 2147483647
    let found = 0
    for (let run = 0; run < 500; run++) {
      const lines = [0, 1].map(() => Array.from({ length: 12 }, (_, i) => ({ x: (i + 0.5) * area.width / 12, y: 20 + random() * 60 + (run % 5) * 20 })))
      const point = { x: 11.5 * area.width / 12, y: random() * area.height }
      const place = placeText(point, size, area, lines)
      if (!place)
        continue
      found++
      expect(Math.abs(place.middle - point.y)).toBeLessThanOrEqual(26)
      expect(inside(place), `run ${run}`).toBe(true)
      expect(lines.some(line => touches(place, size, line)), `run ${run}`).toBe(false)
    }
    expect(found).toBeGreaterThan(400)
  })

  it('has no place when the lines fill the plot or the text is wider than it', () => {
    const zigzag: Line = Array.from({ length: 30 }, (_, i) => ({ x: i * 10, y: i % 2 ? 0 : 200 }))
    expect(placeText({ x: 290, y: 100 }, size, area, [zigzag])).toBeNull()
    expect(placeText({ x: 278, y: 100 }, size, area, [50, 72, 94, 116, 138, 160].map(y => [{ x: 0, y }, { x: 280, y }]))).toBeNull()
    expect(placeText({ x: 20, y: 20 }, size, { width: 40, height: 48 }, [])).toBeNull()
  })

  it('does not stop at the end of a line that breaks', () => {
    expect(touches({ left: 100, middle: 50 }, size, [{ x: 90, y: 50 }, null, { x: 170, y: 50 }])).toBe(false)
    expect(touches({ left: 100, middle: 50 }, size, [{ x: 90, y: 50 }, { x: 170, y: 50 }])).toBe(true)
  })
})
