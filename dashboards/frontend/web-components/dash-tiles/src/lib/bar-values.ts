// SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
import type { ChartData } from './chart.ts'
import { largest } from './extent.ts'
import { numberGroup } from './number-style.ts'
import { chartPairChanges, echartsPairChanges } from './pair-change.ts'
import type { ChangeColors, PairChange } from './pair-change.ts'

/**
 * The value of each bar of one measure at its end, for example "10" beside the short bar of the urgent tickets. Lying bars
 * use the texts of pair-change.ts; on standing bars the text stands above the bar. The text of a negative bar stands on the
 * other side of the zero line, where it covers neither a bar nor a name.
 */

/** A chart with more names is dense, so it shows its values only on request. */
const MAX_NAMES = 12
/** The least space between two texts side by side, and the one between a bar and its text, in px. */
const GAP = 4
/** The height of a text of 12 px. */
const LINE = 14.4
/** The space beside the texts of the value axis, and the one at the other edge, in px. */
const AXIS_GAP = 24
/** The most of the plot that the longest text may take from lying bars. */
const TEXT_SHARE = 0.4

export interface BarRoom {
  width: number
  height: number
  /** The room of the axis beside the plot. */
  left: number
  lying: boolean
  measure: (text: string) => number
  locale?: string
}

/** One text for each label, null for a missing value, or null for a chart without them: `compare`, several series, many names, or no room for all texts. */
export function barValues(chart: ChartData, options: Record<string, unknown>, { width, left, lying, measure, locale }: BarRoom): Array<PairChange | null> | null {
  const [only, ...more] = chart.datasets
  if (options.show_values === false || !only || more.length > 0 || (chart.labels.length > MAX_NAMES && options.show_values !== true))
    return null
  const write = numberGroup(only.exact.filter(value => value !== null), options, locale)
  const texts = only.exact.map((value, i) => value === null ? null : { text: write(value).text, bad: false, value: Math.max(0, only.data[i] ?? 0) })
  const widest = largest(texts.map(item => item ? measure(item.text) : 0), 0)
  // The texts of the value axis beside standing bars are about as wide as the widest value.
  const plot = width - (lying ? left : Math.max(left, widest + AXIS_GAP))
  return plot > 0 && Number.isFinite(plot) && widest <= (lying ? plot * TEXT_SHARE : plot / chart.labels.length - GAP) ? texts : null
}

/** Chart.js options with the values. Each one is the one label of an axis of its own, which crosses the plot at the end of its bar. */
export function chartBarValues(options: Record<string, unknown>, chart: ChartData, values: ReadonlyArray<PairChange | null> | null, room: BarRoom, colors: ChangeColors): Record<string, unknown> {
  const scales = options.scales as Record<string, { ticks?: { font?: unknown } }> | undefined
  if (!values || !scales)
    return options
  if (room.lying)
    return chartPairChanges(options, chart, values, room.width, room.left, colors, room.measure)
  const axes = values.flatMap((item, column) => item ? [[`value${column}`, {
    type: 'category', axis: 'x', position: { y: item.value }, offset: true, labels: chart.labels.map((_, i) => i === column ? item.text : ''),
    grid: { display: false, drawTicks: false }, border: { display: false },
    ticks: { font: (scales.x ?? scales.names)?.ticks?.font, color: colors.quiet, autoSkip: false, minRotation: 0, maxRotation: 0, align: 'center', padding: -(LINE + GAP), showLabelBackdrop: true, backdropColor: colors.surface, backdropPadding: 0 },
  }]] : [])
  return { ...options, layout: { padding: { top: Math.ceil(LINE + GAP) } }, scales: { ...scales, ...Object.fromEntries(axes) as object } }
}

/** The finished option of ECharts with the values as labels of the bars. */
export function echartsBarValues(option: Record<string, unknown>, chart: ChartData, values: ReadonlyArray<PairChange | null> | null, room: BarRoom, colors: ChangeColors): Record<string, unknown> {
  if (!values)
    return option
  if (room.lying)
    return echartsPairChanges(option, chart, values, room, colors, room.measure)
  const grid = option.grid as { top?: number } | undefined
  const rows = (option.dataset as { source?: unknown[] } | undefined)?.source ?? []
  const name = chart.datasets[0]?.label
  return {
    ...option,
    grid: { ...grid, top: Math.max(grid?.top ?? 0, Math.ceil(LINE + GAP) + 2) },
    series: (option.series as Array<Record<string, unknown>>).map((series) => {
      const items = (Array.isArray(series.data) ? series.data : rows.map(value => ({ value }))) as Array<Record<string, unknown>>
      return series.name !== name ? series : {
        ...series,
        data: items.map((item, i) => values[i] ? { ...item, label: { show: true, formatter: values[i].text, position: 'top', distance: GAP, backgroundColor: colors.surface, color: colors.quiet, fontSize: 12, fontWeight: 'normal' } } : item),
      }
    }),
  }
}
