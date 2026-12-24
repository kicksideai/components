// SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
import type { CategoryPlan } from './category-axis.ts'
import { largest } from './extent.ts'
import { placeText } from './place-text.ts'
import type { Line, Place } from './place-text.ts'

/**
 * The text at the hollow point of a period that is not over, for example "Dec so far". It stands in the plot, off all lines.
 * Both chart libraries take their options as JSON, so the place is computed here from the parts of the chart.
 */

/** The height of one line of text in a plot, in px. */
export const TEXT_HEIGHT = 14

export interface OpenPlot {
  /** The place of the open period on the x axis. */
  index: number
  /** The datasets with an open last point. */
  open: readonly number[]
  /** The x place of each label, from 0 to 1. */
  xs: readonly number[]
  values: ReadonlyArray<ReadonlyArray<number | null>>
  scale: { min: number, max: number }
  /** The size of the plot between its axes, in px. */
  area: { width: number, height: number }
  /** The x place of each mark of the author, from 0 to 1. */
  marks?: readonly number[]
}

export interface OpenLabel {
  text: string
  dataset: number
  value: number
  width: number
  place: Place
  /** The open point, in px. */
  point: { x: number, y: number }
}

/** The text at the highest open point, or null when there is no free place for it. */
export function placeOpenLabel(text: string, { index, open, xs, values, scale, area, marks = [] }: OpenPlot, measure: (text: string) => number): OpenLabel | null {
  if (!(area.width > 0 && area.height > 0 && Number.isFinite(area.width)))
    return null
  const x = (i: number) => (xs[i] ?? 0) * area.width
  const y = (value: number) => (scale.max - value) / (scale.max - scale.min) * area.height
  const ends = open.flatMap((dataset) => {
    const value = values[dataset]?.[index]
    return typeof value === 'number' ? [{ dataset, value, point: { x: x(index), y: y(value) } }] : []
  }).sort((a, b) => a.point.y - b.point.y)
  const lines: Line[] = values.map((row, dataset) => row.map((value, i) => value === null || (i === index && open.includes(dataset)) ? null : { x: x(i), y: y(value) }))
  const width = Math.ceil(measure(text)) + 2
  for (const { dataset, value, point } of ends) {
    const others: Line[] = ends.filter(end => end.dataset !== dataset).map(end => [{ x: end.point.x, y: end.point.y - 4 }, { x: end.point.x, y: end.point.y + 4 }])
    const place = placeText(point, { width, height: TEXT_HEIGHT }, area, [...lines, ...others, ...marks.map(mark => [{ x: mark * area.width, y: 0 }, { x: mark * area.width, y: area.height }])])
    if (place)
      return { text, dataset, value, width, place, point }
  }
  return null
}

/**
 * The size of a Chart.js plot between its axes. The element does not tell it, so it comes from the texts of the axes: each
 * text has a line of 14.4 px, with 3 px on both sides and a tick of 8 px below the plot.
 */
export function chartPlotArea(size: { width: number, height: number }, { plan, labels, texts, measure }: {
  plan: CategoryPlan | null
  labels: readonly string[]
  /** The labels of the value axis. */
  texts: readonly string[]
  measure: (text: string) => number
}): { width: number, height: number } {
  const left = largest(texts.map(measure)) + 6
  const lines = largest(plan?.lines.map(({ length }) => length) ?? [], 1)
  const below = plan?.mode === 'turn' ? plan.extent : lines * 14.4 + 14
  // The last date stands below the edge of the plot, so a half of it is beside the plot.
  const right = plan ? 0 : measure(labels[labels.length - 1] ?? '') / 2
  return { width: size.width - left - right, height: size.height - 8 - below }
}

/** The slots of the axis that carries the text. One slot is half a percent of the plot. */
const SLOTS = 200

/**
 * Chart.js options with the text. An axis of its own crosses the plot at the value of the open point. It has one label and
 * takes no room.
 */
export function chartOpenLabel(options: Record<string, unknown>, label: OpenLabel | null, scale: { min: number, max: number, step: number } | null, width: number, surface = 'transparent'): Record<string, unknown> {
  const scales = options.scales as Record<string, Record<string, unknown>> | undefined
  if (!scales?.y || !label || !scale)
    return options
  const { font, color } = scales.x?.ticks as Record<string, unknown> ?? (scales.names?.ticks as Record<string, unknown>)
  const { place, point, text } = label
  const toEnd = place.left + label.width / 2 > width / 2
  const slot = Math.round((toEnd ? place.left + label.width : place.left) / width * SLOTS)
  return {
    ...options,
    scales: {
      ...scales,
      y: { ...scales.y, min: scale.min, max: scale.max, ticks: { ...(scales.y.ticks as object), stepSize: scale.step } },
      open: {
        type: 'category', axis: 'x', position: { y: label.value }, offset: false,
        labels: Array.from({ length: SLOTS + 1 }, (_, i) => i === slot ? text : ''),
        grid: { display: false, drawTicks: false }, border: { display: false },
        // The text is 12 px with a line height of 1.2, and Chart.js starts it below the axis.
        ticks: { font, color, autoSkip: false, minRotation: 0, maxRotation: 0, align: toEnd ? 'end' : 'start', padding: Math.round((place.middle - point.y - 7.2) * 10) / 10, showLabelBackdrop: true, backdropColor: surface, backdropPadding: 0 },
      },
    },
  }
}
