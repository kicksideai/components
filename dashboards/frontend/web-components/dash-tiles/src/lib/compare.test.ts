// SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
import { describe, expect, it } from 'vitest'
import { buildChartData, plotData, readChartFields } from './chart.ts'
import type { ChartColors } from './chart.ts'
import { contrast, createEarlierSeries, gridTone, quietTone } from './compare.ts'

const colors = (surface: string, accent: string): ChartColors => ({ text: '#111', muted: '#666', grid: '#ddd', surface, palette: [accent, '#14B8A6', '#7C3AED'], fills: [accent, '#14B8A6', '#7C3AED'] })
const LIGHT = colors('rgb(255, 255, 255)', 'rgb(185, 52, 31)')
const DARK = colors('rgb(12, 14, 18)', 'rgb(229, 119, 99)')

const wide = (names: string[]) => ({ fields: [{ name: 'region', type: 'string' }, ...names.map(name => ({ name, type: 'number' }))], rows: [['East', ...names.map((_, i) => 9 - i)], ['West', ...names.map((_, i) => 5 + i)]] })
const chartOf = (names: string[]) => buildChartData(wide(names), readChartFields({ x: 'region', y: names })).chart!
const earlierOf = (names: string[], compare?: unknown) => {
  const chart = chartOf(names)
  const found = createEarlierSeries()(chart.datasets, compare)
  return chart.datasets.filter(dataset => found.has(dataset.key)).map(dataset => dataset.field ?? dataset.label)
}

describe('the series of the earlier period', () => {
  it('finds it without an option when two series are named like this and last, or current and previous', () => {
    expect(earlierOf(['this_month', 'last_month'])).toEqual(['last_month'])
    expect(earlierOf(['previous', 'current'])).toEqual(['previous'])
    expect(earlierOf(['Revenue this year', 'Revenue last year'])).toEqual(['Revenue last year'])
    expect(earlierOf(['orders', 'refunds'])).toEqual([])
    expect(earlierOf(['last_price', 'last_volume'])).toEqual([])
    expect(earlierOf(['this_month', 'last_month', 'plan'])).toEqual([])
  })

  it('takes the name of a measure or a series value from options.compare', () => {
    expect(earlierOf(['revenue', 'baseline'], 'baseline')).toEqual(['baseline'])
    expect(earlierOf(['this_month', 'last_month', 'plan'], 'last_month')).toEqual(['last_month'])
    expect(earlierOf(['revenue', 'baseline'], 'unknown')).toEqual([])
    const long = buildChartData({ fields: [{ name: 'region', type: 'string' }, { name: 'period', type: 'string' }, { name: 'sales', type: 'number' }], rows: [['East', '2025', 4], ['East', '2026', 6]] }, readChartFields({ x: 'region', y: 'sales', series: 'period' })).chart!
    expect([...createEarlierSeries()(long.datasets, '2025').keys()]).toEqual([long.datasets[0]!.key])
  })

  it('remembers the pair while a filter hides one of the two', () => {
    const find = createEarlierSeries()
    const chart = chartOf(['this_month', 'last_month'])
    const last = chart.datasets[1]!
    find(chart.datasets, undefined)
    expect(find([last], undefined).get(last.key)).toBe(chart.datasets[0]!.key)
  })

  it('never takes all series for the earlier period', () => {
    expect(earlierOf(['revenue'], 'revenue')).toEqual([])
  })
})

describe('the quiet tone', () => {
  it.each([['light', LIGHT], ['dark', DARK]])('reads against a %s card, and differs from the strong colour', (_name, { palette, surface }) => {
    const tone = quietTone(palette[0]!, surface)
    expect(contrast(tone.line, surface)).toBeGreaterThanOrEqual(3)
    expect(contrast(tone.outline ?? tone.fill, surface)).toBeGreaterThanOrEqual(3)
    expect(contrast(palette[0]!, tone.fill)).toBeGreaterThan(1.5)
  })

  it.each([['light', LIGHT], ['dark', DARK]])('gives a line more contrast than a bar on a %s card, because a line is thin', (_name, { palette, surface }) => {
    const tone = quietTone(palette[0]!, surface)
    expect(contrast(tone.line, surface)).toBeGreaterThanOrEqual(3.8)
    expect(contrast(palette[0]!, surface)).toBeGreaterThan(contrast(tone.line, surface) * 1.3)
    expect(contrast(tone.fill, surface)).toBeLessThan(contrast(tone.line, surface))
  })

  it('draws an outline when the colour itself is near to the card', () => {
    const tone = quietTone('rgb(224, 130, 20)', 'rgb(255, 255, 255)')
    expect(tone.outline).toBe('rgb(224, 130, 20)')
    expect(contrast(tone.fill, 'rgb(255, 255, 255)')).toBeLessThan(2)
  })

  it('reads the colour forms of a browser', () => {
    expect(quietTone('color(srgb 0.7255 0.2039 0.1216)', '#fff').line).toBe(quietTone('rgb(185, 52, 31)', 'rgb(255, 255, 255)').line)
    const other = quietTone('oklch(0.6 0.2 30)', '#fff')
    expect(other.fill).toContain('color-mix(')
    expect(other.outline).toBe('oklch(0.6 0.2 30)')
  })
})

describe('a comparison in Chart.js', () => {
  it('gives the present bars the first colour also when the earlier period comes first', () => {
    const chart = chartOf(['last_month', 'this_month'])
    const [last, present] = plotData(chart, 'bar', LIGHT).datasets
    expect(present!.backgroundColor).toBe('rgb(185, 52, 31)')
    expect(last!.backgroundColor).toBe(quietTone('rgb(185, 52, 31)', 'rgb(255, 255, 255)').fill)
  })

  it('draws the earlier line thinner, dashed and below the present one', () => {
    const [present, last] = plotData(chartOf(['this_year', 'last_year']), 'line', DARK).datasets as Array<Record<string, unknown>>
    expect(present).toMatchObject({ borderColor: 'rgb(229, 119, 99)', borderWidth: 3 })
    expect(present).not.toHaveProperty('borderDash')
    expect(last).toMatchObject({ borderWidth: 2, borderDash: [6, 4], order: 1, borderColor: quietTone('rgb(229, 119, 99)', 'rgb(12, 14, 18)').line })
  })

  it('leaves two other series with equal strength, and a tone of the author in place', () => {
    const plain = plotData(chartOf(['orders', 'refunds']), 'bar', LIGHT).datasets
    expect(plain.map(dataset => dataset.backgroundColor)).toEqual(['rgb(185, 52, 31)', '#14B8A6'])
    const long = buildChartData({ fields: [{ name: 'region', type: 'string' }, { name: 'period', type: 'string' }, { name: 'sales', type: 'number' }], rows: [['East', 'This year', 4], ['East', 'Last year', 6]] }, readChartFields({ x: 'region', y: 'sales', series: 'period' })).chart!
    const toned = plotData(long, 'bar', { ...LIGHT, status: { good: 'g', warning: 'w', bad: 'b', neutral: 'n', info: 'i' } }, undefined, { 'Last year': 'info' }).datasets
    expect(toned[1]!.backgroundColor).toBe('i')
  })
})

it.each([['light', LIGHT.surface], ['dark', DARK.surface], ['dark grey', 'rgb(28, 26, 25)']])('draws a grid line at 1.3:1 to the %s card', (_, surface) => {
  expect(contrast(gridTone('rgb(115, 115, 115)', surface, 'G'), surface)).toBeGreaterThanOrEqual(1.28)
  expect(contrast(gridTone('rgb(115, 115, 115)', surface, 'G'), surface)).toBeLessThan(1.36)
  expect(gridTone('var(--x)', surface, 'G')).toBe('G')
})
