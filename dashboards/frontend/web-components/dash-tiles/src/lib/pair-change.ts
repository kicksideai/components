// SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
import type { NumericCell } from './frame.ts'
import type { ChartData } from './chart.ts'
import { plotScale, writesSteps } from './currency-axis.ts'
import { BAR_MAX } from './echarts.ts'
import { smallest } from './extent.ts'
import { kpiDelta } from './kpi.ts'
import type { OpenPeriod } from './open-period.ts'

/**
 * The change of each pair of bars that lie down, for example "↑ 12.0%", at the end of the longer bar. The text takes its room
 * from the plot, so no text is cut.
 */

/** A chart with more names is dense, so it shows its changes only on request. */
const MAX_NAMES = 12
/** The space between a bar and its text, and the one between the text and the edge of the chart, in px. */
const GAP = 6
const EDGE = 4

export interface PairChange {
  text: string
  /** The change goes against the good direction. */
  bad: boolean
  /** The value at the end of the longer bar. */
  value: number
}

export function pairChange(current: NumericCell | null, previous: NumericCell | null, goodDirection: unknown = 'up', style: { format?: unknown, unit?: unknown, decimals?: unknown } = {}): Omit<PairChange, 'value'> | null {
  if (current === null)
    return null
  if (previous === null || Number(previous) === 0)
    return Number(current) === 0 ? null : { text: 'new', bad: false }
  const delta = kpiDelta(current, previous, goodDirection, style)
  if (!delta)
    return null
  return { text: `${{ up: '↑', down: '↓', flat: '→' }[delta.direction]} ${delta.amount}`, bad: delta.tone === 'bad' }
}

/**
 * One change for each label, null where there is none, or null for a chart that shows none. A period that is not over has no
 * change, and neither has the group without a name: it is a gap in the data.
 */
export function pairChanges(chart: ChartData, earlier: ReadonlyMap<string, string>, options: Record<string, unknown>, open: OpenPeriod | null): Array<PairChange | null> | null {
  const before = chart.datasets.find(({ key }) => earlier.has(key))
  const now = chart.datasets.find(({ key }) => key === earlier.get(before?.key ?? ''))
  if (options.show_change === false || chart.datasets.length !== 2 || !before || !now || (chart.labels.length > MAX_NAMES && options.show_change !== true))
    return null
  return chart.labels.map((label, i) => {
    const change = i === open?.index || chart.unnamed?.includes(label) ? null : pairChange(now.exact[i] ?? null, before.exact[i] ?? null, options.good_direction ?? 'up', options)
    return change && { ...change, value: Math.max(0, now.data[i] ?? 0, before.data[i] ?? 0) }
  })
}

interface Scale { min: number, max: number, step?: number }

/** The scale of the bars. Bars that are all zero have the scale from 0 to 1. */
function valueScale(chart: ChartData, width: number, fits?: (scale: { min: number, max: number, step: number }) => boolean): Scale | null {
  const values = chart.datasets.map(({ data }) => data)
  return plotScale(values, width, true, fits) ?? (values.flat().includes(0) ? { min: 0, max: 1, step: 1 } : null)
}

/** The room on the right side of the value axis that the texts need beyond it. `width` is the plot with this room. */
function place(changes: ReadonlyArray<PairChange | null>, scale: Scale, width: number, measure: (text: string) => number) {
  const share = (value: number) => (value - scale.min) / (scale.max - scale.min)
  const plot = smallest(changes.map(change => change ? (width - GAP - measure(change.text) - EDGE) / Math.max(0.01, share(change.value)) : width), width)
  return { share, right: Math.max(0, Math.ceil(width - plot)) }
}

export interface ChangeColors { quiet: string, bad: string, surface: string }

const SLOTS = 200

/**
 * Chart.js options with the changes. Each change is the one label of an axis of its own, which crosses the plot at its pair
 * and takes no room. `left` is the room of the names.
 */
export function chartPairChanges(options: Record<string, unknown>, chart: ChartData, changes: ReadonlyArray<PairChange | null> | null, width: number, left: number, colors: ChangeColors, measure: (text: string) => number): Record<string, unknown> {
  const scales = options.scales as Record<string, Record<string, unknown>> | undefined
  const scale = width > left && Number.isFinite(width) ? valueScale(chart, width - left) : null
  if (!changes || !scales?.x || !scale)
    return options
  const { share, right } = place(changes, scale, width - left, measure)
  const ticks = scales.x.ticks as Record<string, unknown>
  const axes = changes.flatMap((change, row) => change ? [[`change${row}`, {
    type: 'category', axis: 'x', position: { y: row }, offset: false,
    // Two hard spaces keep the text away from its bar. Chart.js has no such setting for one label.
    labels: Array.from({ length: SLOTS + 1 }, (_, i) => i === Math.round(share(change.value) * SLOTS) ? `\u00A0\u00A0${change.text}` : ''),
    grid: { display: false, drawTicks: false }, border: { display: false },
    ticks: { font: ticks.font, color: change.bad ? colors.bad : colors.quiet, autoSkip: false, minRotation: 0, maxRotation: 0, align: 'start', padding: -7.2, showLabelBackdrop: true, backdropColor: colors.surface, backdropPadding: 0 },
  }]] : [])
  return {
    ...options,
    layout: { padding: { right } },
    scales: { ...scales, x: { ...scales.x, min: scale.min, max: scale.max, ticks: { ...ticks, stepSize: scale.step } }, ...Object.fromEntries(axes) as object },
  }
}

type Axis = Record<string, unknown> & { axisLabel?: unknown, min?: number, max?: number }

/** The finished option of ECharts with the changes as labels of the longer bars. */
export function echartsPairChanges(option: Record<string, unknown>, chart: ChartData, changes: ReadonlyArray<PairChange | null> | null, { width, height }: { width: number, height: number }, colors: ChangeColors, measure: (text: string) => number): Record<string, unknown> {
  const grid = option.grid as { left: number, right: number, top: number, bottom: number } | undefined
  const [given, ...more] = [option.xAxis].flat() as Axis[]
  if (!changes || !grid || !given || !(width > grid.left) || !Number.isFinite(width))
    return option
  // The axis with a currency has its fixed steps already.
  const scale = given.min === undefined || given.max === undefined ? valueScale(chart, width - grid.left, writesSteps(given)) : { min: given.min, max: given.max }
  if (!scale)
    return option
  const { right } = place(changes, scale, width - grid.left, measure)
  // The bars of a pair take 0.8 of its row. The text moves from its bar to the middle of the pair.
  const middle = chart.datasets.length < 2 ? 0 : Math.round(Math.min(BAR_MAX, (height - grid.top - grid.bottom) / chart.labels.length * 0.4) / 2)
  const rows = (option.dataset as { source?: unknown[] } | undefined)?.source ?? []
  return {
    ...option,
    grid: { ...grid, right: Math.max(grid.right, right) },
    xAxis: more.length ? option.xAxis : { ...given, min: scale.min, max: scale.max, interval: scale.step },
    series: (option.series as Array<Record<string, unknown>>).map((series) => {
      const own = chart.datasets.findIndex(({ label }) => label === series.name)
      const items = (Array.isArray(series.data) ? series.data : rows.map(value => ({ value }))) as Array<Record<string, unknown>>
      const longer = (row: number) => chart.datasets.every(({ data }, i) => i === own || (chart.datasets[own]?.data[row] ?? -Infinity) > (data[row] ?? -Infinity) || (i > own && chart.datasets[own]?.data[row] === data[row]))
      return own < 0 ? series : {
        ...series,
        data: items.map((item, row) => {
          const change = changes[row]
          return change && longer(row) ? { ...item, label: { show: true, formatter: change.text, position: 'right', distance: GAP, offset: [0, own === 0 ? middle : -middle], backgroundColor: colors.surface, color: change.bad ? colors.bad : colors.quiet, fontSize: 12, fontWeight: 'normal' } } : item
        }),
      }
    }),
  }
}
