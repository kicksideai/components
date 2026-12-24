// SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
import type { TileError } from '@kickside/dashboards-tile-helper'
import { axisKind, axisLabels } from './axis-labels.ts'
import { largest, smallest } from './extent.ts'
import { asNumber, asNumericCell, asText, fieldIndex, mismatch, nameList, readFrame } from './frame.ts'
import type { NumericCell } from './frame.ts'
import { formatReading } from './kpi.ts'
import { calendarLabels } from './open-period.ts'

/** The small line of a number card: one measure over time or over ordered names. */
export interface TrendPoint {
  name: string
  value: number | null
  exact: NumericCell | null
}

const NUMERIC = ['number', 'decimal']
const DAY_MS = 86_400_000

/** The points of the `trend` input. `fields.trend_x` and `fields.trend_y` name its fields; by default the types tell them. `measure` is the name of the number. */
export function readTrend(data: unknown, fields: Record<string, unknown>): { points: TrendPoint[] | null, measure?: string, error: TileError | null } {
  const { frame, error } = readFrame(data)
  if (!frame)
    return { points: null, error }
  const [xName] = nameList(fields.trend_x)
  const [yName] = nameList(fields.trend_y)
  for (const name of [xName, yName]) {
    if (name !== undefined && fieldIndex(frame, name) < 0)
      return { points: null, error: mismatch(`The frame has no field "${name}".`, name) }
  }
  const y = yName === undefined ? frame.fields.findIndex(field => field.name !== xName && NUMERIC.includes(field.type)) : fieldIndex(frame, yName)
  const others = frame.fields.map((_, i) => i).filter(i => i !== y)
  const x = xName === undefined ? others.find(i => !NUMERIC.includes(frame.fields[i]?.type ?? '')) ?? others[0] : fieldIndex(frame, xName)
  if (y < 0 || x === undefined)
    return { points: null, error: mismatch('The trend needs a time or a name, and one number.') }
  const broken = frame.rows.find(row => row[y] !== null && row[y] !== undefined && asNumber(row[y]) === null)
  if (broken)
    return { points: null, error: mismatch(`The field "${frame.fields[y]?.name}" is not a number.`, frame.fields[y]?.name) }
  const points = frame.rows.map(row => ({ name: asText(row[x]) ?? '', value: asNumber(row[y]), exact: asNumericCell(row[y]) }))
  // A source often answers with the latest date first. A line always runs to the latest one.
  if (axisKind(points.map(point => point.name)) !== null)
    points.sort((a, b) => a.name < b.name ? -1 : a.name > b.name ? 1 : 0)
  return { points, measure: frame.fields[y]?.name, error: null }
}

/** The first and the last x value for a reader: dates as a table writes them in a compact column, names as they are. */
export function trendEnds(points: TrendPoint[], locale?: string): string[] {
  const names = axisLabels(calendarLabels(points.map(point => point.name)), locale)
  return names.length < 2 ? names : [names[0] ?? '', names[names.length - 1] ?? '']
}

function unitOf(names: string[]): string {
  const kind = axisKind(names)
  if (kind === 'month')
    return 'months'
  if (kind !== 'day')
    return 'points'
  const steps = new Set(names.slice(1).map((name, i) => (Date.parse(name) - Date.parse(names[i] ?? '')) / DAY_MS))
  return steps.size !== 1 ? 'points' : steps.has(1) ? 'days' : steps.has(7) ? 'weeks' : 'points'
}

/** The line in words, for example "Trend of 12 months, from $3.3M to $2.9M". */
export function trendText(points: TrendPoint[], style: Parameters<typeof formatReading>[1], locale?: string): string {
  const known = points.filter(point => point.exact !== null)
  const show = (point: TrendPoint | undefined) => formatReading(point?.exact ?? null, style, locale)
  return `Trend of ${points.length} ${unitOf(points.map(point => point.name))}, from ${show(known[0])} to ${show(known[known.length - 1])}`
}

export interface TrendShape {
  line: string
  area: string
  last: { x: number, y: number }
}

/** Room for the stroke above the highest value, and for the light area below the lowest one, in percent. */
const TOP = 8
const BOTTOM = 80

/**
 * The line and its area in a box of 100 by 100, or null for fewer than two readings. A missing value breaks the line. With
 * `openEnd` both end before the last point, whose period is not over: a line to it would look like a fall.
 */
export function trendShape(points: TrendPoint[], openEnd = false): TrendShape | null {
  const values = points.flatMap(({ value }) => value === null ? [] : [value])
  if (values.length < 2)
    return null
  const low = smallest(values)
  const high = largest(values)
  const round = (value: number) => Math.round(value * 100) / 100
  const runs: Array<Array<{ x: number, y: number }>> = [[]]
  points.forEach(({ value }, i) => {
    if (value === null)
      runs.push([])
    else
      runs[runs.length - 1]?.push({ x: round(i / (points.length - 1) * 100), y: high === low ? 50 : round(BOTTOM - (value - low) / (high - low) * (BOTTOM - TOP)) })
  })
  const final = runs.filter(run => run.length > 0).pop()
  const last = openEnd ? final?.pop() : final?.[final.length - 1]
  const drawn = runs.filter(run => run.length > 0)
  // The round end of a line without a length is a dot.
  const path = (run: Array<{ x: number, y: number }>) => `M${run.map(({ x, y }) => `${x},${y}`).join('L')}${run.length === 1 ? 'h0' : ''}`
  return last === undefined ? null : {
    line: drawn.map(path).join(''),
    area: drawn.filter(run => run.length > 1).map(run => `${path(run)}L${run[run.length - 1]?.x},100L${run[0]?.x},100Z`).join(''),
    last,
  }
}
