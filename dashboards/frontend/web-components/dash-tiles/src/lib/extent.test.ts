// SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
import { describe, expect, it } from 'vitest'
import { planCategoryAxis } from './category-axis'
import { chartTotal, readChartFields } from './chart'
import { plotScale } from './currency-axis'
import { buildEChartsData, buildEChartsOptions, labelOpenPeriod } from './echarts'
import { buildTable, columnRoom } from './table'
import { chartPlotArea } from './open-label'
import { trendShape } from './trend'

const MANY = 130_000
const numbers = Array.from({ length: MANY }, (_, i) => i % 1000)

describe('data of any size', () => {
  it('a table with much text gets its column widths', () => {
    const text = Array.from({ length: 140 }, (_, i) => `word${i}`).join(' ')
    const { table } = buildTable({ fields: [{ name: 'note', type: 'string' }], rows: Array.from({ length: 1000 }, () => [text]) }, undefined, 'en-US', undefined, 900)
    expect(columnRoom(table!, 0)).toEqual({ least: 14 })
  })

  it('a chart, a total and a trend with many points', () => {
    expect(plotScale([numbers], 160)).toEqual({ min: 0, max: 1000, step: 250 })
    expect(chartTotal(numbers)).toBe('64935000')
    expect(trendShape(numbers.map((value, i) => ({ name: String(i), value, exact: value })))).not.toBeNull()
    const texts = numbers.map(String)
    expect(chartPlotArea({ width: 600, height: 200 }, { plan: { mode: 'wrap', lines: numbers.map(() => ['a']), extent: 0 } as never, labels: texts, texts, measure: text => text.length }).width).toBe(591)
    expect(planCategoryAxis(numbers.map((value, i) => `n${i}-${value}`), { width: 600, height: 200, bars: false, measure: text => text.length })?.mode).toBe('turn')
  })

  it('a line with many points and an open period', () => {
    const rows = numbers.map((value, i) => [new Date(Date.UTC(2020, 0, 1) + i * 60_000).toISOString(), value])
    const data = buildEChartsData({ fields: [{ name: 'x', type: 'time' }, { name: 'y', type: 'number' }], rows }, readChartFields({ x: 'x', y: ['y'] })).data!
    const open = { index: MANY - 1, keys: new Set([data.chart.datasets[0]!.key]), text: 'so far' }
    expect(() => labelOpenPeriod(buildEChartsOptions(data, 'line'), data, 'line', open as never, { width: 600, height: 300 }, 'M', text => text.length)).not.toThrow()
  })
})
