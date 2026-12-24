// SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
import { describe, expect, it } from 'vitest'
import { axisTexts, chartCurrencyAxis, currencyAxis, niceScale, plotScale, writesSteps } from './currency-axis'
import { echartsCategoryAxis, planCategoryAxis } from './category-axis'
import { buildEChartsData, buildEChartsOptions } from './echarts'
import type { EChartsKind } from './echarts'
import { buildChartData, buildChartOptions, readChartFields } from './chart'

const measure = (text: string) => text.length * 7
const money = { format: 'compact', currency: 'USD' }
type Axis = Record<string, any>

function draw(rows: unknown[][], options: Record<string, unknown>, kind: EChartsKind = 'bar', type = 'string', width = 0) {
  const fields = [{ name: 'x', type }, ...(rows[0] ?? []).slice(1).map((_, i) => ({ name: `y${i}`, type: 'number' }))]
  const data = buildEChartsData({ fields, rows }, readChartFields({ x: 'x', y: fields.slice(1).map(field => field.name) }), options).data!
  const plan = width ? planCategoryAxis(data.chart.labels, { width, height: 320, bars: true, measure }) : null
  return currencyAxis(echartsCategoryAxis(buildEChartsOptions(data, kind, undefined, options), plan), data, kind, options, { locale: 'en-US', measure }) as Record<string, any>
}
const labels = (axis: unknown) => (axis as Axis[])[1]!.data as string[]

describe('the axis of a currency in ECharts', () => {
  it('takes round steps from zero', () => {
    expect(niceScale(0, 372_000, 5)).toEqual({ min: 0, max: 400_000, step: 100_000 })
    expect(niceScale(-30, 70, 5)).toEqual({ min: -40, max: 80, step: 20 })
    expect(niceScale(0, 0, 5)).toBeNull()
  })

  it('writes the currency with each label and has no axis name', () => {
    const option = draw([['a', 372_000], ['b', 96_000]], money)
    expect(labels(option.yAxis)).toEqual(['$0', '$100K', '$200K', '$300K', '$400K'])
    expect(option.yAxis[0]).toMatchObject({ min: 0, max: 400_000, interval: 100_000, axisLabel: { show: false } })
    expect(option.yAxis[1]).toMatchObject({ type: 'category', position: 'left', boundaryGap: false, axisPointer: { show: false } })
    expect(option.yAxis.map((axis: Axis) => axis.name)).toEqual([undefined, undefined])
  })

  it('measures a stack by its sum, and gives a long label its room', () => {
    expect(labels(draw([['a', 300_000, 250_000]], money, 'stacked_bar').yAxis).slice(-1)[0]).toBe('$600K')
    const full = draw([['a', 1_900_000]], { format: 'number', currency: 'USD' })
    expect(labels(full.yAxis).slice(-1)[0]).toBe('$2,000,000')
    expect(full.grid.left).toBeGreaterThanOrEqual(measure('$2,000,000') + 8)
  })

  it('keeps the texts above the plot apart', () => {
    for (const option of [
      draw([['2026-11-01', 372_000], ['2026-12-01', 96_000]], money, 'bar', 'date'),
      draw([['2026-11-01', 372_000], ['2026-12-01', 96_000]], {}, 'line', 'date'),
      draw([['a', 372_000]], money),
    ]) {
      // The line box of a label is 18 px high, and half of the first one stands above the plot.
      const range = option.title?.subtext ? 12 * 1.5 : 0
      expect(option.grid.top - 9).toBeGreaterThanOrEqual(range)
      expect([option.yAxis].flat().some((axis: Axis) => axis.name)).toBe(false)
    }
  })

  it('stands below bars that lie down', () => {
    const names = ['Customer success', 'Professional services', 'Research and development', 'Human resources', 'Infrastructure', 'Finance and legal']
    const option = draw(names.map((name, i) => [name, (i + 1) * 60_000]), money, 'bar', 'string', 350)
    expect(labels(option.xAxis).slice(0, 2)).toEqual(['$0', '$100K'])
    expect(option.xAxis[1].position).toBe('bottom')
    expect(Array.isArray(option.yAxis)).toBe(false)
  })

  it('leaves an axis without a currency, without a number or in percent', () => {
    for (const option of [draw([['a', 5]], {}), draw([['a', null]], money), draw([['a', 0.4]], { format: 'percent', currency: 'USD' })])
      expect(Array.isArray(option.yAxis)).toBe(false)
  })
})

describe('the axis of a currency in Chart.js', () => {
  const chart = buildChartData({ fields: [{ name: 'x', type: 'string' }, { name: 'y', type: 'number' }], rows: [['a', 372_000], ['b', 96_000]] }, readChartFields({ x: 'x', y: ['y'] })).chart!
  const ticks = { color: 'M', font: {} }
  const base = { scales: { x: { ticks }, y: { beginAtZero: true, ticks, grid: { color: 'G' } } } }
  const draw = (options: Record<string, any>, style: Record<string, unknown>) => chartCurrencyAxis(options, chart, style, { width: 600, height: 240 }, 'en-US') as { scales: Record<string, any> }

  it('writes its zero with the currency, on an axis of finished texts', () => {
    const { scales } = draw(base, money)
    expect(Object.keys(scales)).toEqual(['x', 'y', 'values'])
    expect(scales.y).toMatchObject({ min: 0, max: 400_000, grid: { color: 'G' }, ticks: { display: false, stepSize: 100_000 } })
    // A category axis on the left runs from the top to the bottom.
    expect(scales.values).toMatchObject({ type: 'category', axis: 'y', position: 'left', offset: false, labels: ['$400K', '$300K', '$200K', '$100K', '$0'], grid: { display: false } })
  })

  it('keeps fixed steps, and stands below bars that lie down', () => {
    const { scales } = draw({ indexAxis: 'y', scales: { y: {}, x: { min: 0, max: 500_000, ticks: { ...ticks, stepSize: 250_000 } } } }, money)
    expect(scales.values).toMatchObject({ axis: 'x', position: 'bottom', labels: ['$0', '$250K', '$500K'] })
  })

  it('leaves a chart without money', () => {
    expect(draw(base, {})).toBe(base)
    expect(draw(base, { format: 'percent', currency: 'USD' })).toBe(base)
    expect(draw({}, money)).toEqual({})
  })
})

describe('the labels of a value axis', () => {
  /** These tests draw thousands of axes. Beside the browser tests that takes more than the usual 5 s. */
  const MANY_MS = 60_000
  /** The number that a reader takes from a label. */
  const read = (text: string) => Number(text.replace(/[$,%]/g, '').replace(/[KMB]$/, letter => ({ K: 'e3', M: 'e6', B: 'e9' })[letter]!)) / (text.endsWith('%') ? 100 : 1)
  const right = (texts: string[], { min, step }: { min: number, step: number }) =>
    texts.every((text, i) => Math.abs(read(text) - (min + i * step)) <= 1e-9 * Math.max(1, Math.abs(min + i * step)))
  const drawn = (option: Record<string, any>, name = 'yAxis') => ({ texts: labels(option[name]), scale: { min: option[name][0].min, step: option[name][0].interval } })
  const chartAxis = (values: number[], raw: Record<string, unknown>, height = 240) => {
    const chart = buildChartData({ fields: [{ name: 'x', type: 'string' }, { name: 'y', type: 'number' }], rows: values.map((value, i) => [`n${i}`, value]) }, readChartFields({ x: 'x', y: ['y'] })).chart!
    const colors = { text: '', muted: '', grid: '', surface: '', palette: [], fills: [] }
    const base = buildChartOptions('bar', 1, colors, 'compact', { values: chart.datasets.flatMap(dataset => dataset.exact), style: raw })
    const { scales } = chartCurrencyAxis(base, chart, raw, { width: 600, height }, 'en-US') as { scales: Record<string, any> }
    return { scales, texts: [...scales.values?.labels ?? []].reverse() as string[], scale: { min: scales.y.min as number, step: scales.y.ticks.stepSize as number } }
  }
  /** From 0.002 to 5 billion, in steps of 3.5 percent. */
  const largest = Array.from({ length: 820 }, (_, i) => Number((0.002 * 1.035 ** i).toPrecision(4)))

  it('have the decimals that their step needs', () => {
    expect(labels(draw([['a', 9], ['b', 4]], { currency: 'USD', format: 'number' }).yAxis)).toEqual(['$0.00', '$2.50', '$5.00', '$7.50', '$10.00'])
    expect(labels(draw([['a', 1_900_000]], { ...money, decimals: 0 }).yAxis)).toEqual(['$0', '$500K', '$1M', '$1.5M', '$2M'])
    expect(chartAxis([2, 1], { currency: 'USD' }, 160).texts).toEqual(['$0.00', '$0.50', '$1.00', '$1.50', '$2.00'])
    expect(chartAxis([1_900_000, 4], { format: 'compact', decimals: 0 }, 160).texts).toEqual(['0', '500K', '1M', '1.5M', '2M'])
  })

  it('name the value of their line at every size of the data, and no two are equal', () => {
    for (const raw of [{ ...money, decimals: 0 }, money, { currency: 'USD', format: 'number' }, { format: 'number' }, { format: 'number', decimals: 0 }]) {
      const wrong = largest.filter((value) => {
        const { texts, scale } = drawn(draw([['a', value]], raw))
        return !right(texts, scale) || new Set(texts).size < texts.length
      })
      expect(wrong, JSON.stringify(raw)).toEqual([])
    }
    for (const raw of [{ ...money, decimals: 0 }, { currency: 'USD' }, { format: 'compact', decimals: 0 }, { decimals: 0 }]) {
      for (const height of [120, 200, 320, 400]) {
        const wrong = largest.filter((value) => {
          const { texts, scale } = chartAxis([value], raw, height)
          return !right(texts, scale) || new Set(texts).size < texts.length
        })
        expect(wrong, JSON.stringify({ raw, height })).toEqual([])
      }
    }
  }, MANY_MS)

  it('are right in a language that counts in other units, and for very small numbers', () => {
    const scale = plotScale([[125_000]], 200)!
    expect(axisTexts(scale, [125_000], { format: 'compact' }, 'en-IN').slice(-2)).toEqual(['1L', '1.25L'])
    expect(writesSteps({ axisLabel: { formatter: { $format: 'compact' } } }, 'en-IN')(scale)).toBe(false)
    expect(new Set(axisTexts(plotScale([[1e-16]], 160)!, [1e-16], {}, 'en-US')).size).toBe(5)
  })

  it('that the chart element writes take only steps that its format can write', () => {
    for (const [format, shrink] of [['compact', 1], ['percent', 100]] as const) {
      const element = new Intl.NumberFormat('en-US', { ...(format === 'compact' ? { notation: 'compact' } : { style: 'percent' }), maximumFractionDigits: 1 })
      for (const parts of [2, 3, 4, 5, 6, 7, 8, 9, 10]) {
        const wrong = largest.filter((value) => {
          const { min, max, step } = plotScale([[value / shrink]], parts * 40, false, writesSteps({ axisLabel: { formatter: { $format: format } } }))!
          const texts = Array.from({ length: Math.round((max - min) / step) + 1 }, (_, i) => element.format(min + i * step))
          return !right(texts, { min, step })
        })
        expect(wrong, `${format} ${parts}`).toEqual([])
      }
    }
  }, MANY_MS)

  it('of small numbers and of numbers in full get their own texts and their room', () => {
    const small = draw([['a', 0.2]], {})
    expect(labels(small.yAxis)).toEqual(['0', '0.05', '0.1', '0.15', '0.2'])
    expect(labels(draw([['a', 0.003]], { format: 'percent' }).yAxis)).toEqual(['0%', '0.1%', '0.2%', '0.3%'])
    const full = draw([['a', 1_200_000]], { format: 'number' })
    expect(labels(full.yAxis)).toEqual(['0', '500,000', '1,000,000', '1,500,000'])
    expect(full.grid.left).toBeGreaterThanOrEqual(measure('1,500,000') + 8)
    expect(full.yAxis[1].axisLabel).not.toHaveProperty('overflow')
  })
})
