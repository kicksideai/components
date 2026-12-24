// SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
import { axisKind } from './axis-labels'
import { browserLocale } from './format'
import { largest } from './extent'
import { isTimeNames } from './open-period'

/**
 * A category axis shows every label. Only names of times, such as months, leave out labels between. The plan takes the first form that fits the plot: one line, up to three lines,
 * horizontal bars, or turned labels. A name that is still too long ends with an ellipsis; the tooltip and the text
 * alternative keep the full name.
 */
export interface CategoryPlan {
  mode: 'flat' | 'wrap' | 'bars' | 'turn' | 'skip'
  /** The text of each label, one entry for each line. */
  lines: string[][]
  /** The most room for the text of one label, in px along the text. */
  labelWidth: number
  /** The room between the axis and the edge of the plot that the labels need, in px. */
  extent: number
  /** Names of times show only each second or third label. The others are empty. */
  every?: number
  /** The plot scrolls sideways when the tile is narrower than this. */
  minWidth: number
  /** The plot height that leaves room for the data above the labels, in px. */
  minHeight: number
  /** The plot height at which the bars lie down, in px. A row that takes the height of its content gives it. */
  wanted?: number
  /** The plot is low, so the value axis takes fewer lines. */
  low?: boolean
}

export interface CategoryPlot {
  width: number
  height: number
  /** Bars can lie down; a line or an area cannot. */
  bars: boolean
  measure: (text: string) => number
}

/** The room of the value axis beside the plot, in px. */
export const VALUE_AXIS = 68
/** The room of the value axis and its unit below horizontal bars, in px. */
const VALUE_AXIS_BELOW = 44
/** The unit above the plot and the least height of the data itself, in px. */
const DATA_HEIGHT = 32 + 64
const LINE = 15
const GAP = 8
const MAX_LINES = 3
/** One bar with its one-line label, in px. */
const BAR_ROW = 22
/** More bars than this would make a tile taller than a screen, so a chart does not ask for their height. */
const MAX_WANTED_ROWS = 40
/** One label that is turned by 45 degrees, in px. */
const TURNED = 20
export const TURN_DEGREES = 45

/** True for names. Dates and evenly rising numbers (hours, years) are a scale: a reader can fill in a label that is left out. */
export function isNameAxis(labels: readonly string[]): boolean {
  if (labels.length === 0 || axisKind(labels) !== null)
    return false
  if (labels.length < 2 || !labels.every(label => /^-?\d+(?:\.\d+)?$/.test(label)))
    return true
  const numbers = labels.map(Number)
  const step = numbers[1]! - numbers[0]!
  return step <= 0 || numbers.some((value, i) => i > 0 && Math.abs(value - numbers[i - 1]! - step) > 1e-9)
}

/** The text in lines of at most `room` px, broken at spaces only, or null when a word or the number of lines is too large. */
function wrap(text: string, room: number, most: number, measure: CategoryPlot['measure']): string[] | null {
  const lines: string[] = []
  for (const word of text.split(/\s+/)) {
    const last = lines[lines.length - 1]
    if (measure(word) > room)
      return null
    if (last !== undefined && measure(`${last} ${word}`) <= room)
      lines[lines.length - 1] = `${last} ${word}`
    else
      lines.push(word)
  }
  return lines.length <= most ? lines : null
}

function shorten(text: string, room: number, measure: CategoryPlot['measure']): string {
  if (measure(text) <= room)
    return text
  const letters = Array.from(text)
  while (letters.length > 1 && measure(`${letters.join('').trimEnd()}…`) > room)
    letters.pop()
  return `${letters.join('').trimEnd()}…`
}

export function planCategoryAxis(names: readonly string[], plot: CategoryPlot): CategoryPlan | null {
  const labels = [...new Set(names)]
  if (!isNameAxis(labels))
    return null
  const { measure } = plot
  const count = labels.length
  const flat = labels.map(label => [label])
  // The first draw comes before the first measurement.
  if (!Number.isFinite(plot.width) || plot.width <= 0)
    return { mode: 'flat', lines: flat, labelWidth: Infinity, extent: LINE + GAP, minWidth: 0, minHeight: 0 }
  const widest = largest(labels.map(measure))
  const room = (plot.width - VALUE_AXIS) / count - GAP
  if (widest <= room)
    return { mode: 'flat', lines: flat, labelWidth: room, extent: LINE + GAP, minWidth: 0, minHeight: 0 }
  const wrapped = labels.map(label => wrap(label, room, MAX_LINES, measure))
  if (wrapped.every(lines => lines !== null)) {
    const most = largest(wrapped.map(lines => lines!.length))
    return { mode: 'wrap', lines: wrapped as string[][], labelWidth: room, extent: most * LINE + GAP, minWidth: 0, minHeight: DATA_HEIGHT + most * LINE + GAP }
  }
  const lying = count * BAR_ROW + VALUE_AXIS_BELOW
  const wish = plot.bars && count <= MAX_WANTED_ROWS ? { wanted: lying } : {}
  // The browser rounds the height of a box to a part of a pixel.
  if (plot.bars && plot.height + 0.5 >= lying) {
    const labelWidth = Math.ceil(Math.min(widest, plot.width * 0.4))
    return { mode: 'bars', lines: labels.map(label => [shorten(label, labelWidth, measure)]), labelWidth, extent: labelWidth + GAP, minWidth: 0, minHeight: lying, ...wish }
  }
  if (isTimeNames(labels, browserLocale())) {
    const slot = Math.max(1, room + GAP)
    const every = Math.min(count, Math.ceil((widest + GAP) / slot))
    return { mode: 'skip', every, lines: labels.map((label, i) => [i % every === 0 ? label : '']), labelWidth: every * slot - GAP, extent: LINE + GAP, minWidth: 0, minHeight: 0, ...wish }
  }
  const minWidth = count * TURNED + VALUE_AXIS
  const slope = Math.SQRT1_2
  // The first label reaches to the left below the value axis, and the labels leave most of the height to the plot.
  const reach = Math.min(Math.max(plot.height * 0.35, 60), 56 + (Math.max(plot.width, minWidth) - VALUE_AXIS) / count / 2)
  const labelWidth = Math.ceil(Math.min(widest, reach / slope - LINE))
  const extent = Math.ceil((labelWidth + LINE) * slope) + GAP
  return {
    mode: 'turn', labelWidth, extent, minHeight: DATA_HEIGHT + extent, minWidth: minWidth > plot.width ? minWidth : 0,
    lines: labels.map(label => [shorten(label, labelWidth, measure)]),
    low: plot.height - extent < 150,
    ...wish,
  }
}

let canvas: CanvasRenderingContext2D | null | undefined

/** Text width at the 12 px of both chart libraries. Without a canvas (tests) it is an estimate on the wide side. */
export function measureLabel(fontFamily?: string): (text: string) => number {
  if (canvas === undefined)
    canvas = typeof document === 'undefined' ? null : document.createElement('canvas').getContext?.('2d') ?? null
  const context = canvas
  return (text) => {
    if (!context?.measureText)
      return Array.from(text).length * 7
    context.font = `12px ${fontFamily || 'sans-serif'}`
    return context.measureText(text).width
  }
}

/**
 * Chart.js options with the plan. The data keeps its full labels on a hidden axis, so the tooltip and the click event give
 * the full name. A second axis carries the drawn labels.
 */
export function chartCategoryAxis(options: Record<string, unknown>, plan: CategoryPlan | null): Record<string, unknown> {
  const scales = options.scales as { x: Record<string, unknown>, y: Record<string, unknown> } | undefined
  if (!plan || !scales)
    return options
  const down = plan.mode === 'bars'
  const turn = plan.mode === 'turn' ? TURN_DEGREES : 0
  const names = {
    ...scales.x, type: 'category', axis: down ? 'y' : 'x', position: down ? 'left' : 'bottom', offset: true,
    labels: plan.lines.map(lines => lines.length === 1 ? lines[0] : lines),
    ticks: { ...(scales.x.ticks as object), autoSkip: false, minRotation: turn, maxRotation: turn },
  }
  const full = { type: 'category', display: false, offset: true }
  return down
    ? { ...options, indexAxis: 'y', scales: { y: full, x: { ...scales.y, ticks: { ...(scales.y.ticks as object), maxRotation: 0 } }, names } }
    : { ...options, scales: { x: full, y: scales.y, names } }
}

type Axis = Record<string, unknown> & { axisLabel?: Record<string, unknown> }
type Series = Record<string, unknown> & { encode?: Record<string, unknown>, markLine?: { data: Array<Record<string, unknown>> } }

/** The same plan for an ECharts option. The element wraps and shortens the labels itself, at the width of the plan. */
export function echartsCategoryAxis(option: Record<string, unknown>, plan: CategoryPlan | null): Record<string, unknown> {
  const names = option.xAxis as Axis | undefined
  const values = option.yAxis as Axis | undefined
  const grid = option.grid as Record<string, number> | undefined
  if (!plan || !names || !values || !grid)
    return option
  const limit = Number.isFinite(plan.labelWidth)
    ? { width: Math.floor(plan.labelWidth) + (plan.mode === 'wrap' ? 0 : 4), overflow: plan.mode === 'wrap' ? 'break' : 'truncate', ellipsis: '…', lineHeight: LINE } : {}
  const { showMinLabel: _min, showMaxLabel: _max, ...label } = names.axisLabel ?? {}
  const axis = {
    ...names, boundaryGap: true,
    axisLabel: { ...label, ...limit, interval: (plan.every ?? 1) - 1, hideOverlap: false, rotate: plan.mode === 'turn' ? TURN_DEGREES : 0 },
  }
  if (plan.mode !== 'bars')
    return { ...option, xAxis: axis, yAxis: plan.low ? { ...values, splitNumber: 2 } : values, grid: { ...grid, bottom: Math.max(grid.bottom ?? 0, plan.extent + (plan.mode === 'flat' || plan.mode === 'skip' ? 0 : 4)) } }
  const { width: _width, overflow: _overflow, ...valueLabel } = values.axisLabel ?? {}
  return {
    ...option,
    yAxis: { ...axis, inverse: true },
    xAxis: { ...values, axisLabel: { ...valueLabel, hideOverlap: true } },
    grid: { ...grid, left: plan.extent + 8, right: 24, top: 8, bottom: 28 },
    series: (option.series as Series[]).map(series => ({
      ...series,
      ...(series.encode ? { encode: { ...series.encode, x: series.encode.y, y: series.encode.x } } : {}),
      ...(series.itemStyle ? { itemStyle: { ...(series.itemStyle as object), borderRadius: [0, 4, 4, 0] } } : {}),
      ...(series.markLine ? { markLine: { ...series.markLine, data: series.markLine.data.map(({ xAxis, ...item }) => ({ ...item, yAxis: xAxis })) } } : {}),
    })),
  }
}
