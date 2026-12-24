// SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
import { describe, expect, it } from 'vitest'
import { plotScale } from './currency-axis.ts'
import { chartOpenLabel, placeOpenLabel, TEXT_HEIGHT } from './open-label.ts'
import type { OpenPlot } from './open-label.ts'
import { touches } from './place-text.ts'

const measure = (text: string) => text.length * 6
const slots = (count: number) => Array.from({ length: count }, (_, i) => (i + 0.5) / count)
const year = [210, 246, 282, 252, 288, 324, 294, 330, 366, 336, 372, null]
const plot = (values: OpenPlot['values'], open: number[], extra: Partial<OpenPlot> = {}): OpenPlot => ({
  index: 11, open, xs: slots(12), values, scale: { min: 0, max: 400 }, area: { width: 280, height: 200 }, ...extra,
})

describe('the text at an open point', () => {
  it('stands above the point, inside the plot', () => {
    const label = placeOpenLabel('Dec so far', plot([[...year.slice(0, 11), 96]], [0]), measure)
    expect(label).toMatchObject({ dataset: 0, value: 96, text: 'Dec so far' })
    expect(label!.point.y).toBeCloseTo(152)
    expect(label!.place.middle).toBeLessThan(label!.point.y)
    expect(label!.place.left + label!.width).toBeLessThanOrEqual(280)
  })

  it('leaves the line of the earlier period free', () => {
    const last = [190, 213, 236, 259, 222, 245, 268, 291, 254, 277, 300, 110]
    const label = placeOpenLabel('Dec so far', plot([[...year.slice(0, 11), 96], last], [0]), measure)!
    const line = last.map((value, i) => ({ x: (slots(12)[i] ?? 0) * 280, y: (400 - value) / 2 }))
    expect(touches(label.place, { width: label.width, height: TEXT_HEIGHT }, line)).toBe(false)
  })

  it('needs a known size of the plot', () => {
    expect(placeOpenLabel('Dec so far', plot([[1, 2]], [0], { index: 1, area: { width: 0, height: 0 } }), measure)).toBeNull()
  })

  it('travels to Chart.js as an axis at the value of the point', () => {
    const values = [[...year.slice(0, 11), 96]]
    const scale = plotScale(values, 200)
    expect(scale).toEqual({ min: 0, max: 400, step: 100 })
    const label = placeOpenLabel('Dec so far', plot(values, [0]), measure)
    const ticks = { font: {}, color: 'M' }
    const { scales } = chartOpenLabel({ scales: { x: { ticks }, y: { ticks } } }, label, scale, 280) as { scales: Record<string, any> }
    expect(scales.y).toMatchObject({ min: 0, max: 400, ticks: { stepSize: 100 } })
    expect(scales.open).toMatchObject({ axis: 'x', position: { y: 96 }, ticks: { align: 'end', color: 'M' } })
    expect(scales.open.labels.filter(Boolean)).toEqual(['Dec so far'])
    expect(scales.open.labels.indexOf('Dec so far')).toBe(200)
  })
})
