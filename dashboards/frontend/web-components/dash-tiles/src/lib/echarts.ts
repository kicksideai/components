// SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
import type { TileConfig, TileError } from '@kickside/dashboards-tile-helper'
import { orderCategories } from './severity.ts'
import { buildChartData, measureLabels, readChartFields, xValue } from './chart.ts'
import type { ChartData, ChartFields } from './chart.ts'
import { asNumber, asNumericCell, asText, dimensionNames, fieldIndex, mismatch, readFrame } from './frame.ts'
import { browserLocale } from './format.ts'
import { largest, smallest } from './extent.ts'
import { axisKind, axisLabels, isMonthly } from './axis-labels.ts'
import { axisNumberFormat, readNumberStyle, showNumber } from './number-style.ts'
import type { NumberStyle } from './number-style.ts'
import { COMPARED_LINE, openFill } from './compare.ts'
import type { QuietTone } from './compare.ts'
import type { OpenPeriod } from './open-period.ts'
import { plotScale, writesSteps } from './currency-axis.ts'
import { placeOpenLabel } from './open-label.ts'

/** The most width of a bar, in px. A few bars in a wide card stay bars and do not become blocks. */
export const BAR_MAX = 48
/** The label of a month in the date names of the chart element. */
const MONTH_FORMAT = 'time:{MMM} {yyyy}'
/** The width of the two lines of a clock time, "Dec 15," and "15:42", in px. */
const CLOCK_WIDTH = 52

export const ECHARTS_KINDS = ['line', 'area', 'bar', 'stacked_bar', 'doughnut', 'stacked_area', 'ring'] as const
export type EChartsKind = typeof ECHARTS_KINDS[number]

/** ECharts fallback colours. CSS chart and theme tokens take precedence. */
export const DEFAULT_ECHARTS_PALETTE = ['#2563EB', '#0D9488', '#7C3AED', '#DB2777', '#0891B2', '#65A30D', '#9333EA', '#D55E00'] as const

export interface EChartsData {
  chart: ChartData
  dataset: { dimensions: string[], source: unknown[][], sourceHeader: false }
  xDimension: number
  yDimensions: number[]
  timeAxis: boolean
  timeFormat: 'date' | 'datetime' | null
  missing: 'gap' | 'zero' | 'observed'
  grain: 'day' | 'week' | 'month'
}

export function readEChartsKind(options: Record<string, unknown>): { kind: EChartsKind, error: TileError | null } {
  const raw = options.kind
  if (raw === undefined || raw === null || raw === '')
    return { kind: 'bar', error: null }
  if (typeof raw === 'string' && (ECHARTS_KINDS as readonly string[]).includes(raw))
    return { kind: raw as EChartsKind, error: null }
  return { kind: 'bar', error: { code: 'invalid_options', field: 'kind', message: `The chart kind "${String(raw)}" is not supported.` } }
}

/** The kinds that put severities in their order. A line shows a course, so it keeps the order of the data. */
const SEVERITY_KINDS: ReadonlySet<EChartsKind> = new Set(['bar', 'stacked_bar', 'doughnut'])

/** Keep the frame columns without grouping; pivot a bound series into one column per key and measure. */
export function buildEChartsData(input: unknown, fields: ChartFields, options: Record<string, unknown> = {}): { data: EChartsData | null, error: TileError | null } {
  const data = orderCategories(input, fields.x, options.order, SEVERITY_KINDS.has(readEChartsKind(options).kind))
  if (options.missing !== undefined && !['gap', 'zero', 'observed'].includes(String(options.missing)))
    return { data: null, error: { code: 'invalid_options', field: 'missing', message: 'Use gap, zero or observed for missing cells.' } }
  if (options.grain !== undefined && !['day', 'week', 'month'].includes(String(options.grain)))
    return { data: null, error: { code: 'invalid_options', field: 'grain', message: 'Use day, week or month for the sampling grain.' } }
  const missing = ['doughnut', 'ring'].includes(String(options.kind)) ? 'gap' : options.missing === 'zero' ? 'zero' : options.missing === 'observed' ? 'observed' : 'gap'
  const grain = options.grain === 'week' || options.grain === 'month' ? options.grain : 'day'
  const result = buildChartData(data, fields, input)
  if (!result.chart)
    return { data: null, error: result.error }
  const { frame } = readFrame(data)
  if (!frame)
    return { data: null, error: result.error }
  const x = fieldIndex(frame, fields.x)
  const xType = frame.fields[x]?.type
  const timeFormat = xType === 'date' ? 'date' : xType === 'time' || xType === 'datetime' ? 'datetime' : null
  const timeAxis = timeFormat !== null
  // A missing measure is a gap, but a time point needs a coordinate. Never silently discard its row.
  if (timeAxis && frame.rows.some(row => row[x] === null || row[x] === undefined || row[x] === ''))
    return { data: null, error: mismatch('A time axis requires a date or time coordinate in every row.', fields.x) }
  let chart = result.chart
  let dimensions: string[]
  let source: unknown[][]
  let xDimension: number
  let yDimensions: number[]
  if (fields.series === null) {
    // A direct dataset preserves repeated x values and unused frame columns as well.
    dimensions = frame.fields.map(f => f.name)
    xDimension = x
    yDimensions = fields.y.map(name => fieldIndex(frame, name))
    const names = measureLabels(fields.y)
    const { names: labels, blank, unnamed } = dimensionNames(frame.rows.map(row => row[x]), fields.x)
    chart = {
      labels,
      ...(blank === undefined ? {} : { blank }),
      ...(unnamed ? { unnamed } : {}),
      datasets: fields.y.map((name, i) => {
        const values = frame.rows.map(row => asNumber(row[yDimensions[i] ?? 0]))
        return {
          key: JSON.stringify([null, name]),
          label: names[i] ?? name,
          ...(names[i] === name ? {} : { field: name }),
          ...(frame.fields[yDimensions[i] ?? 0]?.additive === false ? { additive: false } : {}),
          data: values,
          exact: frame.rows.map(row => asNumericCell(row[yDimensions[i] ?? 0])),
        }
      }),
    }
    source = frame.rows.map((row, i) => row.map((cell, column) => {
      if (column === x)
        return labels[i]
      return yDimensions.includes(column) ? asNumber(cell) : cell
    }))
  }
  else {
    // The shared chart mapper keeps first-seen order, null gaps and last-row-wins semantics.
    if (missing === 'zero') {
      const groups = new Map<string, Set<string>>()
      const seriesIndex = fieldIndex(frame, fields.series)
      const xNames = dimensionNames(frame.rows.map(row => row[x]), fields.x).names
      dimensionNames(frame.rows.map(row => row[seriesIndex]), fields.series).names.forEach((key, r) => {
        const labels = groups.get(key) ?? new Set<string>()
        labels.add(xNames[r] ?? '')
        groups.set(key, labels)
      })
      // Presence, rather than the measure value, distinguishes absent rows from explicit nulls.
      chart.datasets.forEach((dataset) => {
        chart.labels.forEach((label, j) => {
          if (!groups.get(dataset.category ?? '')?.has(label)) {
            dataset.data[j] = 0
            dataset.exact[j] = 0
          }
        })
      })
    }
    const used = new Set([fields.x])
    dimensions = [fields.x, ...chart.datasets.map((dataset, i) => {
      let name = dataset.label
      // Display labels can equal the x field or another series label. Encodes use column indices.
      while (used.has(name))
        name = `${name}_${i}`
      used.add(name)
      return name
    })]
    xDimension = 0
    yDimensions = chart.datasets.map((_, i) => i + 1)
    source = chart.labels.map((label, i) => [label, ...chart.datasets.map(d => d.data[i] ?? null)])
  }
  const mapped: EChartsData = { chart, dataset: { dimensions, source, sourceHeader: false }, xDimension, yDimensions, timeAxis, timeFormat, missing, grain }
  if (missing === 'zero') {
    const plotted = cadenceRows(mapped, true)
    mapped.dataset.source = plotted.map(entry => entry.row)
    mapped.chart = {
      ...(chart.blank === undefined ? {} : { blank: chart.blank }),
      ...(chart.unnamed ? { unnamed: chart.unnamed } : {}),
      labels: plotted.map(({ row }) => String(row[xDimension])),
      datasets: chart.datasets.map((dataset, i) => ({
        key: dataset.key,
        ...(dataset.category === undefined ? {} : { category: dataset.category }),
        ...(dataset.field === undefined ? {} : { field: dataset.field }),
        label: dataset.label,
        data: plotted.map(({ row }) => asNumber(row[yDimensions[i] ?? 1])),
        exact: plotted.map(({ index }) => index < 0 ? 0 : dataset.exact[index] ?? null),
      })),
    }
  }
  // Clock times that the data sends as text go to the element as finished names. It would move them into the zone of the viewer.
  if (timeFormat === null && axisKind(mapped.chart.labels) === 'clock') {
    const names = axisLabels(mapped.chart.labels, browserLocale())
    mapped.dataset.source = mapped.dataset.source.map((row, i) => row.map((cell, column) => column === xDimension ? names[i] : cell))
  }
  return { data: mapped, error: null }
}

/** Datetimes are irregular observations; date fields use the declared calendar grain. */
function plotRows(data: EChartsData, kind: EChartsKind) {
  if (!['line', 'area', 'stacked_area'].includes(kind))
    return data.dataset.source.map((row, index) => ({ row, index }))
  return cadenceRows(data, false)
}

function cadenceRows(data: EChartsData, zero: boolean) {
  const observed = data.dataset.source.map((row, index) => ({ row, index }))
  if (data.missing === 'observed' || data.timeFormat !== 'date' || !observed.length)
    return observed
  const day = (row: unknown[]) => Date.parse(String(row[data.xDimension]))
  if (observed.some(({ row }) => !Number.isFinite(day(row))))
    return observed
  const sorted = [...observed].sort((a, b) => day(a.row) - day(b.row))
  const nextDate = (start: number, step: number) => {
    if (data.grain !== 'month')
      return start + step * (data.grain === 'week' ? 7 : 1) * 86400000
    const date = new Date(start)
    const anchor = date.getUTCDate()
    date.setUTCDate(1)
    date.setUTCMonth(date.getUTCMonth() + step)
    const end = new Date(date)
    end.setUTCMonth(end.getUTCMonth() + 1)
    end.setUTCDate(0)
    date.setUTCDate(Math.min(anchor, end.getUTCDate()))
    return date.getTime()
  }
  const gaps = sorted.map((entry, index) => {
    const previous = sorted[index - 1]
    const dates: number[] = []
    if (previous) {
      const start = day(previous.row)
      for (let step = 1; dates.length <= 1000; step++) {
        const next = nextDate(start, step)
        const current = day(entry.row)
        if (data.grain === 'month' ? new Date(next).toISOString().slice(0, 7) >= new Date(current).toISOString().slice(0, 7) : next >= current)
          break
        dates.push(next)
      }
    }
    return dates
  })
  // Bound expansion independently of the date span. For larger spans one null
  // marker per observed gap still breaks the line and keeps selection indices aligned.
  const fillAll = gaps.reduce((total, dates) => total + dates.length, 0) <= 1000
  // Keep capped gaps out of the table and selections; plotRows adds null markers for lines.
  if (zero && !fillAll)
    return observed
  const plotted: typeof observed = []
  for (const [index, entry] of sorted.entries()) {
    for (const missing of (fillAll ? gaps[index] : gaps[index]?.slice(0, 1)) ?? []) {
      const row: unknown[] = data.dataset.dimensions.map(() => null)
      if (zero) {
        for (const y of data.yDimensions)
          row[y] = 0
      }
      row[data.xDimension] = new Date(missing).toISOString().slice(0, 10)
      plotted.push({ row, index: -1 })
    }
    plotted.push(entry)
  }
  return plotted
}

/** A monthly series: its days say nothing, so the axis, the tooltip and the range name the month and the year. */
function isMonthlyData(data: EChartsData): boolean {
  return data.timeFormat === 'date' ? data.grain === 'month' || isMonthly(data.chart.labels) : data.timeFormat === null && isMonthly(data.chart.labels)
}

/** Format observed bounds only, preserving date-only calendar days in the local timezone. */
function observedRange(data: EChartsData): string | null {
  if (!data.timeAxis || !data.chart.labels.length)
    return null
  let min = Infinity
  let max = -Infinity
  for (const label of data.chart.labels) {
    const time = new Date(data.timeFormat === 'date' ? `${label}T00:00:00` : label).getTime()
    if (!Number.isFinite(time))
      return null
    min = Math.min(min, time)
    max = Math.max(max, time)
  }
  const format = new Intl.DateTimeFormat(browserLocale(), { year: 'numeric', month: 'short', ...(isMonthlyData(data) ? {} : { day: 'numeric' }) })
  const prefix = data.grain === 'week' ? 'Week of ' : ''
  const first = `${prefix}${format.format(min)}`
  const last = `${prefix}${format.format(max)}`
  return first === last ? first : `${first} – ${last}`
}

export interface EChartsColors {
  fontFamily?: string
  text: string
  muted: string
  grid: string
  gridLine?: string
  surface: string
}

/** Explicit option colors also refresh when CSS arrives after the element cached its theme. */
export function applyEChartsTheme(option: Record<string, unknown>, colors: EChartsColors | null): Record<string, unknown> {
  if (!colors)
    return option
  const roles = { text: colors.text, muted: colors.muted, border: colors.grid, surface: colors.surface }
  const resolve = (value: unknown): unknown => {
    if (Array.isArray(value))
      return value.map(resolve)
    if (value && typeof value === 'object') {
      const record = value as Record<string, unknown>
      if (typeof record.$themeColor === 'string' && record.$themeColor in roles)
        return roles[record.$themeColor as keyof typeof roles]
      return Object.fromEntries(Object.entries(record).map(([key, child]) => [key, resolve(child)]))
    }
    return value
  }
  const themed = resolve(option) as Record<string, unknown>
  const font = colors.fontFamily ? { fontFamily: colors.fontFamily } : {}
  const axis = {
    axisLabel: { color: colors.muted, ...font },
    nameTextStyle: { color: colors.muted, ...font },
    axisLine: { lineStyle: { color: colors.grid } },
    axisTick: { lineStyle: { color: colors.grid } },
    splitLine: { lineStyle: { color: colors.gridLine ?? colors.grid } },
  }
  for (const name of ['xAxis', 'yAxis']) {
    if (!themed[name])
      continue
    const current = themed[name] as Record<string, unknown>
    themed[name] = {
      ...current,
      ...Object.fromEntries(Object.entries(axis).map(([key, value]) => [key, {
        ...(current[key] as object), ...value,
      }])),
    }
  }
  return {
    ...themed,
    textStyle: { color: colors.text, ...font },
    title: { ...(themed.title as object), textStyle: { color: colors.text, ...font }, subtextStyle: { fontSize: 12, color: colors.muted, ...font } },
    legend: { ...(themed.legend as object), textStyle: { color: colors.text, ...font }, inactiveColor: colors.muted },
    tooltip: { ...(themed.tooltip as object), backgroundColor: colors.surface, borderColor: colors.grid, textStyle: { color: colors.text, ...font } },
  }
}

/** A function-free ECharts option; colors and fonts come from the page theme. */
export function buildEChartsOptions(data: EChartsData, kind: EChartsKind, seriesOrder = new Set<string>(), options: Record<string, unknown> = {}): Record<string, unknown> {
  const round = kind === 'doughnut'
  const line = kind === 'line' || kind === 'area' || kind === 'stacked_area'
  const visible = new Map(data.chart.datasets.map((dataset, i) => [dataset.label, { dataset, i }]))
  for (const name of visible.keys())
    seriesOrder.add(name)
  const seen = [...seriesOrder]
  const weekly = data.timeFormat === 'date' && data.grain === 'week'
  const monthly = !round && isMonthlyData(data)
  const numbers = readNumberStyle(options)
  // The element has no format for a currency. currency-axis.ts writes it with the labels.
  const axisNumber = numbers.format === 'percent' ? 'percent' : options.format === 'number' ? 'number' : 'compact'
  const digits = axisNumberFormat(data.chart.datasets.flatMap(dataset => dataset.exact), { decimals: options.decimals })?.maximumFractionDigits
  const tooltipNumber = numbers.format === 'percent' ? 'percent' : digits === undefined ? 'number' : `number:${digits}`
  // Dates that the data sends as text name the points of a category axis.
  const textDates = data.timeFormat === null ? axisKind(data.chart.labels) : null
  const timeLabel = monthly
    ? { formatter: { $format: MONTH_FORMAT } }
    : textDates === 'day' ? { formatter: { $format: 'date' } }
    : data.timeFormat ? { formatter: { $format: weekly ? 'time:Week of {MMM} {d}, {yyyy}' : data.timeFormat } } : null
  const axisTime = monthly ? MONTH_FORMAT : weekly ? 'time:Week of\n{MMM} {d}' : data.timeFormat === 'date' || textDates === 'day' ? 'time:{MMM} {d}' : 'time:{MMM} {d}\n{HH}:{mm}'
  const plotted = plotRows(data, kind)
  const range = observedRange(data)
  // A clock time stands in two lines, the day above the time. A mark of the author names its point as the data does.
  const clock = textDates === 'clock'
  const nameOf = (x: string | number) => clock ? data.dataset.source[data.chart.labels.indexOf(String(x))]?.[data.xDimension] ?? x : x
  // Keep every series at its first-seen index so the element's theme owns stable colours.
  const series = seen.map((name, index) => {
    const entry = visible.get(name)
    if (!entry)
      return { name, type: round ? 'pie' : line ? 'line' : 'bar', data: [] }
    const { dataset, i } = entry
    const y = data.yDimensions[i] ?? 1
    const common = { name: dataset.label, datasetIndex: 0 }
    const sparse = dataset.data.filter(value => value !== null).length < 60
    const reading = (index: number) => typeof plotted[index]?.row[y] === 'number'
    const isolated = (index: number) => reading(index) && !reading(index - 1) && !reading(index + 1)
    if (round) {
      const width = 50 / seen.length
      return {
        ...common, type: 'pie',
        // One ring is slim, with room for the total in its middle. Several rings share the plot.
        ...(seen.length === 1 ? { radius: ['66%', '92%'], center: ['50%', '50%'] }
          : { radius: [`${25 + index * width}%`, `${25 + (index + 1) * width - 2}%`], center: ['50%', '45%'] }),
        itemStyle: { borderColor: { $themeColor: 'surface' }, borderWidth: 2 },
        encode: { itemName: data.xDimension, value: y, tooltip: [y] },
        // Each measure is a ring; the element supplies the slice palette.
        colorBy: 'data', label: { show: false }, labelLine: { show: false },
        emphasis: { focus: 'self' },
      }
    }
    return {
      ...common, type: line ? 'line' : 'bar',
      ...(i === 0 && Array.isArray(options.annotations) && options.annotations.length ? {
        markLine: {
          silent: true, symbol: ['none', 'none'],
          lineStyle: { type: 'dashed', width: 1, color: { $themeColor: 'muted' } },
          label: { show: true, position: 'insideEndTop', formatter: '{b}', color: { $themeColor: 'text' } },
          data: (options.annotations as Array<{ x: string | number, label: string }>).map(item => ({ xAxis: nameOf(item.x), name: item.label })),
        },
      } : {}),
      encode: { x: data.xDimension, y, itemName: data.xDimension, tooltip: [y] },
      ...(!line ? { itemStyle: { borderRadius: [4, 4, 0, 0] } } : {}),
      ...(line
        ? {
            connectNulls: false, showSymbol: true, showAllSymbol: true, symbol: 'circle', symbolSize: 6,
            // JSON cannot carry a size callback. Dense series use per-reading sizes for isolated points.
            ...(!sparse ? { data: plotted.map(({ row }, index) => ({ value: row, symbolSize: isolated(index) ? 6 : 0 })) } : {}),
            lineStyle: { width: 2, ...((kind === 'line' || kind === 'area') && options.glow === true
              ? { shadowBlur: 12, shadowColor: { $seriesColor: { alpha: 0.6 } } } : {}) },
            emphasis: { focus: 'series', scale: true },
            ...(kind === 'area' ? { areaStyle: data.chart.datasets.length === 1 && options.glow === true
              ? { color: { $seriesGradient: { from: 0.35, to: 0 } } } : { opacity: 0.28 } } : {}),
            ...(kind === 'stacked_area' ? { smooth: true, smoothMonotone: 'x', stack: 'total', areaStyle: { opacity: 0.35 } } : {}),
          }
        : {
            emphasis: { focus: 'series' },
            ...(data.timeAxis ? { barMinWidth: 4, barMaxWidth: 28 } : { barMaxWidth: BAR_MAX }),
            ...(kind === 'stacked_bar' ? { stack: 'total' } : {}),
          }),
    }
  })
  return {
    animation: false,
    dataset: { ...data.dataset, source: plotted.map(entry => entry.row) },
    legend: {
      show: round || kind === 'stacked_bar' || kind === 'stacked_area' || seen.length > 1, bottom: 0, type: 'plain', icon: 'circle',
      ...(!round ? { data: seen, selected: Object.fromEntries(seen.map(name => [name, visible.has(name)])) } : {}),
    },
    ...(range ? { title: { subtext: range, left: 0, top: 0, padding: 0, subtextStyle: { fontSize: 12 } } } : {}),
    tooltip: {
      trigger: round ? 'item' : 'axis', valueFormatter: { $format: tooltipNumber },
      ...(!round && timeLabel ? { axisPointer: { label: timeLabel } } : {}),
    },
    ...(round
      ? {}
      : {
          // The date range stands above the plot. The legend is outside, so only the labels stand below it.
          grid: { left: 56, right: 12, top: range ? 36 : 12, bottom: clock || (timeLabel && axisTime.includes('\n')) ? 44 : 28, containLabel: false },
          xAxis: {
            type: data.timeAxis && !weekly ? 'time' : 'category',
            ...(data.timeAxis && !weekly ? { splitNumber: 5, ...(data.timeFormat === 'date' ? { minInterval: monthly ? 28 * 86400000 : 86400000 } : {}) } : {}),
            boundaryGap: data.timeAxis ? [0, 0] : !line, splitLine: { show: false },
            axisLabel: {
              rotate: 0, hideOverlap: true, showMinLabel: true, showMaxLabel: true,
              ...(timeLabel ? { formatter: { $format: axisTime } } : {}),
              ...(clock ? { width: CLOCK_WIDTH, overflow: 'break' } : {}),
            },
            ...(timeLabel ? { axisPointer: { label: timeLabel } } : {}),
          },
          yAxis: { type: 'value', axisLabel: { width: 44, overflow: 'truncate', formatter: { $format: axisNumber } }, splitLine: { show: true }, axisLine: { show: false }, axisTick: { show: false } },
        }),
    series,
  }
}

/** The kinds in which an earlier period stands beside or behind the present one. A stack or a ring adds its series up. */
export const COMPARED_KINDS: ReadonlySet<EChartsKind> = new Set(['bar', 'line', 'area'])

/** The option with each series of an earlier period in its quiet form. `tones` has one entry for each name of such a series. */
export function quietSeries(option: Record<string, unknown>, tones: ReadonlyMap<string, QuietTone>): Record<string, unknown> {
  if (tones.size === 0)
    return option
  return { ...option, series: (option.series as Array<Record<string, unknown>>).map((series) => {
    const tone = tones.get(String(series.name))
    if (series.type === 'line') {
      const line = { ...(series.lineStyle as object), width: tone ? COMPARED_LINE.earlier : COMPARED_LINE.present, ...(tone ? { type: COMPARED_LINE.dash } : {}) }
      return { ...series, lineStyle: line, ...(tone ? { z: 1, symbolSize: 4, ...(series.areaStyle ? { areaStyle: { opacity: 0 } } : {}) } : {}) }
    }
    return tone?.outline ? { ...series, itemStyle: { ...(series.itemStyle as object), borderColor: tone.outline, borderWidth: 1 } } : series
  }) }
}

/** The option with a colour of its own for each bar, where `colorOf` gives one for its category. */
export function colorBars(option: Record<string, unknown>, labels: string[], colorOf: (label: string) => string | undefined): Record<string, unknown> {
  const colors = labels.map(colorOf)
  const rows = (option.dataset as { source?: unknown[] } | undefined)?.source ?? []
  if (!colors.some(color => color !== undefined))
    return option
  return { ...option, series: (option.series as Array<Record<string, unknown>>).map(series => series.type !== 'bar' ? series
    : { ...series, data: rows.map((value, i) => ({ value, ...(colors[i] === undefined ? {} : { itemStyle: { color: colors[i] } }) })) }) }
}

/** The number of series before the open ends of lines, which `drawOpenPeriod` puts behind them. */
const isOpenEnd = (index: number, seriesOrder: ReadonlySet<string> | undefined) => seriesOrder !== undefined && index >= seriesOrder.size

/**
 * Does the chart draw its open period as a hollow point after the line? A stack of ribbons stays as it is, because an open
 * part would leave a hole in it. A line also stays when its later dates have no reading in any series.
 */
export function endsOpen(data: EChartsData, kind: EChartsKind, open: OpenPeriod | null): boolean {
  if (!open || !(kind === 'line' || kind === 'area'))
    return false
  const rows = plotRows(data, kind)
  return rows.length - 1 === rows.findIndex(({ index }) => index === open.index)
    || data.chart.datasets.some(({ key, data }) => !open.keys.has(key) && data.length - 1 > open.index && data[data.length - 1] !== null)
}

/**
 * The option with the period that is not over: a light bar with an outline, or a hollow point after a line that ends before
 * it. The point is a series of its own with the same name, so that the tooltip and a click know it.
 */
export function drawOpenPeriod(option: Record<string, unknown>, data: EChartsData, kind: EChartsKind, open: OpenPeriod | null, colorOf: (name: string) => string | undefined, surface: string): Record<string, unknown> {
  const rows = plotRows(data, kind)
  const at = rows.findIndex(({ index }) => index === open?.index)
  const line = kind === 'line' || kind === 'area'
  if (!open || at < 0 || !(line ? endsOpen(data, kind, open) : kind === 'bar' || kind === 'stacked_bar'))
    return option
  const ends: Array<Record<string, unknown>> = []
  const series = (option.series as Array<Record<string, unknown>>).map((item) => {
    const i = data.chart.datasets.findIndex(dataset => dataset.label === item.name)
    const color = colorOf(String(item.name))
    if (!open.keys.has(data.chart.datasets[i]?.key ?? '') || color === undefined)
      return item
    const given = Array.isArray(item.data) ? item.data as Array<Record<string, unknown>> : rows.map(({ row }) => ({ value: row }) as Record<string, unknown>)
    if (!line)
      return { ...item, data: given.map((entry, r) => r === at ? { ...entry, itemStyle: { color: openFill(color, surface), borderColor: color, borderWidth: 1.5 } } : entry) }
    const { areaStyle: _area, markLine: _marks, ...end } = item
    ends.push({ ...end, data: [rows[at]?.row], symbolSize: 8, z: 6, itemStyle: { color: surface, borderColor: color, borderWidth: 2 } })
    return { ...item, data: given.slice(0, at) }
  })
  return { ...option, series: [...series, ...ends] }
}

type PlotAxis = Record<string, unknown> & { axisLabel?: unknown, type?: string, boundaryGap?: unknown, min?: number, max?: number, splitNumber?: number }

/**
 * The option with the text of the open period at its hollow point, or null when there is no such point or no free place for
 * the text. The value axis gets fixed steps, because the place of the lines must be known. `option` is the finished one.
 */
export function labelOpenPeriod(option: Record<string, unknown>, data: EChartsData, kind: EChartsKind, open: OpenPeriod | null, size: { width: number, height: number }, color: string, measure: (text: string) => number): Record<string, unknown> | null {
  const grid = option.grid as { left: number, right: number, top: number, bottom: number } | undefined
  if (!open || !grid || !endsOpen(data, kind, open))
    return null
  const rows = plotRows(data, kind)
  const values = data.chart.datasets.map((_, i) => rows.map(({ row }) => {
    const value = row[data.yDimensions[i] ?? 1]
    return typeof value === 'number' ? value : null
  }))
  const area = { width: size.width - grid.left - grid.right, height: size.height - grid.top - grid.bottom }
  const [given, ...more] = [option.yAxis].flat() as PlotAxis[]
  const steps = !given ? null : given.min === undefined || given.max === undefined ? plotScale(values, area.height, false, writesSteps(given)) : { min: given.min, max: given.max, step: given.interval }
  if (!given || !steps)
    return null
  const axis = option.xAxis as PlotAxis
  const times = rows.map(({ row }) => Date.parse(String(row[data.xDimension])))
  const [first, last] = [smallest(times), largest(times)]
  const xs = rows.map((_, i) => axis.type === 'time' ? ((times[i] ?? first) - first) / (last - first || 1) : axis.boundaryGap ? (i + 0.5) / rows.length : i / Math.max(1, rows.length - 1))
  const marks = (option.series as Array<{ markLine?: { data?: Array<{ xAxis?: unknown }> } }>).flatMap(({ markLine }) => (markLine?.data ?? []).map(mark => xs[rows.findIndex(({ row }) => row[data.xDimension] === mark.xAxis)] ?? -1))
  const label = placeOpenLabel(open.text, {
    index: rows.findIndex(({ index }) => index === open.index), xs, values, scale: steps, area, marks,
    open: data.chart.datasets.flatMap(({ key }, i) => open.keys.has(key) ? [i] : []),
  }, measure)
  const series = option.series as Array<Record<string, unknown>>
  const end = series.map(item => item.name).lastIndexOf(data.chart.datasets[label?.dataset ?? -1]?.label)
  if (!label || end < 0)
    return null
  const { place, point, width } = label
  return {
    ...option,
    yAxis: more.length ? option.yAxis : { ...given, min: steps.min, max: steps.max, interval: steps.step },
    series: series.map((item, i) => i !== end ? item : {
      ...item,
      label: {
        show: true, formatter: label.text, position: 'inside', align: 'center', verticalAlign: 'middle', color, fontSize: 12, fontWeight: 'normal',
        offset: [place.left + width / 2 - point.x, place.middle - point.y].map(value => Math.round(value * 10) / 10),
      },
    }),
  }
}

export interface EChartsClick {
  label: string
  datasetLabel: string
  datasetIndex: number
  dataIndex: number
  value: unknown
}

/** Indices recover the original label and decimal even when a time axis formats its displayed label. */
export function echartsSelection(data: EChartsData, detail: EChartsClick, kind: EChartsKind = 'bar', seriesOrder?: ReadonlySet<string>, open: OpenPeriod | null = null): { x: string, series: string, value: unknown } | null {
  const end = isOpenEnd(detail.datasetIndex, seriesOrder)
  const index = end && open ? open.index : plotRows(data, kind)[detail.dataIndex]?.index ?? detail.dataIndex
  if (index === -1)
    return null
  const seriesName = end ? detail.datasetLabel : seriesOrder ? [...seriesOrder][detail.datasetIndex] : undefined
  const dataset = seriesOrder
    ? data.chart.datasets.find(dataset => dataset.label === seriesName)
    : data.chart.datasets[detail.datasetIndex]
  const label = data.chart.labels[index]
  return {
    x: xValue(data.chart, label ?? detail.label),
    series: dataset?.field ?? dataset?.label ?? detail.datasetLabel,
    value: dataset ? dataset.exact[index] : detail.value,
  }
}

export function validateECharts(data: unknown, config: TileConfig): TileError | null {
  const kind = readEChartsKind(config.options)
  if (kind.error)
    return kind.error
  const annotations = config.options.annotations
  if (annotations !== undefined && (!Array.isArray(annotations) || annotations.length > 32 || annotations.some(item =>
    !item || typeof item !== 'object' || !['string', 'number'].includes(typeof item.x)
    || (typeof item.x === 'number' ? !Number.isFinite(item.x) : !item.x.trim())
    || typeof item.label !== 'string' || !item.label.trim() || item.label.length > 80)
    || (annotations.length > 0 && ['ring', 'doughnut'].includes(kind.kind))))
    return { code: 'invalid_options', field: 'annotations', message: 'Use up to 32 Cartesian annotations with x and a label of 1 to 80 characters.' }
  const result = kind.kind === 'ring' ? buildRingData(data, config.fields) : buildEChartsData(data, readChartFields(config.fields), config.options)
  if (!result.error && Array.isArray(annotations) && result.data && 'timeAxis' in result.data && result.data.timeAxis
    && annotations.some(item => !Number.isFinite(typeof item.x === 'number' ? item.x : Date.parse(item.x))))
    return { code: 'invalid_options', field: 'annotations', message: 'Time annotations require a valid date, timestamp or millisecond coordinate.' }
  return result.error
}

export interface RingData {
  category?: string
  value: number
  total: number
  valueText: string
  totalText: string
  /** The readings with every digit, for the accessible table and the title. */
  valueExact: string
  totalExact: string
  percentage: string
}

/** One observed part and its denominator, independent of category chart fields. */
export function buildRingData(data: unknown, fields: Record<string, unknown>, style: NumberStyle = {}): { data: RingData | null, error: TileError | null } {
  const result = readFrame(data)
  if (!result.frame)
    return { data: null, error: result.error }
  const { frame } = result
  const names = ['value', 'total'].map((slot) => {
    const mapping = fields[slot]
    const name = Array.isArray(mapping) && mapping.length === 1 ? mapping[0] : mapping
    return typeof name === 'string' ? name : slot
  })
  const indices = names.map(name => fieldIndex(frame, name))
  for (const [i, index] of indices.entries()) {
    if (index < 0 || !['number', 'decimal'].includes(frame.fields[index]?.type ?? ''))
      return { data: null, error: mismatch('A ring requires numeric value and total fields.', names[i]) }
  }
  const row = frame.rows[0] ?? []
  const valueCell = asNumericCell(row[indices[0] ?? -1])
  const totalCell = asNumericCell(row[indices[1] ?? -1])
  const value = asNumber(valueCell)
  const total = asNumber(totalCell)
  if (frame.rows.length !== 1 || valueCell === null || totalCell === null || value === null || total === null || total <= 0 || value < 0 || value > total)
    return { data: null, error: mismatch('A ring requires one row with total > 0 and value between 0 and total.') }
  const locale = browserLocale()
  const shownValue = showNumber(valueCell, style, locale)
  const shownTotal = showNumber(totalCell, style, locale)
  const percent = new Intl.NumberFormat(locale, { style: 'percent', maximumFractionDigits: 0 })
  const whole = Math.round(value / total * 100)
  const x = readChartFields(fields).x
  const category = fields.x === undefined ? null : asText(row[fieldIndex(frame, x)])
  return { data: {
    ...(category !== null ? { category } : {}),
    value, total,
    valueText: shownValue.text,
    totalText: shownTotal.text,
    valueExact: shownValue.exact ?? shownValue.text,
    totalExact: shownTotal.exact ?? shownTotal.text,
    // Rounding must not claim a full or empty ring that the track contradicts.
    percentage: whole === 100 && value < total
      ? `>${percent.format(0.99)}`
      : whole === 0 && value > 0 ? `<${percent.format(0.01)}` : percent.format(value / total),
  }, error: null }
}

export function buildRingOptions(data: RingData, label: string, color?: string): Record<string, unknown> {
  return {
    animation: false,
    legend: { show: false },
    tooltip: { trigger: 'item', valueFormatter: { $format: 'number' } },
    series: [{
      type: 'pie', radius: ['72%', '90%'], center: ['50%', '50%'],
      colorBy: 'series', label: { show: false }, labelLine: { show: false },
      data: [
        { name: label, value: data.value, itemStyle: { color: color ?? { $seriesColor: {} } } },
        { value: data.total - data.value, silent: true, tooltip: { show: false },
          emphasis: { disabled: true }, itemStyle: { color: { $themeColor: 'border' } } },
      ],
    }],
  }
}
