// SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
import { describe, expect, it } from 'vitest'
import { chartPairChanges, echartsPairChanges, pairChange, pairChanges } from './pair-change.ts'
import { buildChartData, readChartFields } from './chart.ts'
import { createEarlierSeries } from './compare.ts'
import type { OpenPeriod } from './open-period.ts'

const measure = (text: string) => text.length * 6
const data = {
  fields: [{ name: 'region', type: 'string' }, { name: 'this_month', type: 'number' }, { name: 'last_month', type: 'number' }],
  rows: [['West', 618, 552], ['East', 300, 320], ['North', 120, 0], ['South', null, 90]],
}
const chart = buildChartData(data, readChartFields({ x: 'region', y: ['this_month', 'last_month'] })).chart!
const earlier = createEarlierSeries()(chart.datasets, undefined)
const read = (options: Record<string, unknown> = {}, open: OpenPeriod | null = null) => pairChanges(chart, earlier, options, open)
const colors = { quiet: 'Q', bad: 'B', surface: 'S' }

describe('the change of a pair of bars', () => {
  it('has the number of the chips: one decimal below 100 percent, and none from there on', () => {
    expect(pairChange(618, 552)).toEqual({ text: '↑ 12.0%', bad: false })
    expect(pairChange(300, 100)?.text).toBe('↑ 200%')
    expect(pairChange(300, 320)).toEqual({ text: '↓ 6.3%', bad: true })
    expect(pairChange(1099, 1000)?.text).toBe('↑ 9.9%')
    expect(pairChange(10999, 10000)?.text).toBe('↑ 10.0%')
    expect(pairChange(100, 100)).toEqual({ text: '→ 0.0%', bad: false })
  })

  it('is bad against the good direction, and in points for a percentage', () => {
    expect(pairChange(618, 552, 'down')).toMatchObject({ bad: true })
    expect(pairChange(300, 320, 'down')).toMatchObject({ bad: false })
    expect(pairChange(0.458, 0.453, 'up', { format: 'percent' })).toEqual({ text: '↑ 0.5 pts', bad: false })
  })

  it('says new without an earlier value, and nothing without a present one', () => {
    expect(pairChange(120, 0)).toEqual({ text: 'new', bad: false })
    expect(pairChange(120, null)).toEqual({ text: 'new', bad: false })
    expect(pairChange(0, null)).toBeNull()
    expect(pairChange(null, 90)).toBeNull()
  })
})

describe('the changes of a chart', () => {
  it('has one for each name, at the end of the longer bar', () => {
    expect(read()?.map(change => change && [change.text, change.value])).toEqual([['↑ 12.0%', 618], ['↓ 6.3%', 320], ['new', 120], null])
  })

  it('leaves out the group without a name, because its change draws the eye to a gap in the data', () => {
    const gap = buildChartData({ ...data, rows: [...data.rows, [null, 94, 9]] }, readChartFields({ x: 'region', y: ['this_month', 'last_month'] })).chart!
    expect(gap.labels[4]).toBe('No region')
    expect(pairChanges(gap, earlier, {}, null)?.map(change => change?.text ?? null)).toEqual(['↑ 12.0%', '↓ 6.3%', 'new', null, null])
  })

  it('leaves out a period that is not over', () => {
    expect(read({}, { index: 1, text: 'East so far', keys: new Set() })?.[1]).toBeNull()
  })

  it('needs one pair, at most 12 names or the option, and can be turned off', () => {
    expect(read({ show_change: false })).toBeNull()
    expect(pairChanges(chart, new Map(), {}, null)).toBeNull()
    const long = buildChartData({ ...data, rows: Array.from({ length: 13 }, (_, i) => [`R${i}`, i + 2, i + 1]) }, readChartFields({ x: 'region', y: ['this_month', 'last_month'] })).chart!
    expect(pairChanges(long, earlier, {}, null)).toBeNull()
    expect(pairChanges(long, earlier, { show_change: true }, null)).toHaveLength(13)
  })
})

describe('the room of the changes', () => {
  const x = { ticks: { color: 'M', font: {} } }

  it('gives Chart.js one axis for each name, and room beside the plot', () => {
    const options = chartPairChanges({ scales: { x, y: {}, names: {} } }, chart, read(), 300, 80, colors, measure) as { layout: { padding: { right: number } }, scales: Record<string, any> }
    expect(Object.keys(options.scales)).toEqual(['x', 'y', 'names', 'change0', 'change1', 'change2'])
    expect(options.scales.change1).toMatchObject({ axis: 'x', position: { y: 1 }, ticks: { color: 'B', align: 'start' } })
    expect(options.scales.change0.ticks.color).toBe('Q')
    // The longest bar, the gap and the text end inside the chart.
    const { max } = options.scales.x
    const plot = 300 - 80 - options.layout.padding.right
    expect(618 / max * plot + 6 + measure('↑ 12.0%')).toBeLessThanOrEqual(220)
  })

  it('gives ECharts a label on the longer bar of each pair', () => {
    const option = {
      grid: { left: 80, right: 24, top: 8, bottom: 28 }, xAxis: { type: 'value' }, yAxis: { type: 'category' },
      dataset: { source: data.rows }, series: [{ type: 'bar', name: 'This month' }, { type: 'bar', name: 'Last month' }],
    }
    const drawn = echartsPairChanges(option, chart, read(), { width: 300, height: 136 }, colors, measure) as { grid: { right: number }, xAxis: { max: number }, series: Array<{ data: Array<Record<string, any>> }> }
    expect(drawn.series[0]?.data.map(item => item.label?.formatter)).toEqual(['↑ 12.0%', undefined, 'new', undefined])
    expect(drawn.series[1]?.data.map(item => item.label?.formatter)).toEqual([undefined, '↓ 6.3%', undefined, undefined])
    expect(drawn.series[1]?.data[1]).toMatchObject({ value: ['East', 300, 320], label: { position: 'right', color: 'B', offset: [0, -5], backgroundColor: 'S' } })
    expect(618 / drawn.xAxis.max * (220 - drawn.grid.right) + 6 + measure('↑ 12.0%')).toBeLessThanOrEqual(220)
  })
})
