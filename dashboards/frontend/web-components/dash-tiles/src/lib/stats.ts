// SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
import type { TileError } from '@kickside/dashboards-tile-helper'
import { isFrame, mismatch } from './frame'
import { yesNo } from './format'
import { readKpi, readingGroup } from './kpi'
import type { ReadingItem } from './kpi'
import { statusCell } from './table'
import type { StatusTone } from './table'

/** A text of this length or less fits the column of a number. */
const SHORT_TEXT = 20
/** The most items that a wide strip holds on one row without the option `columns`: 956 px with 128 px and a gap for each. */
const WIDE_ITEMS = 6

export interface StatsItem extends Omit<ReadingItem, 'format'> {
  format?: ReadingItem['format'] | 'status'
  /** The tone of each value of a status, as in a table column. */
  tones?: Record<string, unknown>
  /** The field with the earlier reading. It adds the change to the item. */
  previous?: string
  good_direction?: 'up' | 'down'
}

/** The options that only a number has. An item with one of them reads a number, so a text there is a mistake. */
const NUMBER_OPTIONS = ['format', 'currency', 'decimals', 'unit', 'prefix', 'previous'] as const

/** The words of an item, or null when its reading is a number or is missing: a status with its tone, yes or no, or a plain text. */
export function readWords(data: unknown, item: StatsItem): { text: string, tone?: StatusTone } | null {
  const value = typeof data === 'object' && data !== null && Object.prototype.hasOwnProperty.call(data, item.field) ? (data as Record<string, unknown>)[item.field] : null
  if (item.format === 'status') {
    const { text, tone } = statusCell(value, item.tones ?? {})
    return tone && text.trim() !== '' ? { text, tone } : null
  }
  if (typeof value === 'boolean')
    return { text: yesNo(value) }
  const words = typeof value === 'string' && value.trim() !== '' && !/^-?\d+(\.\d+)?$/.test(value) && !NUMBER_OPTIONS.some(option => item[option] !== undefined)
  return words ? { text: value } : null
}

/** A text to read, such as a note of the shift. It needs more room than a status, yes or no, or a short name. */
export function isNote(data: unknown, item: StatsItem): boolean {
  const value = (data as Record<string, unknown> | null)?.[item.field]
  return item.format !== 'status' && typeof value === 'string' && (readWords(data, item)?.text.trim().length ?? 0) > SHORT_TEXT
}

/**
 * The columns of a wide strip with a note, or undefined for a strip without one or with more than one row. A note takes the
 * free width, and the other items take the width of their content.
 */
export function noteTracks(notes: boolean[], columns?: unknown): string | undefined {
  return notes.includes(true) && notes.length <= (typeof columns === 'number' ? columns : WIDE_ITEMS)
    ? notes.map(note => note ? 'minmax(14rem, 1fr)' : 'fit-content(12rem)').join(' ') : undefined
}

/** The texts of the numbers of a strip. Readings of one format and one unit take one style. */
export function stripNumbers(data: unknown, items: StatsItem[], locale?: string) {
  const unitOf = ({ format, currency, decimals, unit, prefix }: StatsItem) => JSON.stringify([format, currency, decimals, unit, prefix])
  const read = (item: StatsItem, field = item.field) => item.format === 'status' || readWords(data, item) ? null : readKpi(data, field).value
  return items.map((item) => {
    const values = items.filter(other => unitOf(other) === unitOf(item)).map(other => read(other)).filter(value => value !== null)
    const value = read(item)
    const before = item.previous === undefined ? null : read(item, item.previous)
    return { value, before, shown: readingGroup(values, item as ReadingItem, locale)(value, before) }
  })
}

/** Stats reads named numbers, booleans and texts of one record; null cells remain missing readings. */
export function validateStats(data: unknown, items: StatsItem[]): TileError | null {
  if (typeof data !== 'object' || data === null || Array.isArray(data) || isFrame(data))
    return mismatch('The data is not a record.')
  return items.flatMap(item => [
    readWords(data, item) || (item.format === 'status' && Object.prototype.hasOwnProperty.call(data, item.field)) ? null : readKpi(data, item.field).error,
    item.previous === undefined ? null : readKpi(data, item.previous).error,
  ]).find(Boolean) ?? null
}
