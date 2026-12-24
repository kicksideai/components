// SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
import type { TileConfig, TileError } from '@kickside/dashboards-tile-helper'
import { asNumber, asNumericCell, columnLabel, dimensionNames, fieldIndex, mismatch, nameList, readFrame } from './frame.ts'
import type { NumericCell } from './frame.ts'
import { MISSING_LABEL, browserLocale, numberToDecimal } from './format.ts'
import { axisLabels } from './axis-labels.ts'
import { axisNumberFormat, numberGroup, radialNumberFormat, showNumber } from './number-style.ts'
import { largest } from './extent.ts'
import type { NumberStyle } from './number-style.ts'
import { COMPARED_LINE, createEarlierSeries, openFill, quietTone } from './compare.ts'
import type { OpenPeriod } from './open-period.ts'

/** Sum exact decimal cells without passing them through plotting floats. Null is unknown. */
export function chartTotal(cells: Array<NumericCell | null>): string | null {
  if (!cells.length || cells.some(cell => cell === null))
    return null
  const parts = cells.map(cell => (typeof cell === 'number' ? numberToDecimal(cell) : String(cell)).split('.'))
  const scale = largest(parts.map(part => part[1]?.length ?? 0))
  const sum = parts.reduce((total, [whole, fraction = '']) => total + BigInt(whole + fraction.padEnd(scale, '0')), 0n)
  const digits = (sum < 0n ? -sum : sum).toString().padStart(scale + 1, '0')
  return `${sum < 0n ? '-' : ''}${scale ? `${digits.slice(0, -scale)}.${digits.slice(-scale)}` : digits}`
}

export interface RingTotal { text: string, caption: string, exact?: string }

/**
 * The total in the middle of a ring, or null when a sum says nothing: more than one measure, shares in percent, a measure
 * that does not add up, or a part without a value. `size: values` asks for the total, so it always has one.
 */
export function ringTotal(chart: ChartData, options: Record<string, unknown>): RingTotal | null {
  const [dataset] = chart.datasets
  if (!dataset || chart.datasets.length !== 1 || chart.labels.length === 0)
    return null
  const total = chartTotal(dataset.exact)
  if (options.size !== 'values' && (total === null || options.format === 'percent' || dataset.additive === false))
    return null
  const unit = typeof options.unit === 'string' ? options.unit : ''
  // A unit that is a word of its own stands in the caption. A short one, such as "/h", belongs to the number.
  const word = /^\s*\p{L}{3}/u.test(unit)
  const caption = word ? `Total ${unit.trim()}` : 'Total'
  if (total === null)
    return { text: MISSING_LABEL, caption }
  // The readings in the legend set the style of their total.
  const write = options.size === 'values' ? numberGroup(dataset.exact.filter(cell => cell !== null), options, browserLocale()) : (value: NumericCell) => showNumber(value, options, browserLocale())
  const { text, exact } = write(total)
  return { text: word ? text : text + unit, caption, ...(exact === undefined ? {} : { exact }) }
}

export interface ChartFields {
  x: string
  y: string[]
  series: string | null
}

export interface ChartDataset {
  /** Internal identity, independent of dataset position and display-label formatting. */
  key: string
  label: string
  /** The name in the data, when the label shows a better one (`this_month` as "This month"). Events give this name. */
  field?: string
  category?: string
  /** False when the data says that the values of this measure do not add up, for example an average. */
  additive?: boolean
  /** One value per label. A missing point is null, so Chart.js draws a gap and never a zero. */
  data: Array<number | null>
  /** The cell as it came, for every point: a decimal keeps its exact text. Labels, accessibility text and events use it; the plot uses `data`. */
  exact: Array<NumericCell | null>
}

export interface ChartData {
  labels: string[]
  /** The label that stands for an empty text in the data. Events give the empty text. */
  blank?: string
  /** The labels of the groups without a name: a missing value or an empty text. */
  unnamed?: string[]
  datasets: ChartDataset[]
}

/** Chart types that read a list of labels and one value per label. */
export const CHART_KINDS = ['bar', 'line', 'pie', 'doughnut', 'polarArea', 'radar'] as const
export type ChartKind = typeof CHART_KINDS[number]

const ROUND_KINDS: ReadonlySet<string> = new Set(['pie', 'doughnut', 'polarArea', 'radar'])

/** The `fields` attribute of a chart: `x`, `y` (a name or a list) and an optional `series`. */
export function readChartFields(fields: Record<string, unknown>): ChartFields {
  const x = nameList(fields.x)[0] ?? 'x'
  const y = nameList(fields.y)
  const series = nameList(fields.series)[0] ?? null
  return { x, y: y.length > 0 ? y : ['y'], series }
}

/** The chart type from `options.kind`. It defaults to `bar`. */
export function readChartKind(options: Record<string, unknown>): { kind: ChartKind, error: TileError | null } {
  const raw = options.kind
  if (raw === undefined || raw === null || raw === '')
    return { kind: 'bar', error: null }
  if (typeof raw === 'string' && (CHART_KINDS as readonly string[]).includes(raw))
    return { kind: raw as ChartKind, error: null }
  return { kind: 'bar', error: { code: 'invalid_options', message: `The chart kind "${String(raw)}" is not supported.` } }
}

/** Does the chart type draw round shapes, so the legend is needed even for one dataset? */
export function isRoundKind(kind: ChartKind): boolean {
  return ROUND_KINDS.has(kind)
}

/** Room for one x label of a dense plot. */
export const PLOT_PX_PER_LABEL = 28
/** A plot with one or a few points keeps room for its axis gutters and a usable grid. */
export const PLOT_MINIMUM_FLOOR = 200
/** The widest plot minimum: a plot narrower than its minimum scrolls sideways. */
export const PLOT_MINIMUM_MAX = 500

/**
 * The minimum plot width of a dense Cartesian plot: room for its x labels, up to 500 px. A plot with
 * few points (14 days, 12 weeks) fits a narrower tile without a sideways scroll; a long series keeps
 * the 500 px minimum of the tile contract.
 */
export function densePlotMinimum(labels: number, width: number = Infinity): number {
  const count = Math.max(0, Math.round(labels))
  if (count === 0)
    return 0
  return Math.min(PLOT_MINIMUM_MAX, Math.max(PLOT_MINIMUM_FLOOR, count * (width < 400 ? 24 : PLOT_PX_PER_LABEL)))
}

/**
 * Chart.js data from a frame. The labels are the distinct values of `x`, in the order of the rows.
 * With a `series` field there is one dataset per series value (and per `y` field when there are several).
 * Without one there is one dataset per `y` field. A point with no row stays null. When two rows share
 * an x and a series, the later row wins. `source` is the data before a new order of its categories: the series keep the
 * order, and so the colours, that they have there.
 */
export function buildChartData(data: unknown, fields: ChartFields, source = data): { chart: ChartData | null, error: TileError | null, timeAxis?: boolean } {
  const { frame, error } = readFrame(data)
  if (!frame)
    return { chart: null, error }
  const xIndex = fieldIndex(frame, fields.x)
  if (xIndex < 0)
    return { chart: null, error: mismatch(`The frame has no field "${fields.x}".`, fields.x) }
  const ys: Array<{ name: string, index: number }> = []
  for (const name of fields.y) {
    const index = fieldIndex(frame, name)
    if (index < 0)
      return { chart: null, error: mismatch(`The frame has no field "${name}".`, name) }
    ys.push({ name, index })
  }
  let seriesIndex = -1
  if (fields.series !== null) {
    seriesIndex = fieldIndex(frame, fields.series)
    if (seriesIndex < 0)
      return { chart: null, error: mismatch(`The frame has no field "${fields.series}".`, fields.series) }
  }

  const labels: string[] = []
  const labelPosition = new Map<string, number>()
  // For each row: the position of its label, and its series value.
  const rowPosition: number[] = []
  const rowSeries: string[] = []
  // An empty x or series is a label of its own that says so: never an empty text.
  const xNames = dimensionNames(frame.rows.map(row => row[xIndex]), fields.x)
  const groupNames = dimensionNames(seriesIndex >= 0 ? frame.rows.map(row => row[seriesIndex]) : [], fields.series ?? undefined)
  for (const [r] of frame.rows.entries()) {
    const label = xNames.names[r] ?? ''
    let position = labelPosition.get(label)
    if (position === undefined) {
      position = labels.length
      labelPosition.set(label, position)
      labels.push(label)
    }
    rowPosition.push(position)
    const series = groupNames.names[r] ?? ''
    rowSeries.push(series)
  }
  const sourceRows = readFrame(source).frame?.rows ?? frame.rows
  const seriesValues = new Set(dimensionNames(seriesIndex >= 0 ? sourceRows.map(row => row[seriesIndex]) : [], fields.series ?? undefined).names)

  const datasets: ChartDataset[] = []
  const measures = measureLabels(ys.map(y => y.name))
  const groups = seriesIndex >= 0 ? [...seriesValues] : [null]
  for (const group of groups) {
    for (const y of ys) {
      const values: Array<number | null> = labels.map(() => null)
      const exact: Array<NumericCell | null> = labels.map(() => null)
      frame.rows.forEach((row, r) => {
        if (group !== null && rowSeries[r] !== group)
          return
        const cell = row[y.index]
        const number = asNumber(cell)
        values[rowPosition[r] ?? 0] = number
        exact[rowPosition[r] ?? 0] = asNumericCell(cell)
      })
      const measure = measures[ys.indexOf(y)]
      const source = group !== null && group === groupNames.blank ? '' : group
      const name = (text: string, of = source) => of === null ? text : ys.length === 1 ? of : `${of} (${text})`
      const label = name(measure, group)
      datasets.push({ key: JSON.stringify([group, y.name]), label, ...(label === name(y.name) ? {} : { field: name(y.name) }), ...(group === null ? {} : { category: group }),
        ...(frame.fields[y.index]?.additive === false ? { additive: false } : {}), data: values, exact })
    }
  }
  const timeAxis = ['date', 'time', 'datetime'].includes(frame.fields[xIndex]?.type ?? '')
  return { chart: { labels, datasets, ...(xNames.blank === undefined ? {} : { blank: xNames.blank }), ...(xNames.unnamed ? { unnamed: xNames.unnamed } : {}) }, error: null, timeAxis }
}

/** The labels of measures: names with an underscore in words. Names that would then read the same stay as they are. */
export function measureLabels(names: string[]): string[] {
  const labels = names.map(name => name.includes('_') ? columnLabel(name) : name)
  return new Set(labels).size === new Set(names).size ? labels : names
}

/** The x of a `select` event: the value of the data behind a label. */
export function xValue(chart: ChartData, label: string): string {
  return label === chart.blank ? '' : label
}

/** The series of a `select` event: the field of a measure, or the series value of the data. */
export function seriesName(chart: ChartData, label: string): string {
  return chart.datasets.find(dataset => dataset.label === label)?.field ?? label
}

/** The colours Chart.js cannot take from a CSS variable. They are read from the theme at run time. */
export interface ChartColors {
  fontFamily?: string
  text: string
  muted: string
  grid: string
  /** The lines of a plot. Without it they take the colour of a border. */
  gridLine?: string
  surface: string
  /** The colour of a bar or a slice for each tone. */
  status?: Partial<Record<string, string>>
  /** The colour of a text that says something bad. */
  badText?: string
  palette: readonly string[]
  fills: readonly string[]
}

/** Chart.js fallback colours from Paul Tol's muted palette. CSS chart and theme tokens take precedence. */
export const DEFAULT_CHART_PALETTE = ['#AA4499', '#88CCEE', '#332288', '#44AA99', '#117733', '#999933', '#DDCC77', '#CC6677'] as const

/** Keep first-seen keys in their palette slots for the lifetime of a chart, including across filters. */
export function createColorSlots(): (key: string) => number {
  const slots = new Map<string, number>()
  return (key) => {
    let slot = slots.get(key)
    if (slot === undefined) {
      slot = slots.size
      slots.set(key, slot)
    }
    return slot
  }
}

/**
 * Chart.js options as plain data (they travel as a JSON attribute). Axis text, grid and legend use the
 * resolved theme colours. A legend shows when it tells datasets apart.
 */
export function buildChartOptions(kind: ChartKind, datasetCount: number, colors: ChartColors, sizeClass: 'compact' | 'medium' | 'expanded' = 'compact', numbers: { values: Array<NumericCell | null>, style: NumberStyle } = { values: [], style: {} }): Record<string, unknown> {
  const format = axisNumberFormat(numbers.values, numbers.style)
  const font = colors.fontFamily ? { family: colors.fontFamily } : {}
  const options: Record<string, unknown> = {
    font,
    responsive: true,
    maintainAspectRatio: false,
    // No animation. Chart.js keeps a resize that arrives while a chart animates until the next draw, and
    // the animator makes no draw in the frame that ends the animation: a resize that lands in that frame
    // is lost, and the canvas keeps its old width until the next resize. A board that switches its layout
    // (the tile is rebuilt for each size class, then resized) hits that frame about once in ten times.
    // Without animation Chart.js applies every resize at once.
    animation: false,
    plugins: {
      legend: {
        display: datasetCount > 1 || isRoundKind(kind),
        // The size class covers what CSS cannot do: a narrow chart keeps its legend below, a wider one above.
        position: sizeClass === 'compact' ? 'bottom' : 'top',
        labels: { color: colors.text, font, usePointStyle: true, pointStyle: 'circle', boxWidth: 8, boxHeight: 8, padding: 16 },
      },
      tooltip: {
        backgroundColor: colors.surface,
        titleColor: colors.text,
        bodyColor: colors.text,
        borderColor: colors.grid,
        borderWidth: 1,
        padding: 12,
        cornerRadius: 8,
        usePointStyle: true,
        titleFont: font,
        bodyFont: font,
        footerFont: font,
      },
    },
  }
  if (kind === 'bar' || kind === 'line') {
    options.scales = {
      x: { ticks: { color: colors.muted, font, minRotation: 0, maxRotation: 0, autoSkip: true }, grid: { display: false }, border: { display: false } },
      y: { beginAtZero: true, ticks: { color: colors.muted, font, ...(format ? { format } : {}) }, grid: { color: colors.gridLine ?? colors.grid, lineWidth: 1, drawTicks: false }, border: { display: false } },
    }
  }
  const radial = radialNumberFormat(numbers.values, numbers.style)
  if (kind === 'radar' || kind === 'polarArea')
    options.scales = { r: { ticks: { font, color: colors.muted, ...(radial ? { format: radial } : {}) }, pointLabels: { font, color: colors.text } } }
  if (kind === 'doughnut')
    options.cutout = '72%'
  return options
}

export const STATUS_TONES = ['good', 'warning', 'bad', 'neutral', 'info'] as const
/** The tones that a chart draws. Only `severityTones` gives the last one. */
export const DRAWN_TONES = [...STATUS_TONES, 'routine'] as const

export function categoryColor(tones: unknown, category: string, colors: ChartColors | null): string | undefined {
  if (!tones || typeof tones !== 'object' || !Object.prototype.hasOwnProperty.call(tones, category))
    return
  const tone = (tones as Record<string, unknown>)[category]
  if (typeof tone === 'string' && DRAWN_TONES.some(value => value === tone))
    return colors?.status?.[tone] || undefined
}

/** The labels that Chart.js draws: dates in words on an axis. A click gives the drawn label, so `chartLabel` finds the exact one. */
export function plotLabels(chart: ChartData, kind: ChartKind): string[] {
  return kind === 'bar' || kind === 'line' ? axisLabels(chart.labels, browserLocale()) : chart.labels
}

export function chartLabel(chart: ChartData, kind: ChartKind, drawn: string): string {
  return chart.labels[plotLabels(chart, kind).indexOf(drawn)] ?? drawn
}

/** Does every bar of the chart stand for a category of its own? Then a tone names an x value, and not a series. */
export function hasToneByBar(chart: ChartData): boolean {
  return chart.datasets.length === 1 && chart.datasets[0]?.category === undefined
}

/** The data that goes to Chart.js: the plotting numbers only. A decimal becomes a float here and nowhere else. */
export function plotData(chart: ChartData, kind: ChartKind, colors: ChartColors, slotFor = createColorSlots(), tones?: unknown, earlier = createEarlierSeries()(chart.datasets, undefined), open: OpenPeriod | null = null) {
  const palette = colors.palette
  const slices = kind === 'pie' || kind === 'doughnut' || kind === 'polarArea'
  const slicePalette = kind === 'polarArea' ? colors.fills : palette
  const sliceColors = slices ? chart.labels.map((label) => {
    const slot = slotFor(`slice:${label}`) % palette.length
    return categoryColor(tones, label, colors) ?? slicePalette[slot]
  }) : null
  const datasets = chart.datasets.map((d) => {
    const tone = d.category === undefined ? undefined : categoryColor(tones, d.category, colors)
    const present = !slices && !tone ? earlier.get(d.key) : undefined
    // An earlier period takes no palette slot of its own: it follows the colour of the present one.
    const slot = slices ? 0 : slotFor(`dataset:${present ?? d.key}`) % palette.length
    const quiet = present === undefined ? undefined : quietTone(palette[slot] ?? '', colors.surface)
    const color = quiet ? quiet.line : tone ?? palette[slot]
    const bars = kind === 'bar' && hasToneByBar(chart) ? chart.labels.map(label => categoryColor(tones, label, colors) ?? color) : []
    const barColors = bars.some(bar => bar !== color) ? bars : undefined
    const backgroundColor = slices
      ? sliceColors
      : quiet ? (kind === 'radar' ? 'transparent' : quiet.fill)
      : barColors ?? (kind === 'radar' || (kind === 'line' && chart.datasets.length === 1) ? tone ?? colors.fills[slot] : color)
    return {
      label: d.label,
      data: d.data,
      backgroundColor,
      borderColor: slices ? colors.surface : kind === 'bar' ? quiet?.outline ?? barColors ?? color : color,
      ...(kind === 'line' ? {
        borderWidth: quiet ? COMPARED_LINE.earlier : earlier.size > 0 ? COMPARED_LINE.present : 2,
        ...(quiet ? { borderDash: COMPARED_LINE.dash, order: 1 } : {}),
        pointRadius: loneRadius(d.data),
        pointHoverRadius: 4,
        pointHitRadius: 10,
        // The curve goes through the points and never past them, so it shows no high or low that the data does not have.
        cubicInterpolationMode: 'monotone' as const,
        fill: chart.datasets.length === 1 && !tone,
      } : {}),
      ...(kind === 'bar' ? { borderRadius: 4, maxBarThickness: 32, borderWidth: quiet?.outline ? 1 : 0 } : {}),
      ...(slices ? { borderWidth: 2 } : {}),
    }
  })
  return { labels: plotLabels(chart, kind), datasets: open ? openDatasets(chart, kind, datasets, colors.surface, open) : datasets }
}

/** A value without a connecting segment needs a marker to remain visible. */
const loneRadius = (data: Array<number | null>) => data.map((value, i) => value !== null && (data[i - 1] ?? null) === null && (data[i + 1] ?? null) === null ? 3 : 0)

type Plotted = { label: string, data: Array<number | null>, backgroundColor?: unknown, borderColor?: unknown, borderWidth?: unknown, pointRadius?: number | number[] } & Record<string, unknown>

/**
 * The datasets with the period that is not over: a light bar with an outline, or a hollow point after a line that ends
 * before it. A line to the open value would look like a fall. The point is a dataset of its own behind the others.
 */
function openDatasets(chart: ChartData, kind: ChartKind, datasets: Plotted[], surface: string, { index, keys }: OpenPeriod): Plotted[] {
  const at = <T>(value: T, rest: T) => chart.labels.map((_, i) => i === index ? value : rest)
  const each = (value: unknown) => chart.labels.map((_, i) => Array.isArray(value) ? value[i] as unknown : value)
  const tails: Plotted[] = []
  const drawn = datasets.map((dataset, d) => {
    const color = String(each(dataset.borderColor)[index])
    if (!keys.has(chart.datasets[d]?.key ?? '') || !['bar', 'line'].includes(kind))
      return dataset
    if (kind === 'bar')
      return { ...dataset, backgroundColor: each(dataset.backgroundColor).map((fill, i) => i === index ? openFill(color, surface) : fill), borderColor: each(dataset.borderColor), borderWidth: at(1.5, 0) }
    tails.push({
      label: dataset.label, data: dataset.data.map((value, i) => i === index ? value : null), borderColor: color, fill: false,
      pointRadius: 4, pointHoverRadius: 5, pointHitRadius: 10, pointBackgroundColor: surface, pointBorderColor: color, pointBorderWidth: 2,
    })
    const data = dataset.data.map((value, i) => i === index ? null : value)
    return { ...dataset, data, pointRadius: loneRadius(data) }
  })
  return [...drawn, ...tails]
}

/** The cell behind a click on a point: the exact cell, else the plotted number. */
export function exactValue(chart: ChartData, label: string, datasetLabel: string, plotted: unknown): unknown {
  const index = chart.labels.indexOf(label)
  const dataset = chart.datasets.find(d => d.label === datasetLabel)
  const cell = index < 0 || !dataset ? undefined : dataset.exact[index]
  return cell === undefined || cell === null ? plotted : cell
}

/** The rows of the text alternative: the labels with one exact cell per dataset. */
export function chartTable(chart: ChartData): { head: string[], rows: Array<{ label: string, values: Array<NumericCell | null> }> } {
  return {
    head: chart.datasets.map(d => d.label),
    rows: chart.labels.map((label, i) => ({ label, values: chart.datasets.map(d => d.exact[i] ?? null) })),
  }
}

/** The check for the helper: a ready frame that the chart cannot draw becomes an error before `ready`. */
export function validateChart(data: unknown, config: TileConfig): TileError | null {
  const kind = readChartKind(config.options)
  if (kind.error)
    return kind.error
  const result = buildChartData(data, readChartFields(config.fields))
  if (result.error)
    return result.error
  if (config.options.size === 'values' && (!['pie', 'doughnut', 'polarArea'].includes(kind.kind) || result.chart?.datasets.length !== 1 || readChartFields(config.fields).series !== null))
    return { code: 'invalid_options', message: 'size values requires a pie, doughnut or polarArea with one measure and no series.' }
  return null
}
