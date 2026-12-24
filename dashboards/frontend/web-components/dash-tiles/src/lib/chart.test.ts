// SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
import { describe, expect, it } from 'vitest'
import { buildChartData, buildChartOptions, chartTable, chartTotal, createColorSlots, DEFAULT_CHART_PALETTE, densePlotMinimum, exactValue, plotData, readChartFields, readChartKind, seriesName, xValue } from './chart.ts'

it('totals exact decimals without float rounding and retains unknown cells', () => {
  expect(chartTotal(['12345678901234567890.10', '0.20'])).toBe('12345678901234567890.30')
  expect(chartTotal([-1.25, '0.20'])).toBe('-1.05')
  expect(chartTotal([7220.2300000000005, 0.1 + 0.2])).toBe('7220.53')
  expect(chartTotal([0, 0])).toBe('0')
  expect(chartTotal([1, null])).toBeNull()
  expect(chartTotal([])).toBeNull()
})

const colors = { text: 'T', muted: 'M', grid: 'G', surface: 'S', palette: DEFAULT_CHART_PALETTE, fills: DEFAULT_CHART_PALETTE.map(() => 'rgba(170, 68, 153, 0.16)') }

const byDay = {
  schema: 'kickside.dashboard_frame',
  fields: [
    { name: 'day', type: 'date', nullable: false },
    { name: 'model', type: 'string', nullable: false },
    { name: 'tokens', type: 'number', nullable: false },
  ],
  rows: [
    ['2026-06-10', 'claude-haiku-4-5', 2253],
    ['2026-06-10', 'claude-sonnet-4-6', 246351],
    ['2026-06-11', 'claude-sonnet-4-6', 61350],
    ['2026-06-16', 'claude-haiku-4-5', 5281],
    ['2026-06-16', 'claude-sonnet-4-6', 32205],
    ['2026-07-16', 'claude-haiku-4-5', 1315],
    ['2026-07-16', 'claude-sonnet-4-6', 32205],
    ['2026-08-31', 'claude-haiku-4-5', 6989],
    ['2026-08-31', 'claude-sonnet-4-6', 162186],
  ],
}

const byMonth = {
  schema: 'kickside.dashboard_frame',
  fields: [
    { name: 'month', type: 'string', nullable: false },
    { name: 'sessions', type: 'number', nullable: false },
  ],
  rows: [['2026-06', 8], ['2026-07', 2], ['2026-08', 4]],
}

describe('densePlotMinimum', () => {
  it('gives a short series room for its labels and keeps 500 px for a long one', () => {
    expect(densePlotMinimum(14, 366)).toBe(336)
    expect(densePlotMinimum(14, 399)).toBe(336)
    expect(densePlotMinimum(14, 400)).toBe(392)
    expect(densePlotMinimum(90, 366)).toBe(500)
    expect(densePlotMinimum(2, 366)).toBe(200)
    expect(densePlotMinimum(12)).toBe(336)
    expect(densePlotMinimum(90)).toBe(500)
    expect(densePlotMinimum(0)).toBe(0)
    expect(densePlotMinimum(1)).toBe(200)
    expect(densePlotMinimum(2)).toBe(200)
  })
})

describe('readChartFields', () => {
  it('reads x, y and series', () => {
    expect(readChartFields({ x: 'day', series: 'model', y: ['tokens'] })).toEqual({ x: 'day', y: ['tokens'], series: 'model' })
  })

  it('accepts y as a single name and defaults the names', () => {
    expect(readChartFields({ x: 'month', y: 'sessions' })).toEqual({ x: 'month', y: ['sessions'], series: null })
    expect(readChartFields({})).toEqual({ x: 'x', y: ['y'], series: null })
  })
})

describe('readChartKind', () => {
  it('defaults to bar and accepts the supported kinds', () => {
    expect(readChartKind({}).kind).toBe('bar')
    expect(readChartKind({ kind: 'line' })).toEqual({ kind: 'line', error: null })
    expect(readChartKind({ kind: 'doughnut' }).kind).toBe('doughnut')
  })

  it('reports an unsupported kind', () => {
    expect(readChartKind({ kind: 'scatter' }).error?.code).toBe('invalid_options')
    expect(readChartKind({ kind: 5 }).error?.code).toBe('invalid_options')
  })
})

describe('buildChartData with a series field', () => {
  const { chart, error } = buildChartData(byDay, { x: 'day', y: ['tokens'], series: 'model' })

  it('has the five distinct days as labels, in order', () => {
    expect(error).toBeNull()
    expect(chart?.labels).toEqual(['2026-06-10', '2026-06-11', '2026-06-16', '2026-07-16', '2026-08-31'])
  })

  it('has one dataset per series value, in the order they appear', () => {
    expect(chart?.datasets.map(d => d.label)).toEqual(['claude-haiku-4-5', 'claude-sonnet-4-6'])
  })

  it('leaves a missing point as a gap and never as 0', () => {
    expect(chart?.datasets[0]?.data).toEqual([2253, null, 5281, 1315, 6989])
    expect(chart?.datasets[1]?.data).toEqual([246351, 61350, 32205, 32205, 162186])
  })

  it('names the datasets with the y field when there are several', () => {
    const wide = buildChartData(
      { fields: [{ name: 'd', type: 'string' }, { name: 's', type: 'string' }, { name: 'a', type: 'number' }, { name: 'b', type: 'number' }], rows: [['1', 'p', 1, 2]] },
      { x: 'd', y: ['a', 'b'], series: 's' },
    )
    expect(wide.chart?.datasets.map(d => d.label)).toEqual(['p (a)', 'p (b)'])
  })
})

describe('buildChartData without a series field', () => {
  it('shows a field name with underscores in words, and keeps it for the event', () => {
    const data = { fields: [{ name: 'x', type: 'string' }, { name: 'this_month', type: 'number' }, { name: 'amount', type: 'number' }], rows: [['a', 1, 2]] }
    const { chart } = buildChartData(data, { x: 'x', y: ['this_month', 'amount'], series: null })
    expect(chart?.datasets.map(d => d.label)).toEqual(['This month', 'amount'])
    expect(chart?.datasets.map(d => seriesName(chart, d.label))).toEqual(['this_month', 'amount'])
    const same = buildChartData({ fields: [{ name: 'x', type: 'string' }, { name: 'a_b', type: 'number' }, { name: 'a__b', type: 'number' }], rows: [] }, { x: 'x', y: ['a_b', 'a__b'], series: null })
    expect(same.chart?.datasets.map(d => d.label)).toEqual(['a_b', 'a__b'])
  })

  it('has one dataset per y field', () => {
    const { chart } = buildChartData(byMonth, { x: 'month', y: ['sessions'], series: null })
    expect(chart).toEqual({
      labels: ['2026-06', '2026-07', '2026-08'],
      datasets: [{ key: '[null,"sessions"]', label: 'sessions', data: [8, 2, 4], exact: [8, 2, 4] }],
    })
  })

  it('supports two y fields', () => {
    const data = { fields: [{ name: 'm', type: 'string' }, { name: 'a', type: 'number' }, { name: 'b', type: 'number' }], rows: [['x', 1, 2], ['y', 3, null]] }
    const { chart } = buildChartData(data, { x: 'm', y: ['a', 'b'], series: null })
    expect(chart?.datasets).toEqual([{ key: '[null,"a"]', label: 'a', data: [1, 3], exact: [1, 3] }, { key: '[null,"b"]', label: 'b', data: [2, null], exact: [2, null] }])
  })

  it('parses decimal strings and turns other values into gaps', () => {
    const data = { fields: [{ name: 'm', type: 'string' }, { name: 'a', type: 'decimal' }], rows: [['x', '1.5'], ['y', 'abc'], ['z', null]] }
    const { chart } = buildChartData(data, { x: 'm', y: ['a'], series: null })
    expect(chart?.datasets[0]?.data).toEqual([1.5, null, null])
  })

  it('lets the later row win for a repeated x', () => {
    const data = { fields: [{ name: 'm', type: 'string' }, { name: 'a', type: 'number' }], rows: [['x', 1], ['x', 5]] }
    expect(buildChartData(data, { x: 'm', y: ['a'], series: null }).chart?.datasets[0]?.data).toEqual([5])
  })

  it('gives empty labels and one empty dataset for a frame with no rows', () => {
    const data = { fields: [{ name: 'm', type: 'string' }, { name: 'a', type: 'number' }], rows: [] }
    expect(buildChartData(data, { x: 'm', y: ['a'], series: null }).chart).toEqual({ labels: [], datasets: [{ key: '[null,"a"]', label: 'a', data: [], exact: [] }] })
  })
})

describe('buildChartData errors', () => {
  it('reports a missing x, y or series field', () => {
    expect(buildChartData(byMonth, { x: 'nope', y: ['sessions'], series: null }).error).toMatchObject({ code: 'format_mismatch', field: 'nope' })
    expect(buildChartData(byMonth, { x: 'month', y: ['nope'], series: null }).error).toMatchObject({ field: 'nope' })
    expect(buildChartData(byMonth, { x: 'month', y: ['sessions'], series: 'nope' }).error).toMatchObject({ field: 'nope' })
  })

  it('reports data that is not a frame', () => {
    expect(buildChartData({ text: 'x' }, { x: 'x', y: ['y'], series: null }).error?.code).toBe('format_mismatch')
  })
})

describe('chartTable and buildChartOptions', () => {
  it('lists one row per label with one value per dataset', () => {
    const { chart } = buildChartData(byDay, { x: 'day', y: ['tokens'], series: 'model' })
    const table = chartTable(chart as NonNullable<typeof chart>)
    expect(table.head).toEqual(['claude-haiku-4-5', 'claude-sonnet-4-6'])
    expect(table.rows[1]).toEqual({ label: '2026-06-11', values: [null, 61350] })
  })

  it('shows the legend for several datasets and for round charts only', () => {
    const legend = (o: Record<string, unknown>) => (o.plugins as Record<string, { display?: boolean }>).legend?.display
    expect(legend(buildChartOptions('bar', 1, colors))).toBe(false)
    expect(legend(buildChartOptions('bar', 2, colors))).toBe(true)
    expect(legend(buildChartOptions('doughnut', 1, colors))).toBe(true)
  })

  it('turns the animation off, so that a resize is never held back for a draw that does not come', () => {
    for (const kind of ['bar', 'line', 'pie', 'doughnut'] as const) {
      for (const size of ['compact', 'medium', 'expanded'] as const)
        expect(buildChartOptions(kind, 1, colors, size).animation).toBe(false)
    }
  })

  it('moves the legend with the size class: below in a narrow tile, above in a wider one', () => {
    const position = (o: Record<string, unknown>) => (o.plugins as Record<string, { position?: string }>).legend?.position
    expect(position(buildChartOptions('bar', 2, colors))).toBe('bottom')
    expect(position(buildChartOptions('bar', 2, colors, 'compact'))).toBe('bottom')
    expect(position(buildChartOptions('bar', 2, colors, 'medium'))).toBe('top')
    expect(position(buildChartOptions('bar', 2, colors, 'expanded'))).toBe('top')
  })

  it('sets axes for bar and line only, with the given colours', () => {
    const bar = buildChartOptions('bar', 1, colors) as { scales: { x: { ticks: { color: string }, grid: { display: boolean } } } }
    expect(bar.scales.x.ticks.color).toBe('M')
    expect(bar.scales.x.grid.display).toBe(false)
    expect(buildChartOptions('pie', 1, colors).scales).toBeUndefined()
  })
})

describe('empty cells in a chart (data point contract section 5.1)', () => {
  it('leaves a gap for an empty y, never 0', () => {
    const data = { fields: [{ name: 'm', type: 'string' }, { name: 'v', type: 'number' }], rows: [['a', 1], ['b', null], ['c', 3]] }
    const { chart } = buildChartData(data, { x: 'm', y: ['v'], series: null })
    expect(chart?.datasets[0]?.data).toEqual([1, null, 3])
  })

  it('labels an empty x and an empty series with Not set, never with an empty text', () => {
    const data = { fields: [{ name: 'm', type: 'string' }, { name: 's', type: 'string' }, { name: 'v', type: 'number' }], rows: [[null, null, 1], ['b', 'x', 2]] }
    const { chart } = buildChartData(data, { x: 'm', y: ['v'], series: 's' })
    expect(chart?.labels).toEqual(['Not set', 'b'])
    expect(chart?.datasets.map(d => d.label)).toEqual(['Not set', 'x'])
  })

  it('names an empty group after its field, when the field has a name to read', () => {
    const data = { fields: [{ name: 'region', type: 'string' }, { name: 'sales_channel', type: 'string' }, { name: 'v', type: 'number' }], rows: [[null, '', 1], ['', null, 2]] }
    const { chart } = buildChartData(data, { x: 'region', y: ['v'], series: 'sales_channel' })
    expect(chart?.labels).toEqual(['No region', 'No region (blank)'])
    expect(chart?.datasets.map(d => d.label)).toEqual(['No sales channel (blank)', 'No sales channel'])
    expect(xValue(chart!, 'No region (blank)')).toBe('')
  })

  it('shows an empty text as Not set too, and selects the value of the data', () => {
    const data = { fields: [{ name: 'm', type: 'string' }, { name: 's', type: 'string' }, { name: 'v', type: 'number' }], rows: [['', '', 1], ['b', 'x', 2]] }
    const { chart } = buildChartData(data, { x: 'm', y: ['v'], series: 's' })
    expect(chart?.labels).toEqual(['Not set', 'b'])
    expect(chart?.datasets.map(d => d.label)).toEqual(['Not set', 'x'])
    expect(xValue(chart!, 'Not set')).toBe('')
    expect(xValue(chart!, 'b')).toBe('b')
    expect(seriesName(chart!, 'Not set')).toBe('')
  })

  it('keeps an empty text and a missing value apart when a column has both', () => {
    const data = { fields: [{ name: 'm', type: 'string' }, { name: 'v', type: 'number' }], rows: [['', 1], [null, 2]] }
    const { chart } = buildChartData(data, { x: 'm', y: ['v'], series: null })
    expect(chart?.labels).toEqual(['Not set (blank)', 'Not set'])
    expect(chart?.datasets[0]?.data).toEqual([1, 2])
  })
})

describe('a decimal keeps its exact text outside the plot', () => {
  const data = { fields: [{ name: 'm', type: 'string' }, { name: 'a', type: 'decimal' }], rows: [['big', '12345678901234567890'], ['small', '-0.10']] }
  const { chart } = buildChartData(data, { x: 'm', y: ['a'], series: null })

  it('plots a float and keeps the cell beside it', () => {
    expect(chart?.datasets[0]?.data).toEqual([Number('12345678901234567890'), -0.1])
    expect(chart?.datasets[0]?.exact).toEqual(['12345678901234567890', '-0.10'])
  })

  it('sends only the plotting numbers to the chart', () => {
    expect(JSON.stringify(plotData(chart as NonNullable<typeof chart>, 'bar', colors))).not.toContain('exact')
  })

  it('shows the exact text in the text alternative', () => {
    expect(chartTable(chart as NonNullable<typeof chart>).rows.map(r => r.values[0])).toEqual(['12345678901234567890', '-0.10'])
  })

  it('emits the exact cell for a click, and the plotted value when it knows no cell', () => {
    expect(exactValue(chart as NonNullable<typeof chart>, 'big', 'a', Number('12345678901234567890'))).toBe('12345678901234567890')
    expect(exactValue(chart as NonNullable<typeof chart>, 'nope', 'a', 7)).toBe(7)
  })
})

describe('chart colours and JSON presets', () => {
  function requiredChart(result: ReturnType<typeof buildChartData>) {
    if (!result.chart)
      throw new Error('Expected a valid chart fixture')
    return result.chart
  }
  const grouped = requiredChart(buildChartData(byDay, { x: 'day', y: ['tokens'], series: 'model' }))
  const single = requiredChart(buildChartData(byMonth, { x: 'month', y: ['sessions'], series: null }))

  it('keeps series colours through filtering, reordering, restoration and a theme change', () => {
    const slot = createColorSlots()
    const initial = plotData(grouped, 'bar', colors, slot)
    const filtered = requiredChart(buildChartData({ ...byDay, rows: byDay.rows.filter(row => row[1] === 'claude-sonnet-4-6') }, { x: 'day', y: ['tokens'], series: 'model' }))
    expect(plotData(filtered, 'bar', colors, slot).datasets[0].backgroundColor).toBe(initial.datasets[1].backgroundColor)
    expect(plotData({ ...grouped, datasets: [...grouped.datasets].reverse() }, 'bar', colors, slot).datasets.map(d => d.backgroundColor)).toEqual(initial.datasets.map(d => d.backgroundColor).reverse())
    expect(plotData(grouped, 'bar', colors, slot)).toEqual(initial)
    expect(plotData(filtered, 'bar', { ...colors, palette: ['new-1', 'new-2'] }, slot).datasets[0].borderColor).toBe('new-2')
  })

  it('uses explicit per-slice colours and preserves slice identity when filtering', () => {
    for (const kind of ['doughnut', 'pie', 'polarArea'] as const) {
      const slot = createColorSlots()
      const initial = plotData(single, kind, colors, slot)
      const palette = kind === 'polarArea' ? colors.fills : colors.palette
      expect(initial.datasets[0].backgroundColor).toEqual(palette.slice(0, 3))
      const filtered = { labels: [single.labels[2]], datasets: single.datasets.map(d => ({ ...d, data: [d.data[2]], exact: [d.exact[2]] })) }
      expect(plotData(filtered, kind, colors, slot).datasets[0].backgroundColor).toEqual([palette[2]])
      expect(initial.datasets[0].borderColor).toBe('S')
    }
  })

  it('sets a 2px line that never goes past its points, hidden points with usable hover/click targets, and single-series fill only', () => {
    expect(plotData(single, 'line', colors).datasets[0]).toMatchObject({ borderWidth: 2, pointRadius: [0, 0, 0], pointHoverRadius: 4, pointHitRadius: 10, cubicInterpolationMode: 'monotone', fill: true, backgroundColor: colors.fills[0], borderColor: colors.palette[0] })
    for (const dataset of plotData(grouped, 'line', colors).datasets) {
      expect(dataset.fill).toBe(false)
      expect(dataset.backgroundColor).toBe(dataset.borderColor)
    }
  })

  it.each([
    { data: [null, 42, null], radii: [0, 3, 0] },
    { data: [42], radii: [3] },
    { data: [0], radii: [3] },
    { data: [42, null, 7], radii: [3, 0, 3] },
    { data: [1, 2, null, 3, 4], radii: [0, 0, 0, 0, 0] },
    { data: [null, 1, 2, null], radii: [0, 0, 0, 0] },
    { data: [null, null], radii: [0, 0] },
    { data: [], radii: [] },
  ])('shows only isolated line values in $data', ({ data, radii }) => {
    const chart = {
      labels: data.map((_, i) => String(i)),
      datasets: [{ key: 'sparse', label: 'Sparse', data, exact: data }],
    }
    const plotted = plotData(chart, 'line', colors)
    expect(plotted.datasets[0].data).toEqual(data)
    expect(plotted.datasets[0].pointRadius).toEqual(radii)
    expect(JSON.parse(JSON.stringify(plotted))).toEqual(plotted)
  })

  it.each(['radar', 'polarArea'] as const)('uses translucent fills for overlapping %s datasets', (kind) => {
    const overlapColors = { ...colors, fills: ['rgba(170, 68, 153, 0.16)', 'rgba(136, 204, 238, 0.16)', 'rgba(51, 34, 136, 0.16)'] }
    const chart = {
      labels: ['A', 'B', 'C'],
      datasets: [
        { key: 'inner', label: 'Inner', data: [2, 2, 2], exact: [2, 2, 2] },
        { key: 'outer', label: 'Outer', data: [8, 8, 8], exact: [8, 8, 8] },
      ],
    }
    const plotted = plotData(chart, kind, overlapColors)
    expect(plotted.datasets.map(d => d.backgroundColor)).toEqual(kind === 'radar'
      ? overlapColors.fills.slice(0, 2)
      : [overlapColors.fills, overlapColors.fills])
    expect(plotted.datasets.map(d => d.borderColor)).toEqual(kind === 'radar'
      ? colors.palette.slice(0, 2)
      : [colors.surface, colors.surface])
    expect(JSON.parse(JSON.stringify(plotted))).toEqual(plotted)
  })

  it('rounds bars, caps thickness and uses a 72% doughnut cutout with card separators', () => {
    expect(plotData(single, 'bar', colors).datasets[0]).toMatchObject({ borderRadius: 4, maxBarThickness: 32 })
    expect(buildChartOptions('doughnut', 1, colors).cutout).toBe('72%')
    expect(plotData(single, 'doughnut', colors).datasets[0]).toMatchObject({ borderColor: colors.surface, borderWidth: 2 })
  })

  it('sets thin horizontal grid lines, unrotated auto-skip labels, circle legends and themed tooltips', () => {
    expect(buildChartOptions('line', 2, { ...colors, gridLine: 'L' })).toMatchObject({
      animation: false,
      scales: {
        x: { grid: { display: false }, ticks: { minRotation: 0, maxRotation: 0, autoSkip: true } },
        y: { grid: { color: 'L', lineWidth: 1 }, border: { display: false } },
      },
      plugins: {
        legend: { labels: { usePointStyle: true, pointStyle: 'circle' } },
        tooltip: { backgroundColor: 'S', titleColor: 'T', bodyColor: 'T', borderColor: 'G', padding: 12, cornerRadius: 8 },
      },
    })
  })

  it('passes only JSON values, without exact cells or internal series keys', () => {
    for (const kind of ['line', 'bar', 'doughnut', 'pie', 'polarArea', 'radar'] as const) {
      const data = plotData(grouped, kind, colors)
      const options = buildChartOptions(kind, 2, colors)
      expect(JSON.parse(JSON.stringify({ data, options }))).toEqual({ data, options })
      expect(data.datasets[0]).not.toHaveProperty('key')
      expect(data.datasets[0]).not.toHaveProperty('exact')
    }
  })
})
