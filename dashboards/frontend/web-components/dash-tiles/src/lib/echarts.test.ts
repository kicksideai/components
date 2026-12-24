// SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
import { describe, expect, it, vi } from 'vitest'
import type { TileConfig } from '@kickside/dashboards-tile-helper'
import { chartTable, readChartFields } from './chart.ts'
import { browserLocale } from './format.ts'
import { findOpenPeriod } from './open-period.ts'
import { ECHARTS_KINDS, buildEChartsData, buildEChartsOptions, buildRingData, buildRingOptions, drawOpenPeriod, echartsSelection, labelOpenPeriod, readEChartsKind, validateECharts } from './echarts.ts'

const frame = {
  fields: [
    { name: 'day', type: 'date' },
    { name: 'model', type: 'string' },
    { name: 'amount', type: 'decimal' },
    { name: 'count', type: 'number' },
  ],
  rows: [
    ['2026-11-01', 'alpha', '12345678901234567890.12', 2],
    ['2026-11-01', 'beta', '2.50', 3],
    ['2026-11-04', 'beta', '4.00', 4],
    ['2026-11-20', 'alpha', null, 5],
  ],
}
const fields = { x: 'day', y: ['amount'], series: 'model' }
function requiredData(result: ReturnType<typeof buildEChartsData>) {
  if (!result.data)
    throw new Error(result.error?.message ?? 'Expected chart data')
  return result.data
}
const mapped = () => requiredData(buildEChartsData(frame, fields))
// Options travel as JSON; inspect that boundary rather than ECharts implementation types.
const option = (kind: typeof ECHARTS_KINDS[number]) => JSON.parse(JSON.stringify(buildEChartsOptions(mapped(), kind)))

describe('ECharts frame mapping', () => {
  it('labels weekly starts in the caption, observed axis ticks and tooltip without changing rows', () => {
    const data = requiredData(buildEChartsData({ ...frame, rows: [['2026-08-31', 'alpha', '1.00', 1], ['2026-11-16', 'alpha', '2.00', 1]] }, fields, { grain: 'week', missing: 'observed' }))
    const result = JSON.parse(JSON.stringify(buildEChartsOptions(data, 'stacked_area')))
    const format = new Intl.DateTimeFormat(browserLocale(), { year: 'numeric', month: 'short', day: 'numeric' })
    expect(result.title.subtext).toBe(`Week of ${format.format(new Date('2026-08-31T00:00:00'))} – Week of ${format.format(new Date('2026-11-16T00:00:00'))}`)
    expect(result.xAxis).toMatchObject({ type: 'category', axisLabel: { formatter: { $format: 'time:Week of\n{MMM} {d}' } }, axisPointer: { label: { formatter: { $format: 'time:Week of {MMM} {d}, {yyyy}' } } } })
    expect(result.tooltip.axisPointer.label.formatter.$format).toBe('time:Week of {MMM} {d}, {yyyy}')
    expect(result.dataset.source).toEqual(data.dataset.source)
  })
  it.each([
    ['day', ['2026-01-01', '2026-01-03'], '2026-01-02'],
    ['week', ['2026-01-01', '2026-01-15'], '2026-01-08'],
    ['month', ['2026-01-31', '2026-03-31'], '2026-02-28'],
  ])('fills only missing %s intervals in mapping and plotting', (grain, dates, inserted) => {
    const input = { ...frame, rows: (dates as string[]).map(date => [date, 'alpha', '2.50', 1]) }
    const zero = requiredData(buildEChartsData(input, fields, { grain, missing: 'zero' }))
    expect(zero.chart.labels).toEqual([dates[0], inserted, dates[1]])
    expect(chartTable(zero.chart).rows.map(row => row.values)).toEqual([['2.50'], [0], ['2.50']])
    expect(buildEChartsOptions(zero, 'stacked_area').dataset).toEqual(zero.dataset)
    const gap = requiredData(buildEChartsData(input, fields, { grain }))
    expect((buildEChartsOptions(gap, 'line').dataset as { source: unknown[][] }).source).toEqual([[dates[0], 2.5], [inserted, null], [dates[1], 2.5]])
    expect(chartTable(gap.chart).rows).toHaveLength(2)
  })

  it('keeps the names of the groups without a name when missing values count as zero', () => {
    const input = { fields: [{ name: 'region', type: 'string' }, { name: 'n', type: 'number' }], rows: [['North', 1], [null, 2]] }
    expect(requiredData(buildEChartsData(input as never, { x: 'region', y: ['n'], series: null }, { missing: 'zero' })).chart.unnamed).toEqual(['No region'])
  })

  it.each([{ grain: 'week', missing: 'zero' }, { missing: 'observed' }])('keeps 12 weekly observations, exact sums and continuous ribbons with %j', (options) => {
    const rows = Array.from({ length: 12 }, (_, i) => [new Date(Date.UTC(2026, 0, 1 + i * 7)).toISOString().slice(0, 10), 'alpha', `${i + 1}.00`, 1])
    const data = requiredData(buildEChartsData({ ...frame, rows }, fields, options))
    expect(data.chart.labels).toEqual(rows.map(row => row[0]))
    expect(data.dataset.source).toHaveLength(12)
    expect(data.chart.datasets[0]?.data.reduce<number>((sum, n) => sum + (n ?? 0), 0)).toBe(78)
    expect(chartTable(data.chart).rows.map(row => row.values[0])).toEqual(rows.map(row => row[2]))
    expect(buildEChartsOptions(data, 'stacked_area')).toMatchObject({ dataset: data.dataset, series: [{ connectNulls: false }] })
    expect(echartsSelection(data, { label: '', datasetLabel: '', datasetIndex: 0, dataIndex: 11, value: 0 }, 'stacked_area')).toMatchObject({ x: rows[11]?.[0], value: '12.00' })
  })

  it('preserves observed nulls and irregular dates, and recognizes consecutive month ends', () => {
    const input = { ...frame, rows: [['2026-01-31', 'alpha', '1.00', 1], ['2026-02-28', 'alpha', null, 1], ['2026-03-31', 'alpha', '3.00', 1]] }
    const monthly = requiredData(buildEChartsData(input, fields, { grain: 'month', missing: 'zero' }))
    expect(monthly.dataset.source).toEqual([['2026-01-31', 1], ['2026-02-28', null], ['2026-03-31', 3]])
    const observed = requiredData(buildEChartsData(input, fields, { missing: 'observed' }))
    expect(buildEChartsOptions(observed, 'area').dataset).toEqual(observed.dataset)
    expect(validateECharts(input, { fields, options: { grain: 'quarter' } } as unknown as TileConfig)).toMatchObject({ field: 'grain' })
  })

  it.each(['line', 'area', 'bar', 'stacked_bar', 'stacked_area'])('fills absent cells for %s in the plot, table and selections but preserves explicit nulls', (kind) => {
    const data = requiredData(buildEChartsData(frame, { ...fields, y: ['amount', 'count'] }, { kind, missing: 'zero' }))
    expect(data.chart.labels).toHaveLength(20)
    expect(data.dataset.source[1]).toEqual(['2026-11-02', 0, 0, 0, 0])
    expect(data.dataset.source[3]).toEqual(['2026-11-04', 0, 0, 4, 4])
    expect(data.dataset.source[19]).toEqual(['2026-11-20', null, 5, 0, 0])
    expect(chartTable(data.chart).rows[1]?.values).toEqual([0, 0, 0, 0])
    expect(chartTable(data.chart).rows[19]?.values).toEqual([null, 5, 0, 0])
    expect(chartTable(data.chart).rows[0]?.values[0]).toBe('12345678901234567890.12')
    const plotted = buildEChartsOptions(data, kind as typeof ECHARTS_KINDS[number])
    expect(plotted.dataset).toEqual(data.dataset)
    expect(echartsSelection(data, { label: '', datasetLabel: '', datasetIndex: 0, dataIndex: 1, value: null }, kind as typeof ECHARTS_KINDS[number])).toEqual({ x: '2026-11-02', series: 'alpha (amount)', value: 0 })
    expect(echartsSelection(data, { label: '', datasetLabel: '', datasetIndex: 0, dataIndex: 19, value: 99 }, kind as typeof ECHARTS_KINDS[number])?.value).toBeNull()
  })

  it('fills category series absences without replacing explicit nulls or aggregating duplicate rows', () => {
    const input = { ...frame, fields: frame.fields.map((field, i) => i === 0 ? { ...field, type: 'string' } : field), rows: [['a', 'alpha', null, 1], ['b', 'beta', '2.00', 2], ['b', 'beta', null, 3]] }
    const data = requiredData(buildEChartsData(input, fields, { missing: 'zero' }))
    expect(data.dataset.source).toEqual([['a', null, 0], ['b', 0, null]])
    const direct = requiredData(buildEChartsData(input, { ...fields, series: null }, { missing: 'zero' }))
    expect(direct.chart.labels).toEqual(['a', 'b', 'b'])
    expect(direct.chart.datasets[0]?.exact).toEqual([null, '2.00', null])
  })

  it('keeps the daily cap for zero filling and does not fill again while building options', () => {
    const input = (dates: string[]) => requiredData(buildEChartsData({ ...frame, rows: dates.map(date => [date, 'alpha', '1.00', 1]) }, fields, { missing: 'zero' }))
    const capped = input(['2020-01-01', '2022-09-28'])
    expect(capped.dataset.source).toHaveLength(1002)
    const long = input(['2020-01-01', '2021-05-16', '2022-09-30'])
    expect(long.dataset.source).toHaveLength(3)
    expect((buildEChartsOptions(long, 'area').dataset as { source: unknown[][] }).source).toEqual([
      ['2020-01-01', 1], ['2020-01-02', null], ['2021-05-16', 1], ['2021-05-17', null], ['2022-09-30', 1],
    ])
    expect(long.chart.datasets[0]?.exact).toEqual(['1.00', '1.00', '1.00'])
  })

  it.each([null, 'model'])('keeps capped zero-mode gaps out of the table and selections (series=%s)', (series) => {
    const data = requiredData(buildEChartsData({ ...frame, rows: [['2020-01-01', 'alpha', '40.00', 40], ['2023-01-01', 'alpha', '100.00', 100]] }, { ...fields, series }, { missing: 'zero' }))
    expect(chartTable(data.chart).rows.map(row => row.values)).toEqual([['40.00'], ['100.00']])
    for (const kind of ['line', 'area', 'stacked_area'] as const) {
      const options = buildEChartsOptions(data, kind)
      const source = (options.dataset as { source: unknown[][] }).source
      expect(source).toHaveLength(3)
      expect(source[1]?.[data.yDimensions[0] ?? 1]).toBeNull()
      expect(options).toMatchObject({ series: [{ connectNulls: false }] })
      const click = { label: '', datasetLabel: '', datasetIndex: 0, dataIndex: 1, value: 0 }
      expect(echartsSelection(data, click, kind)).toBeNull()
      expect(echartsSelection(data, { ...click, dataIndex: 2 }, kind)).toMatchObject({ x: '2023-01-01', value: '100.00' })
    }
  })

  it('validates missing and leaves round charts and default gaps unchanged', () => {
    expect(buildEChartsData(frame, fields, { missing: 'gap' })).toEqual(buildEChartsData(frame, fields))
    expect(buildEChartsData(frame, fields, { missing: 'zero', kind: 'doughnut' })).toEqual(buildEChartsData(frame, fields))
    expect(validateECharts(frame, { fields, options: { missing: 'connect' } } as unknown as TileConfig)).toMatchObject({ code: 'invalid_options', field: 'missing' })
  })

  it('pivots series, leaves missing cells null and keeps exact decimal cells outside the plot', () => {
    const data = mapped()
    expect(data.dataset.source).toEqual([
      ['2026-11-01', Number('12345678901234567890.12'), 2.5],
      ['2026-11-04', null, 4],
      ['2026-11-20', null, null],
    ])
    expect(data.dataset.dimensions).toEqual(['day', 'alpha', 'beta'])
    expect(data.dataset.sourceHeader).toBe(false)
    expect(data.chart.datasets.map(d => d.label)).toEqual(['alpha', 'beta'])
    expect(chartTable(data.chart).rows[0]?.values).toEqual(['12345678901234567890.12', '2.50'])
    expect(frame.rows[0]?.[2]).toBe('12345678901234567890.12')
  })

  it('maps several y fields to one column per key and measure', () => {
    const data = requiredData(buildEChartsData(frame, { ...fields, y: ['amount', 'count'] }))
    expect(data.chart.datasets.map(d => d.label)).toEqual(['alpha (amount)', 'alpha (count)', 'beta (amount)', 'beta (count)'])
    expect(data.yDimensions).toEqual([1, 2, 3, 4])
    expect(data.dataset.source[1]).toEqual(['2026-11-04', null, null, 4, 4])
    expect(new Set(data.dataset.dimensions).size).toBe(5)
  })

  it('uses the last row for repeated x and series, as the chart tile does', () => {
    const data = requiredData(buildEChartsData({ ...frame, rows: [...frame.rows, ['2026-11-01', 'alpha', '-0.10', 7]] }, fields))
    expect(data.dataset.source[0]?.[1]).toBe(-0.1)
    expect(data.chart.datasets[0]?.exact[0]).toBe('-0.10')
  })

  it.each([null, 'model'])('preserves signed and out-of-range decimals independently of plotting (series=%s)', (series) => {
    const raw = ['+2.50', '-0.10', '+42', '9'.repeat(400), `-${'9'.repeat(400)}`, `0.${'0'.repeat(400)}1`]
    const rows = raw.map((value, i) => [`2026-11-${String(i + 1).padStart(2, '0')}`, 'alpha', value, 1])
    const data = requiredData(buildEChartsData({ ...frame, rows }, { ...fields, series }))
    expect(data.chart.datasets[0]?.data).toEqual([2.5, -0.1, 42, null, null, 0])
    expect(data.chart.datasets[0]?.exact).toEqual(raw)
    expect(chartTable(data.chart).rows.map(row => row.values[0])).toEqual(raw)
    raw.forEach((value, dataIndex) => {
      expect(echartsSelection(data, { label: '', datasetLabel: '', datasetIndex: 0, dataIndex, value: null })?.value).toBe(value)
    })
    expect(JSON.stringify(buildEChartsOptions(data, 'line'))).not.toContain('Infinity')
  })

  it.each([null, 'model'])('does not preserve invalid decimal text as an exact value (series=%s)', (series) => {
    const rows = ['2e3', ' 2.50', '+.50', '2.', 'NaN', 'Infinity', ''].map(value => ['2026-11-01', 'alpha', value, 1])
    const data = requiredData(buildEChartsData({ ...frame, rows }, { ...fields, series }))
    expect(data.chart.datasets[0]?.exact.every(value => value === null)).toBe(true)
    expect(data.chart.datasets[0]?.data.every(value => value === null)).toBe(true)
  })

  it.each(['date', 'time', 'datetime'])('rejects a missing %s coordinate before ready, with or without pivoting', (type) => {
    const input = { ...frame, fields: frame.fields.map((field, i) => i === 0 ? { ...field, type } : field), rows: [[null, 'alpha', '2.50', 1]] }
    for (const series of [null, 'model']) {
      const config = { fields: { ...fields, series }, options: {} } as unknown as TileConfig
      expect(buildEChartsData(input, { ...fields, series })).toMatchObject({ data: null, error: { code: 'format_mismatch', field: 'day' } })
      expect(validateECharts(input, config)).toMatchObject({ code: 'format_mismatch', field: 'day' })
    }
  })

  it('uses frame columns and original row order without a series binding, including repeated x', () => {
    const data = requiredData(buildEChartsData(frame, { x: 'day', y: ['count', 'amount'], series: null }))
    expect(data.dataset.dimensions).toEqual(['day', 'model', 'amount', 'count'])
    expect(data.dataset.source[1]).toEqual(['2026-11-01', 'beta', 2.5, 3])
    expect(data.dataset.source).toHaveLength(4)
    expect(data.xDimension).toBe(0)
    expect(data.yDimensions).toEqual([3, 2])
    expect(chartTable(data.chart).rows).toHaveLength(4)
    expect(echartsSelection(data, { label: 'formatted', datasetLabel: 'amount', datasetIndex: 1, dataIndex: 1, value: 2.5 }))
      .toEqual({ x: '2026-11-01', series: 'amount', value: '2.50' })
  })

  it('binds a non-first x column and never guesses a source header', () => {
    const data = requiredData(buildEChartsData({ fields: [{ name: 'y', type: 'number' }, { name: 'x', type: 'string' }], rows: [[3, 'Jan']] }, readChartFields({})))
    expect(data.xDimension).toBe(1)
    expect(data.yDimensions).toEqual([0])
    expect(data.dataset.source).toEqual([[3, 'Jan']])
    expect(buildEChartsOptions(data, 'bar')).toMatchObject({ series: [{ encode: { x: 1, y: 0 } }] })
  })

  it.each(['date', 'time', 'datetime'])('uses a time axis for %s, preserving uneven dates and timestamp offsets', (type) => {
    const rows = type === 'date'
      ? [['2026-11-01', 1], ['2026-11-30', 2]]
      : [['2026-11-01T12:00:00+02:00', 1], ['2026-11-01T15:37:00Z', 2]]
    const data = requiredData(buildEChartsData({ fields: [{ name: 'x', type }, { name: 'y', type: 'number' }], rows }, readChartFields({})))
    expect(data.dataset.source).toEqual(rows)
    expect(buildEChartsOptions(data, 'line')).toMatchObject({ xAxis: { type: 'time', boundaryGap: [0, 0] } })
    const format = type === 'date' ? 'date' : 'datetime'
    expect(buildEChartsOptions(data, 'line')).toMatchObject({
      tooltip: { axisPointer: { label: { formatter: { $format: format } } }, valueFormatter: { $format: 'number' } },
      xAxis: {
        axisPointer: { label: { formatter: { $format: format } } },
        axisLabel: { formatter: { $format: type === 'date' ? 'time:{MMM} {d}' : 'time:{MMM} {d}\n{HH}:{mm}' } },
      },
      yAxis: { axisLabel: { formatter: { $format: 'compact' } } },
    })
    expect(echartsSelection(data, { label: 'formatted date', datasetLabel: 'y', datasetIndex: 0, dataIndex: 0, value: 1 })?.x).toBe(rows[0]?.[0])
  })

  it('uses a category axis for string dimensions and labels missing x cells', () => {
    const data = requiredData(buildEChartsData({ fields: [{ name: 'x', type: 'string' }, { name: 'y', type: 'number' }], rows: [[null, 1]] }, readChartFields({})))
    expect(buildEChartsOptions(data, 'bar')).toMatchObject({ xAxis: { type: 'category' } })
    const options = JSON.parse(JSON.stringify(buildEChartsOptions(data, 'bar')))
    expect(options.xAxis.axisLabel.formatter).toBeUndefined()
    expect(options.xAxis.axisPointer).toBeUndefined()
    expect(options.series[0].barMinWidth).toBeUndefined()
    expect(options.series[0].barMaxWidth).toBe(48)
    expect(data.chart.labels[0]).toBe('Not set')
  })

  it('selects the empty text of the data behind the label Not set', () => {
    const data = requiredData(buildEChartsData({ fields: [{ name: 'x', type: 'string' }, { name: 'y', type: 'number' }], rows: [['', 1], ['b', 2]] }, readChartFields({})))
    expect(data.dataset.source[0]?.[0]).toBe('Not set')
    expect(echartsSelection(data, { label: 'Not set', datasetLabel: 'y', datasetIndex: 0, dataIndex: 0, value: 1 })?.x).toBe('')
  })

  it('returns field errors before ready', () => {
    for (const missing of [{ x: 'absent' }, { y: ['absent'] }, { series: 'absent' }])
      expect(buildEChartsData(frame, { ...fields, ...missing }).error).toMatchObject({ code: 'format_mismatch', field: 'absent' })
    expect(buildEChartsData({}, fields).error?.code).toBe('format_mismatch')
    expect(buildEChartsData({ ...frame, rows: [] }, fields).data?.dataset.source).toEqual([])
    expect(validateECharts(frame, { fields, options: { kind: 'pie' } } as unknown as TileConfig)?.code).toBe('invalid_options')
    expect(validateECharts(frame, { fields, options: { kind: 'area' } } as unknown as TileConfig)).toBeNull()
  })
})

describe('ECharts options', () => {
  it('draws one JSON-only annotation set and retains it after series filtering', () => {
    const options = { annotations: [{ x: '2026-11-04', label: 'Illustrative timing' }] }
    const result = JSON.parse(JSON.stringify(buildEChartsOptions(mapped(), 'stacked_area', new Set(['gone', 'alpha', 'beta']), options)))
    expect(result.series.filter((s: { markLine?: unknown }) => s.markLine)).toHaveLength(1)
    expect(result.series[1].markLine).toMatchObject({ silent: true, symbol: ['none', 'none'], label: { formatter: '{b}' }, data: [{ xAxis: '2026-11-04', name: 'Illustrative timing' }] })
    expect(result.dataset).toEqual(option('stacked_area').dataset)
    expect(validateECharts(frame, { fields, options } as unknown as TileConfig)).toBeNull()
  })

  it.each([null, {}, [{ x: '', label: 'x' }], [{ x: 'bad date', label: 'x' }], [{ x: '2026-10-15', label: '' }], [{ x: 1, label: 'x'.repeat(81) }], Array.from({ length: 33 }, () => ({ x: 1, label: 'x' }))])('rejects malformed annotations (%j)', (annotations) => {
    expect(validateECharts(frame, { fields, options: { annotations } } as unknown as TileConfig)).toMatchObject({ code: 'invalid_options', field: 'annotations' })
  })

  it('limits date ticks to whole days and keeps bounds and zero baselines', () => {
    const result = option('area')
    expect(result.xAxis).toMatchObject({ splitNumber: 5, minInterval: 86400000, axisLabel: { showMinLabel: true, showMaxLabel: true, hideOverlap: true } })
    expect(result.yAxis.min).toBeUndefined()
    expect(result.yAxis.scale).toBeUndefined()
    expect(result.title.subtext).toContain('2026')
  })
  it('adds marker-only glow and gradient without changing daily gaps or axes', () => {
    const data = requiredData(buildEChartsData(frame, { ...fields, series: null }))
    const plain = JSON.parse(JSON.stringify(buildEChartsOptions(data, 'area')))
    const glow = JSON.parse(JSON.stringify(buildEChartsOptions(data, 'area', new Set(), { glow: true })))
    expect(glow.dataset).toEqual(plain.dataset)
    expect(glow.xAxis).toEqual(plain.xAxis)
    expect(glow.title).toEqual(plain.title)
    expect(glow.series[0].areaStyle).toEqual({ color: { $seriesGradient: { from: 0.35, to: 0 } } })
    expect(glow.series[0].lineStyle).toEqual({ width: 2, shadowBlur: 12, shadowColor: { $seriesColor: { alpha: 0.6 } } })
    expect(plain.series[0].lineStyle).toEqual({ width: 2 })
    expect(JSON.parse(JSON.stringify(buildEChartsOptions(data, 'line', new Set(), { glow: true }))).series[0].lineStyle).toEqual(glow.series[0].lineStyle)
  })

  it('uses the number style on the axis and in the tooltip', () => {
    const numbers = { fields: [{ name: 'x', type: 'string' }, { name: 'n', type: 'number' }], rows: [['a', 0.458333], ['b', 12]] }
    const style = (options: Record<string, unknown>) => {
      const built = buildEChartsOptions(requiredData(buildEChartsData(numbers, { x: 'x', y: ['n'], series: null }, options)), 'bar', new Set(), options) as Record<string, any>
      return [built.yAxis.axisLabel.formatter.$format, built.tooltip.valueFormatter.$format, built.yAxis.name]
    }
    expect(style({})).toEqual(['compact', 'number:2', undefined])
    expect(style({ format: 'percent' })).toEqual(['percent', 'percent', undefined])
    // currency-axis.ts writes the currency with the labels.
    expect(style({ format: 'compact', currency: 'USD' })).toEqual(['compact', 'number:2', undefined])
  })

  it('keeps every value readable in the tooltip', () => {
    const digits = (values: number[], options: Record<string, unknown> = {}) => {
      const frame = { fields: [{ name: 'x', type: 'string' }, { name: 'n', type: 'number' }], rows: values.map((value, i) => [`n${i}`, value]) }
      return (buildEChartsOptions(requiredData(buildEChartsData(frame, { x: 'x', y: ['n'], series: null }, options)), 'bar', new Set(), options) as Record<string, any>).tooltip.valueFormatter.$format
    }
    expect(digits([0.004, 12])).toBe('number:3')
    expect(digits([0.004, 12], { decimals: 2 })).toBe('number:3')
    expect(digits([0.00042, 3.5])).toBe('number:5')
    expect(digits([0.00042])).toBe('number:5')
    expect(digits([12.345, 3.5])).toBe('number:2')
    expect(digits([12, 3.5])).toBe('number')
  })

  it('names clock times that the data sends as text, in the clock time of the data', () => {
    const zone = process.env.TZ
    process.env.TZ = 'America/New_York'
    try {
      expect(new Date('2026-12-01T00:00:00Z').getDate()).toBe(30)
      const rows = [['2026-12-01T00:00:00Z', 1], ['2026-12-01T15:42:11Z', 2], ['2026-12-02T00:00:00Z', 3]]
      const frame = { fields: [{ name: 'x', type: 'string' }, { name: 'n', type: 'number' }], rows }
      const options = { annotations: [{ x: '2026-12-01T15:42:11Z', label: 'Start' }] }
      const data = requiredData(buildEChartsData(frame, { x: 'x', y: ['n'], series: null }, options))
      const built = buildEChartsOptions(data, 'line', new Set(), options) as Record<string, any>
      const day = (date: string) => new Intl.DateTimeFormat(browserLocale(), { month: 'short', day: 'numeric', timeZone: 'UTC' }).format(new Date(date))
      const names = [`${day('2026-12-01')}, 00:00`, `${day('2026-12-01')}, 15:42`, `${day('2026-12-02')}, 00:00`]
      expect(built.dataset.source.map((row: unknown[]) => row[0])).toEqual(names)
      // The element reads no time from these texts, so no zone can change them.
      expect(built.xAxis.axisLabel.formatter).toBeUndefined()
      expect(built.tooltip.axisPointer).toBeUndefined()
      expect(built.series[0].markLine.data).toEqual([{ xAxis: names[1], name: 'Start' }])
      // The data keeps its own texts for the table and the event.
      expect(data.chart.labels[0]).toBe('2026-12-01T00:00:00Z')
      expect(echartsSelection(data, { label: names[0]!, datasetLabel: 'n', datasetIndex: 0, dataIndex: 0, value: 1 }, 'line')?.x).toBe('2026-12-01T00:00:00Z')
    }
    finally {
      if (zone === undefined)
        delete process.env.TZ
      else
        process.env.TZ = zone
    }
  })

  it('names months and years on a monthly axis, and days on any other', () => {
    const axis = (type: string, days: string[], options = {}) => {
      const months = { fields: [{ name: 'day', type }, { name: 'n', type: 'number' }], rows: days.map((day, i) => [day, i]) }
      const data = requiredData(buildEChartsData(months, { x: 'day', y: ['n'], series: null }, options))
      return JSON.parse(JSON.stringify(buildEChartsOptions(data, 'line')))
    }
    const month = { $format: 'time:{MMM} {yyyy}' }
    for (const result of [axis('string', ['2025-01', '2025-02']), axis('date', ['2025-01-01', '2025-02-01']), axis('date', ['2025-01-15', '2025-02-15'], { grain: 'month' })]) {
      expect(result.xAxis.axisLabel.formatter).toEqual(month)
      expect(result.tooltip.axisPointer.label.formatter).toEqual(month)
    }
    expect(axis('date', ['2025-01-01', '2025-02-01']).title.subtext).toBe(
      ['2025-01-01', '2025-02-01'].map(day => new Intl.DateTimeFormat(browserLocale(), { month: 'short', year: 'numeric' }).format(new Date(`${day}T00:00:00`))).join(' – '))
    expect(axis('date', ['2025-01-01', '2025-01-02']).xAxis.axisLabel.formatter).toEqual({ $format: 'time:{MMM} {d}' })
    expect(axis('string', ['2025-01', 'Other']).xAxis.axisLabel.formatter).toBeUndefined()
  })

  it('stacks smooth translucent ribbons and selects observed rows after gaps', () => {
    const data = mapped()
    const result = option('stacked_area')
    expect(result.series).toHaveLength(2)
    expect(result.series[0]).toMatchObject({ type: 'line', smooth: true, smoothMonotone: 'x', stack: 'total', areaStyle: { opacity: 0.35 }, connectNulls: false })
    expect(result.legend).toMatchObject({ show: true, bottom: 0, data: ['alpha', 'beta'] })
    expect(echartsSelection(data, { label: '', datasetLabel: '', datasetIndex: 1, dataIndex: 3, value: null }, 'stacked_area')).toEqual({ x: '2026-11-04', series: 'beta', value: '4.00' })
  })
  it.each([null, 'model'])('bounds very long daily ranges and maps fallback selections (series=%s)', (series) => {
    const rows = [['9999-12-31', 'alpha', '3.00', 3], ['0001-01-01', 'alpha', '1.00', 1], ['5000-01-01', 'alpha', '2.00', 2]]
    const data = requiredData(buildEChartsData({ ...frame, rows }, { ...fields, series }))
    for (const kind of ['line', 'area'] as const) {
      const result = JSON.parse(JSON.stringify(buildEChartsOptions(data, kind)))
      expect(result.dataset.source).toHaveLength(5)
      const x = data.xDimension
      expect(result.dataset.source.map((row: unknown[]) => row[x])).toEqual(['0001-01-01', '0001-01-02', '5000-01-01', '5000-01-02', '9999-12-31'])
      for (let index = 0; index < 5; index++) {
        const selection = echartsSelection(data, { label: '', datasetLabel: '', datasetIndex: 0, dataIndex: index, value: null }, kind)
        if (index % 2)
          expect(selection).toBeNull()
        else
          expect(selection).toMatchObject({ x: result.dataset.source[index][x], value: `${index / 2 + 1}.00` })
      }
      expect(data.dataset.source).toHaveLength(3)
    }
  })

  it('fills exactly 1,000 days but uses one marker per gap when the chart total exceeds the cap', () => {
    const input = (dates: string[]) => requiredData(buildEChartsData({ ...frame, rows: dates.map(date => [date, 'alpha', '1.00', 1]) }, fields))
    expect((buildEChartsOptions(input(['2020-01-01', '2022-09-28']), 'line').dataset as { source: unknown[] }).source).toHaveLength(1002)
    expect((buildEChartsOptions(input(['2020-01-01', '2021-05-16', '2022-09-30']), 'line').dataset as { source: unknown[] }).source).toHaveLength(5)
  })

  it.each(['UTC', 'America/New_York', 'Europe/Warsaw', 'Pacific/Kiritimati'])('keeps calendar days across DST and zone boundaries in %s', (zone) => {
    vi.stubEnv('TZ', zone)
    try {
      for (const dates of [['2026-03-07', '2026-03-10'], ['2026-10-31', '2026-11-03'], ['2026-03-28', '2026-03-31'], ['2026-10-24', '2026-10-27'], ['2026-12-30', '2027-01-02']]) {
        const data = requiredData(buildEChartsData({ ...frame, rows: dates.map(date => [date, 'alpha', '1.00', 1]) }, fields))
        const result = JSON.parse(JSON.stringify(buildEChartsOptions(data, 'area')))
        expect(result.dataset.source).toHaveLength(4)
        expect(result.dataset.source[0][0]).toBe(dates[0])
        expect(result.dataset.source[3][0]).toBe(dates[1])
        expect(Date.parse(result.dataset.source[2][0]) - Date.parse(result.dataset.source[1][0])).toBe(86400000)
        expect(echartsSelection(data, { label: '', datasetLabel: '', datasetIndex: 0, dataIndex: 3, value: null }, 'area')?.x).toBe(dates[1])
      }
    }
    finally {
      vi.unstubAllEnvs()
    }
  })

  it.each([null, 'model'])('keeps a single observed date without padding (series=%s)', (series) => {
    const data = requiredData(buildEChartsData({ ...frame, rows: [frame.rows[0]] }, { ...fields, series }))
    const result = JSON.parse(JSON.stringify(buildEChartsOptions(data, 'line')))
    expect(result.dataset.source).toHaveLength(1)
    expect(result.title.subtext).not.toContain(' – ')
    expect(echartsSelection(data, { label: '', datasetLabel: '', datasetIndex: 0, dataIndex: 0, value: null }, 'line')?.x).toBe('2026-11-01')
  })

  it.each(['line', 'area'] as const)('fills each missing daily %s coordinate without changing observed rows or exact events', (kind) => {
    const data = mapped()
    const result = JSON.parse(JSON.stringify(buildEChartsOptions(data, kind)))
    expect(result.dataset.source).toHaveLength(20)
    expect(result.dataset.source[1]).toEqual(['2026-11-02', null, null])
    expect(result.dataset.source[2]).toEqual(['2026-11-03', null, null])
    expect(result.dataset.source[3]).toEqual(['2026-11-04', null, 4])
    expect(result.series.every((series: { connectNulls: boolean }) => !series.connectNulls)).toBe(true)
    expect(data.dataset.source).toHaveLength(3)
    expect(chartTable(data.chart).rows).toHaveLength(3)
    const click = { label: 'formatted', datasetLabel: 'beta', datasetIndex: 1, dataIndex: 3, value: 4 }
    expect(echartsSelection(data, click, kind)).toEqual({ x: '2026-11-04', series: 'beta', value: '4.00' })
    expect(echartsSelection(data, { ...click, dataIndex: 1 }, kind)).toBeNull()
  })

  it('sorts daily plots across month boundaries and maps repeated dates and a non-first x back to observed rows', () => {
    const rows = [['2.50', '2026-03-02'], ['1.00', '2026-02-28'], ['3.00', '2026-03-02']]
    const data = requiredData(buildEChartsData({ fields: [{ name: 'y', type: 'decimal' }, { name: 'x', type: 'date' }], rows }, readChartFields({})))
    const result = JSON.parse(JSON.stringify(buildEChartsOptions(data, 'line')))
    expect(result.dataset.source).toEqual([[1, '2026-02-28'], [null, '2026-03-01'], [2.5, '2026-03-02'], [3, '2026-03-02']])
    expect(echartsSelection(data, { label: '', datasetLabel: '', datasetIndex: 0, dataIndex: 3, value: 3 }, 'line'))
      .toEqual({ x: '2026-03-02', series: 'y', value: '3.00' })
    expect(data.chart.labels).toEqual(rows.map(row => row[1]))
  })

  it.each(['bar', 'stacked_bar', 'doughnut'] as const)('does not add daily rows for %s', (kind) => {
    expect(buildEChartsOptions(mapped(), kind).dataset).toEqual(mapped().dataset)
  })

  it.each(['datetime', 'time'])('does not assume an interval for %s readings', (type) => {
    const rows = [['2026-01-01T12:05:00Z', 1], ['2026-02-01T19:20:00+02:00', 2]]
    const data = requiredData(buildEChartsData({ fields: [{ name: 'x', type }, { name: 'y', type: 'number' }], rows }, readChartFields({})))
    expect(buildEChartsOptions(data, 'area').dataset).toEqual(data.dataset)
  })

  it.each(['line', 'area'] as const)('shows sparse %s readings and only isolated symbols in dense series', (kind) => {
    const data = mapped()
    const sparse = JSON.parse(JSON.stringify(buildEChartsOptions(data, kind)))
    for (const series of sparse.series)
      expect(series).toMatchObject({ showSymbol: true, showAllSymbol: true, symbolSize: 6 })
    const rows = Array.from({ length: 64 }, (_, i) => [`2026-01-${String(i + 1).padStart(2, '0')}`, i < 60 || i === 62 ? i : null])
    // A category axis also supports explicit null neighbours without inferring a time interval.
    const dense = requiredData(buildEChartsData({ fields: [{ name: 'x', type: 'string' }, { name: 'y', type: 'number' }], rows }, readChartFields({})))
    const result = JSON.parse(JSON.stringify(buildEChartsOptions(dense, kind)))
    expect(result.series[0].data[30]).toEqual({ value: rows[30], symbolSize: 0 })
    expect(result.series[0].data[62]).toEqual({ value: rows[62], symbolSize: 6 })
    expect(result.series[0].data[0].symbolSize).toBe(0)
  })

  it('keeps room above the plot only for a text there, and below it only for the labels', () => {
    const names = requiredData(buildEChartsData({ fields: [{ name: 'x', type: 'string' }, { name: 'y', type: 'number' }], rows: [['a', 1], ['b', 2]] }, readChartFields({})))
    expect(buildEChartsOptions(names, 'bar').grid).toMatchObject({ top: 12, bottom: 28 })
    expect(buildEChartsOptions(names, 'bar', undefined, { currency: 'USD' }).grid).toMatchObject({ top: 12, bottom: 28 })
    const times = requiredData(buildEChartsData({ fields: [{ name: 'x', type: 'time' }, { name: 'y', type: 'number' }], rows: [['2026-01-01T00:00:00Z', 1], ['2026-01-01T06:00:00Z', 2]] }, readChartFields({})))
    expect(buildEChartsOptions(times, 'line').grid).toMatchObject({ top: 36, bottom: 44 })
  })

  it('retains seen legend keys, marks absent series unselected and keeps fixed plot bounds after filtering', () => {
    const seriesOrder = new Set<string>()
    const before = JSON.parse(JSON.stringify(buildEChartsOptions(mapped(), 'stacked_bar', seriesOrder)))
    const data = requiredData(buildEChartsData({ ...frame, rows: frame.rows.filter(row => row[1] === 'beta') }, fields))
    const after = JSON.parse(JSON.stringify(buildEChartsOptions(data, 'stacked_bar', seriesOrder)))
    expect(after.grid).toEqual(before.grid)
    expect(after.grid).toMatchObject({ left: 56, top: 36, bottom: 28, containLabel: false })
    expect(after.yAxis.axisLabel.width).toBe(44)
    expect(after.legend).toMatchObject({ show: true, data: ['alpha', 'beta'], selected: { alpha: false, beta: true } })
    expect(after.series[0]).toEqual({ name: 'alpha', type: 'bar', data: [] })
    expect(after.series[1]).toMatchObject({ name: 'beta', encode: { y: 1 } })
    expect(buildEChartsOptions(data, 'area').grid).toEqual(after.grid)
    expect(buildEChartsOptions(data, 'stacked_bar', seriesOrder)).toMatchObject({ legend: after.legend })
    expect(buildEChartsOptions(mapped(), 'stacked_bar', seriesOrder)).toMatchObject({ legend: { selected: { alpha: true, beta: true } } })
  })

  it('builds observed datetime bounds for 150,000 rows without spreading arguments', () => {
    const start = Date.parse('2026-01-01T00:00:00Z')
    const rows = Array.from({ length: 150_000 }, (_, i) => [new Date(start + i * 60_000).toISOString(), i])
    const data = requiredData(buildEChartsData({ fields: [{ name: 'x', type: 'datetime' }, { name: 'y', type: 'number' }], rows: rows.reverse() }, readChartFields({})))
    const result = buildEChartsOptions(data, 'bar')
    const format = new Intl.DateTimeFormat(undefined, { year: 'numeric', month: 'short', day: 'numeric' })
    expect(result.title).toMatchObject({ subtext: `${format.format(start)} \u2013 ${format.format(start + 149_999 * 60_000)}` })
    expect((result.dataset as { source: unknown[] }).source).toHaveLength(150_000)
  })

  it('shows locale date bounds from observed dates, including after filtering and with unsorted input', () => {
    const data = requiredData(buildEChartsData({ ...frame, rows: [...frame.rows].reverse() }, fields))
    const format = new Intl.DateTimeFormat(undefined, { year: 'numeric', month: 'short', day: 'numeric' })
    const first = format.format(new Date(2026, 10, 1))
    const last = format.format(new Date(2026, 10, 20))
    expect(buildEChartsOptions(data, 'area')).toMatchObject({ title: { subtext: `${first} – ${last}`, subtextStyle: { fontSize: 12 } } })
    const filtered = requiredData(buildEChartsData({ ...frame, rows: [frame.rows[0]] }, fields))
    expect(buildEChartsOptions(filtered, 'bar')).toMatchObject({ title: { subtext: first } })
    const empty = requiredData(buildEChartsData({ ...frame, rows: [] }, fields))
    expect(buildEChartsOptions(empty, 'area').title).toBeUndefined()
  })

  it('accepts exactly the prototype kinds and defaults to bar', () => {
    expect(readEChartsKind({})).toEqual({ kind: 'bar', error: null })
    for (const kind of ECHARTS_KINDS)
      expect(readEChartsKind({ kind })).toEqual({ kind, error: null })
    for (const kind of ['pie', 'radar', 5, {}, false])
      expect(readEChartsKind({ kind }).error).toMatchObject({ code: 'invalid_options', field: 'kind' })
  })

  it.each(['line', 'area'] as const)('draws %s gaps, hover points and restrained axes', (kind) => {
    const result = option(kind)
    expect(result.series[0]).toMatchObject({ type: 'line', showSymbol: true, showAllSymbol: true, connectNulls: false, lineStyle: { width: 2 }, emphasis: { scale: true }, encode: { x: 0, y: 1 } })
    expect(result.xAxis).toMatchObject({ splitLine: { show: false }, axisLabel: { rotate: 0, hideOverlap: true } })
    expect(result.yAxis.splitLine.show).toBe(true)
    expect(result.legend).toMatchObject({ bottom: 0, icon: 'circle' })
    expect(result.tooltip.trigger).toBe('axis')
    expect(result.textStyle).toBeUndefined()
    expect(result.aria).toBeUndefined()
  })

  it('uses translucent area fills with colours supplied by the element', () => {
    const result = option('area')
    expect(result.series[0].areaStyle).toEqual({ opacity: 0.28 })
    expect(option('line').series[0].areaStyle).toBeUndefined()
  })

  it('rounds the top of bars and stacks only stacked_bar', () => {
    expect(option('bar').series[0]).toMatchObject({ type: 'bar', itemStyle: { borderRadius: [4, 4, 0, 0] } })
    expect(option('bar').series[0].stack).toBeUndefined()
    expect(option('stacked_bar').series.map((s: { stack: string }) => s.stack)).toEqual(['total', 'total'])
  })

  it.each(['bar', 'stacked_bar'] as const)('keeps sparse time-axis %s bars readable', (kind) => {
    for (const series of option(kind).series)
      expect(series).toMatchObject({ barMinWidth: 4, barMaxWidth: 28 })
    for (const other of ['line', 'area', 'doughnut'] as const) {
      expect(option(other).series[0].barMinWidth).toBeUndefined()
      expect(option(other).series[0].barMaxWidth).toBeUndefined()
    }
  })

  it('uses dataset encodes for doughnut rings and the element slice palette', () => {
    const result = option('doughnut')
    expect(result.series[0]).toMatchObject({ type: 'pie', radius: ['25%', '48%'], encode: { itemName: 0, value: 1 } })
    expect(result.series[1]).toMatchObject({ radius: ['50%', '73%'], encode: { value: 2 } })
    expect(result.tooltip.trigger).toBe('item')
    expect(result.xAxis).toBeUndefined()
    expect(result.color).toBeUndefined()
    expect(result.series[0].colorBy).toBe('data')
  })

  it('draws the ring of one measure slim around the middle, for the total', () => {
    const data = requiredData(buildEChartsData(frame, { ...fields, y: fields.y.slice(0, 1), series: null }))
    expect(buildEChartsOptions(data, 'doughnut').series).toMatchObject([{ radius: ['66%', '92%'], center: ['50%', '50%'], itemStyle: { borderColor: { $themeColor: 'surface' }, borderWidth: 2 } }])
  })

  it('orders a doughnut and bars of severities, and no line', () => {
    const rows = [['low', 9], ['urgent', 2], ['high', 5]]
    const severities = { fields: [{ name: 'x', type: 'string' }, { name: 'y', type: 'number' }], rows }
    const doughnut = requiredData(buildEChartsData(severities, readChartFields({}), { kind: 'doughnut' }))
    expect(doughnut.chart.labels).toEqual(['urgent', 'high', 'low'])
    expect(doughnut.dataset.source.map(row => row[0])).toEqual(['urgent', 'high', 'low'])
    expect(echartsSelection(doughnut, { label: 'urgent', datasetLabel: 'y', datasetIndex: 0, dataIndex: 0, value: 2 }, 'doughnut')).toEqual({ x: 'urgent', series: 'y', value: 2 })
    expect(requiredData(buildEChartsData(severities, readChartFields({}), { kind: 'stacked_bar' })).chart.labels).toEqual(['urgent', 'high', 'low'])
    expect(requiredData(buildEChartsData(severities, readChartFields({}), { kind: 'line' })).chart.labels).toEqual(['low', 'urgent', 'high'])
    expect(requiredData(buildEChartsData(severities, readChartFields({}), { kind: 'line', order: ['high'] })).chart.labels).toEqual(['high', 'low', 'urgent'])
  })

  it('leaves repeated doughnut categories to ECharts without an explicit palette', () => {
    const data = requiredData(buildEChartsData(frame, { ...fields, series: null }))
    expect(buildEChartsOptions(data, 'doughnut').color).toBeUndefined()
  })

  it('keeps series indices when filters remove or reorder other series', () => {
    const seriesOrder = new Set<string>()
    const before = JSON.parse(JSON.stringify(buildEChartsOptions(mapped(), 'area', seriesOrder)))
    const filtered = requiredData(buildEChartsData({ ...frame, rows: frame.rows.filter(row => row[1] === 'beta').reverse() }, fields))
    const after = JSON.parse(JSON.stringify(buildEChartsOptions(filtered, 'area', seriesOrder)))
    expect(after.series.map((s: { name: string }) => s.name)).toEqual(before.series.map((s: { name: string }) => s.name))
    expect(after.series[0].data).toEqual([])
    expect(after.series[1].areaStyle).toEqual(before.series[1].areaStyle)
    expect(echartsSelection(filtered, { label: '', datasetLabel: 'beta', datasetIndex: 1, dataIndex: 0, value: 4 }, 'area', seriesOrder))
      .toEqual({ x: '2026-11-01', series: 'beta', value: '2.50' })
  })

  it.each(ECHARTS_KINDS.filter(kind => kind !== 'ring'))('retains first-seen series positions across filters and refreshes for %s', (kind) => {
    const haiku = 'claude-haiku-4-5'
    const sonnet = 'claude-sonnet-4-6'
    const keys = [haiku, sonnet]
    const seriesOrder = new Set<string>()
    const positions = (models: string[]) => {
      const data = requiredData(buildEChartsData({ ...frame, rows: models.map(model => ['2026-11-01', model, '2.50', 1]) }, fields))
      const result = JSON.parse(JSON.stringify(buildEChartsOptions(data, kind, seriesOrder)))
      expect(result.color).toBeUndefined()
      expect(JSON.stringify(result)).not.toContain('"color":')
      expect(result.series.map((s: { name: string }) => s.name)).toEqual([...seriesOrder])
      for (const s of result.series) {
        if (!models.includes(s.name))
          expect(s.data).toEqual([])
      }
      return Object.fromEntries(result.series.map((s: { name: string }, i: number) => [s.name, i]))
    }
    const together = positions(keys)
    expect(together).toEqual({ [haiku]: 0, [sonnet]: 1 })
    for (const models of [[...keys].reverse(), [haiku], [sonnet], [], [sonnet, haiku]])
      expect(positions(models)).toEqual(together)
    expect(positions([sonnet, 'new'])).toEqual({ ...together, new: 2 })
    // A fresh tile starts with the order it sees first.
    const fresh = requiredData(buildEChartsData({ ...frame, rows: [...keys].reverse().map(model => ['2026-11-01', model, '2.50', 1]) }, fields))
    expect(buildEChartsOptions(fresh, 'bar')).toMatchObject({ series: [
      { name: sonnet },
      { name: haiku },
    ] })
  })

  it('recovers exact click values by indices, with the element detail as fallback', () => {
    expect(echartsSelection(mapped(), { label: 'Nov 1', datasetLabel: 'formatted series', datasetIndex: 0, dataIndex: 0, value: 12345678901234567000 }))
      .toEqual({ x: '2026-11-01', series: 'alpha', value: '12345678901234567890.12' })
    expect(echartsSelection(mapped(), { label: 'other', datasetLabel: 'other', datasetIndex: 9, dataIndex: 9, value: 7 }))
      .toEqual({ x: 'other', series: 'other', value: 7 })
  })
})

describe('ring data', () => {
  const input = (value: unknown, total: unknown) => ({ fields: [{ name: 'active', type: 'decimal' }, { name: 'licensed', type: 'number' }], rows: [[value, total]] })
  const fields = { value: 'active', total: 'licensed' }
  it.each([{ value: ['active'], total: 'licensed' }, { value: 'active', total: ['licensed'] }, { value: ['active'], total: ['licensed'] }])('accepts singleton mappings to different field names: %j', (mapping) => {
    expect(buildRingData(input(40, 100), mapping)).toMatchObject({ error: null, data: { value: 40, total: 100 } })
  })
  it.each([[0, 480, '0%'], [1, 480, '<1%'], ['384', 480, '80%'], [479, 480, '>99%'], [480, 480, '100%']])('formats %s of %s and keeps the remainder neutral', (value, total, percentage) => {
    vi.stubGlobal('navigator', { language: 'en-US' })
    const result = buildRingData(input(value, total), fields)
    vi.unstubAllGlobals()
    expect(result.error).toBeNull()
    expect(result.data?.percentage).toBe(percentage)
    if (!result.data)
      throw new Error('Expected valid ring data')
    const option = JSON.parse(JSON.stringify(buildRingOptions(result.data, 'active')))
    expect(option.legend.show).toBe(false)
    expect(option.series[0].data[0]).toMatchObject({ name: 'active', itemStyle: { color: { $seriesColor: {} } } })
    expect(option.series[0].data[1]).toEqual({ value: Number(total) - Number(value), silent: true, tooltip: { show: false }, emphasis: { disabled: true }, itemStyle: { color: { $themeColor: 'border' } } })
  })
  it.each([[1, 0], [-1, 10], [11, 10], [null, 10], ['NaN', 10], [1, Infinity]])('rejects invalid value/total %j/%j before ready', (value, total) => {
    expect(validateECharts(input(value, total), { fields, options: { kind: 'ring' } } as unknown as TileConfig)?.code).toBe('format_mismatch')
  })
  it('requires exactly one row and numeric fields and formats numbers for the viewer', () => {
    const data = input('1234.50', 2000)
    expect(buildRingData({ ...data, rows: [...data.rows, ...data.rows] }, fields).error?.code).toBe('format_mismatch')
    expect(buildRingData(data, { value: 'missing' }).error?.field).toBe('missing')
    vi.stubGlobal('navigator', { language: 'de-DE' })
    try {
      expect(buildRingData(data, fields).data).toMatchObject({ valueText: '1.234,50', totalText: '2.000', percentage: '62\u00a0%' })
    }
    finally { vi.unstubAllGlobals() }
  })
})

describe('an open period in ECharts', () => {
  const input = { fields: [{ name: 'x', type: 'date' }, { name: 'web', type: 'number' }, { name: 'store', type: 'number' }], rows: [['2026-10-01', 5, 2], ['2026-11-01', 8, 3], ['2026-12-01', 3, null]] }
  const draw = (kind: typeof ECHARTS_KINDS[number], names = ['web', 'store'], options = {}, rows: unknown[][] = input.rows) => {
    const data = requiredData(buildEChartsData({ ...input, rows }, { x: 'x', y: names, series: null }, { kind, grain: 'month' }))
    const open = findOpenPeriod(data.chart, {}, new Map(), { now: new Date('2026-12-15T00:00:00Z'), locale: 'en' })
    const order = new Set<string>()
    const option = buildEChartsOptions(data, kind, order, options)
    return { data, open, order, option: drawOpenPeriod(option, data, kind, open, () => 'rgb(185, 52, 31)', 'rgb(255, 255, 255)') as { series: Array<Record<string, any>> } }
  }

  it.each(['line', 'area'] as const)('ends a %s before the open period, which is a hollow point', (kind) => {
    const { option, data, open, order } = draw(kind, ['web', 'store'], { annotations: [{ x: '2026-11-01', label: 'Launch' }] })
    const [web, store, tail, ...rest] = option.series
    expect(rest).toEqual([])
    expect(web?.data.map((row: { value: unknown[] }) => row.value[0])).toEqual(['2026-10-01', '2026-11-01'])
    // No line goes to the open point. The mark of the author stays.
    expect(web?.markLine.data).toEqual([{ xAxis: '2026-11-01', name: 'Launch' }])
    // The last reading of this series is older, so its line is closed.
    expect(store?.data).toBeUndefined()
    expect(tail).toMatchObject({ name: 'web', type: 'line', data: [['2026-12-01', 3, null]], itemStyle: { color: 'rgb(255, 255, 255)', borderColor: 'rgb(185, 52, 31)' } })
    expect(echartsSelection(data, { label: '', datasetLabel: 'web', datasetIndex: 2, dataIndex: 0, value: 3 }, kind, order, open)).toEqual({ x: '2026-12-01', series: 'web', value: 3 })
  })

  it('draws the last bar with a light fill and an outline', () => {
    const { option } = draw('bar')
    expect(option.series).toHaveLength(2)
    expect(option.series[0]?.data.map((item: { itemStyle?: object }) => item.itemStyle)).toEqual([undefined, undefined, { color: expect.any(String), borderColor: 'rgb(185, 52, 31)', borderWidth: 1.5 }])
    expect(option.series[1]?.data).toBeUndefined()
  })

  it('opens a line in the middle of the axis, beside a longer earlier one', () => {
    const { option } = draw('line', ['store', 'web'], {}, [['2026-11-01', 8, 3], ['2026-12-01', 3, 4], ['2027-01-01', null, 6]])
    expect(option.series).toHaveLength(3)
    expect(option.series[1]?.data).toHaveLength(1)
    expect(option.series[2]).toMatchObject({ name: 'web', data: [['2026-12-01', 3, 4]] })
  })

  it('takes only steps that the labels of the chart element can show', () => {
    const rows = ['2026-10', '2026-11', '2026-12'].map((month, i) => [month, [1_600_000, 900_000, 300_000][i]])
    const data = requiredData(buildEChartsData({ fields: [{ name: 'month', type: 'string' }, { name: 'n', type: 'number' }], rows }, { x: 'month', y: ['n'], series: null }))
    const open = findOpenPeriod(data.chart, {}, new Map(), { now: new Date('2026-12-16T12:00:00Z'), locale: 'en-US' })
    const option = drawOpenPeriod(buildEChartsOptions(data, 'line'), data, 'line', open, () => '#123456', '#fff')
    const { yAxis } = labelOpenPeriod(option, data, 'line', open, { width: 600, height: 320 }, 'M', text => text.length * 6) as { yAxis: { interval: number, max: number } }
    const element = new Intl.NumberFormat('en-US', { notation: 'compact', maximumFractionDigits: 1 })
    const texts = Array.from({ length: yAxis.max / yAxis.interval + 1 }, (_, i) => element.format(i * yAxis.interval))
    expect(texts).toEqual(['0', '500K', '1M', '1.5M', '2M'])
  })

  it('writes its text at the point, with a fixed value axis', () => {
    const { option, data, open } = draw('line', ['web'])
    const size = { width: 348, height: 220 }
    const labelled = labelOpenPeriod(option, data, 'line', open, size, 'M', text => text.length * 6) as { series: Array<Record<string, any>>, yAxis: Record<string, unknown> }
    expect(labelled.yAxis).toMatchObject({ min: 0, max: 8, interval: 2 })
    expect(labelled.series[1]?.label).toMatchObject({ show: true, formatter: 'Dec so far', position: 'inside', color: 'M' })
    // The point stands at the right edge, so the text moves in by half of its width.
    expect(labelled.series[1]?.label.offset[0]).toBeLessThan(-25)
    expect(labelOpenPeriod(option, data, 'line', open, { width: 0, height: 0 }, 'M', text => text.length * 6)).toBeNull()
    expect(labelOpenPeriod(option, data, 'bar', open, size, 'M', text => text.length * 6)).toBeNull()
  })

  it('leaves ribbons as they are, and needs an open period', () => {
    expect(draw('stacked_area').option.series.every(series => series.markLine === undefined && series.data === undefined)).toBe(true)
  })
})
