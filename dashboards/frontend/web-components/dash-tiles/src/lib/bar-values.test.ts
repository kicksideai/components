// SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
import { describe, expect, it } from 'vitest'
import { barValues, chartBarValues, echartsBarValues } from './bar-values.ts'
import { buildChartData, readChartFields } from './chart.ts'

const measure = (text: string) => text.length * 6
const build = (rows: unknown[][], y = ['open']) => buildChartData({ fields: [{ name: 'priority', type: 'string' }, ...['open', 'before'].map(name => ({ name, type: 'number' }))], rows }, readChartFields({ x: 'priority', y })).chart!
const chart = build([['Urgent', 10, 1], ['High', 58, 1], ['Normal', 1172, 1], ['Low', null, 1]])
const room = { width: 400, height: 200, left: 80, lying: true, measure, locale: 'en' }
const texts = (options: Record<string, unknown> = {}, at = room, data = chart) => barValues(data, options, at)?.map(value => value?.text ?? null)
const colors = { quiet: 'Q', bad: 'B', surface: 'S' }

describe('the value at the end of a bar', () => {
  it('is the number in the style of the chart, and a missing value has none', () => {
    expect(texts()).toEqual(['10', '58', '1,172', null])
    expect(texts({ format: 'compact', currency: 'USD' })).toEqual(['$10', '$58', '$1,172', null])
  })

  it('is there for one measure with at most 12 names, or on request', () => {
    expect(texts({ show_values: false })).toBeUndefined()
    expect(texts({}, room, build([['Urgent', 10, 1]], ['open', 'before']))).toBeUndefined()
    const long = build(Array.from({ length: 13 }, (_, i) => [`P${i}`, i, 1]))
    expect(texts({}, room, long)).toBeUndefined()
    expect(texts({ show_values: true }, room, long)).toHaveLength(13)
  })

  it('never covers the value beside it: standing bars need the room of each text', () => {
    const standing = { ...room, lying: false }
    expect(texts({}, { ...standing, width: 240 })).toEqual(['10', '58', '1,172', null])
    expect(texts({}, { ...standing, width: 190 })).toBeUndefined()
    // A long text must leave most of the room to the bars that lie down.
    expect(texts({}, { ...room, width: 140 })).toBeUndefined()
    expect(texts({}, { ...room, width: 0 })).toBeUndefined()
  })
})

describe('the place of the values', () => {
  it('shows each zero of bars that lie down, also when all values are zero', () => {
    const none = build([['Urgent', 0, 1], ['High', 0, 1], ['Low', null, 1]])
    const options = chartBarValues({ scales: { x: { ticks: {} }, y: {} } }, none, barValues(none, {}, room), room, colors) as { scales: Record<string, unknown> }
    expect(Object.keys(options.scales)).toEqual(['x', 'y', 'change0', 'change1'])
  })

  it('counts the room that wide texts take from the axis beside the plot', () => {
    const wide = build([['A', 1234567, 1], ['B', 1204567, 1], ['C', 1004567, 1]])
    expect(texts({ currency: 'USD' }, { ...room, lying: false, left: 20, width: 220 }, wide)).toBeUndefined()
    expect(texts({ currency: 'USD' }, { ...room, lying: false, left: 20, width: 290 }, wide)).toHaveLength(3)
  })

  const x = { ticks: { color: 'M', font: { family: 'F' } } }

  it('stands above each standing bar of Chart.js, with room above the tallest one', () => {
    const options = chartBarValues({ scales: { x, y: {} } }, chart, barValues(chart, {}, { ...room, lying: false }), { ...room, lying: false }, colors) as { layout: { padding: { top: number } }, scales: Record<string, any> }
    expect(Object.keys(options.scales)).toEqual(['x', 'y', 'value0', 'value1', 'value2'])
    expect(options.scales.value2).toMatchObject({ axis: 'x', position: { y: 1172 }, labels: ['', '', '1,172', ''], ticks: { color: 'Q', align: 'center', font: { family: 'F' } } })
    expect(options.layout.padding.top).toBeGreaterThanOrEqual(18)
  })

  it('stands beside each lying bar of Chart.js', () => {
    const options = chartBarValues({ scales: { x, y: {}, names: {} } }, chart, barValues(chart, {}, room), room, colors) as { layout: { padding: { right: number } }, scales: Record<string, any> }
    const { max } = options.scales.x
    expect(1172 / max * (400 - 80 - options.layout.padding.right) + 6 + measure('1,172')).toBeLessThanOrEqual(320)
    expect(Object.keys(options.scales)).toHaveLength(6)
  })

  it('is a label of each bar of ECharts, in the middle of the bar', () => {
    const option = { grid: { left: 80, right: 24, top: 8, bottom: 28 }, xAxis: { type: 'category' }, yAxis: { type: 'value' }, dataset: { source: [['Urgent', 10], ['High', 58], ['Normal', 1172], ['Low', null]] }, series: [{ type: 'bar', name: 'open' }] }
    const standing = { ...room, lying: false }
    const top = echartsBarValues(option, chart, barValues(chart, {}, standing), standing, colors) as any
    expect(top.grid.top).toBeGreaterThanOrEqual(20)
    expect(top.series[0].data.map((item: any) => item.label?.formatter)).toEqual(['10', '58', '1,172', undefined])
    expect(top.series[0].data[0]).toMatchObject({ value: ['Urgent', 10], label: { position: 'top', color: 'Q' } })
    const lying = echartsBarValues({ ...option, xAxis: { type: 'value' }, yAxis: { type: 'category' } }, chart, barValues(chart, {}, room), room, colors) as any
    expect(lying.series[0].data[1].label).toMatchObject({ position: 'right', offset: [0, 0], formatter: '58' })
  })
})
