// SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
import type { TileError } from '@kickside/dashboards-tile-helper'
import { asNumber, columnLabel, emptyName, fieldIndex, mismatch, nameList, readFrame } from './frame.ts'
import type { Frame, FrameField, NumericCell } from './frame.ts'
import { formatNumber, yesNo } from './format.ts'
import { showNumbers } from './number-style.ts'
import type { ShownNumber } from './number-style.ts'

/**
 * An empty cell is marked missing, and is never shown as 0 (data point contract section 5.1). Its text is empty, and the
 * tile draws a quiet dash. The first column identifies the row, so it names what is missing, as the axis of a chart does.
 */

export const TABLE_NARROW_WIDTH = 480
export const TABLE_COLUMN_MIN = 128

export interface TableColumn {
  name: string
  /** Header text: the field name with underscores as spaces and a capital first letter. */
  label: string
  numeric: boolean
  status?: true
  /** A date or a yes-or-no value: short, and on one line. */
  fixed?: true
}

const statusTones = ['good', 'warning', 'bad', 'neutral', 'info'] as const
export type StatusTone = typeof statusTones[number]

function record(value: unknown): Record<string, unknown> {
  return value !== null && typeof value === 'object' && !Array.isArray(value)
    ? value as Record<string, unknown>
    : {}
}

/** A status with its tone. `tones` maps the values to tones, and a value that it leaves out is neutral. */
export function statusCell(value: unknown, tones: Record<string, unknown>): TableCell {
  const cell = cellText(value, false, undefined)
  if (cell.isNull)
    return cell
  const tone = tones[cell.text] ?? tones[String(value)]
  return { ...cell, tone: statusTones.find(allowed => allowed === tone) ?? 'neutral' }
}

export interface TableCell {
  compactDate?: string
  /** The value with every digit, for a number that the cell shows rounded. */
  exact?: string
  tone?: StatusTone
  text: string
  numeric: boolean
  isNull: boolean
}

export interface TableModel {
  columns: TableColumn[]
  rows: TableCell[][]
}


function isNumericType(type: string): boolean {
  return type === 'number' || type === 'decimal'
}

/** A field without a role is a dimension when it holds no numbers. */
function isDimension(field: FrameField | undefined): boolean {
  return field !== undefined && (field.role === undefined ? !isNumericType(field.type) : field.role === 'dimension')
}

function cellText(cell: unknown, numeric: boolean, locale: string | undefined): TableCell {
  if (cell === null || cell === undefined)
    return { text: '', numeric, isNull: true }
  if (numeric) {
    const n = asNumber(cell)
    if (n !== null)
      return { text: formatNumber(typeof cell === 'string' ? cell : n, locale), numeric: true, isNull: false }
  }
  return { text: typeof cell === 'boolean' ? yesNo(cell) : String(cell), numeric, isNull: false }
}

function compactDate(value: unknown, datetime: boolean): Date | null {
  if (typeof value !== 'string')
    return null
  // Some sources supply a clock time without an offset, with "T" or a space, and with or without seconds.
  // Keep its hour and minute when formatting that form.
  const wallClock = /^(\d{4}-\d{2}-\d{2})[T ](\d{2}:\d{2})(?::(\d{2})(?:\.\d+)?)?$/.exec(value)
  const timestamp = wallClock ? `${wallClock[1]}T${wallClock[2]}:${wallClock[3] ?? '00'}Z` : value
  const match = /^(\d{4}-\d{2}-\d{2})(?:T\d{2}:\d{2}:\d{2}(?:\.\d+)?(?:Z|[+-]\d{2}:\d{2}))?$/.exec(timestamp)
  if (!match || (datetime && timestamp === match[1]))
    return null
  const day = new Date(match[1])
  if (!Number.isFinite(day.getTime()) || day.toISOString().slice(0, 10) !== match[1])
    return null
  const date = datetime ? new Date(timestamp) : day
  return Number.isFinite(date.getTime()) ? date : null
}

interface Picked {
  index: number
  column: TableColumn
}

function selectColumns(frame: Frame, wanted: string[]): { picked: Picked[], error: TileError | null } {
  const names = wanted.length === 0 ? frame.fields.map(f => f.name) : wanted
  const picked: Picked[] = []
  for (const name of names) {
    const index = fieldIndex(frame, name)
    const field = frame.fields[index]
    if (!field)
      return { picked: [], error: mismatch(`The frame has no field "${name}".`, name) }
    picked.push({ index, column: { name, label: columnLabel(name), numeric: isNumericType(field.type), ...(field.type === 'boolean' ? { fixed: true as const } : {}) } })
  }
  return { picked, error: null }
}

const longest = (texts: string[]) => texts.reduce((most, text) => Math.max(most, text.length), 0)

/**
 * The width of a column in a narrow tile, in characters. Numbers, dates and chips take one line and no more room than
 * that, so `heading` is the room of a long heading, which takes two lines. 0 stands for a short one on one line. A column of
 * text shares the free room. `least` keeps its longest word whole, and gives a long text a line that is worth reading.
 */
export function columnRoom({ columns, rows }: TableModel, c: number): { heading: number } | { least: number } {
  const column = columns[c]
  if (column.numeric || column.status || column.fixed) {
    const { length } = column.label
    return { heading: length <= 10 ? 0 : Math.max(10, Math.ceil(length / 2) + 2) }
  }
  const texts = rows.map(row => row[c].text)
  return { least: Math.max(Math.min(16, longest(texts.flatMap(text => text.split(/\s+/)))), Math.min(14, longest(texts))) }
}

/**
 * The columns that a narrow tile shows first: `options.narrow_columns`, in its order. Null when every column fits, or when
 * the list names no column or leaves none out.
 */
export function narrowColumns(data: unknown, columnsField: unknown, wanted: unknown, width: number): { names: string[], hidden: number } | null {
  if (!Array.isArray(wanted) || width <= 0 || width >= TABLE_NARROW_WIDTH)
    return null
  const { frame } = readFrame(data)
  if (!frame)
    return null
  const { picked } = selectColumns(frame, nameList(columnsField))
  const names = [...new Set(wanted)].filter(name => picked.some(p => p.column.name === name)) as string[]
  if (names.length === 0 || names.length >= picked.length || picked.length * TABLE_COLUMN_MIN <= width)
    return null
  return { names, hidden: picked.length - names.length }
}

/**
 * The table of a `table` input. `fields.columns` lists the fields to show, in order. Without it every
 * field shows. A listed field that the frame lacks is a format mismatch.
 */
export function buildTable(data: unknown, columnsField: unknown, locale?: string, columnFormats?: unknown, width = Infinity): { table: TableModel | null, error: TileError | null } {
  const { frame, error } = readFrame(data)
  if (!frame)
    return { table: null, error }
  const { picked, error: columnError } = selectColumns(frame, nameList(columnsField))
  if (columnError)
    return { table: null, error: columnError }
  const formats = record(columnFormats)
  const dates = picked.map(({ index, column }) => {
    const config = record(formats[column.name])
    const type = frame.fields[index].type
    const kind = config.format ?? (type === 'time' ? 'datetime' : type)
    if (kind !== 'date' && kind !== 'datetime')
      return null
    column.fixed = true
    const datetime = kind === 'datetime'
    const cellWidth = Math.max(TABLE_COLUMN_MIN, width / picked.length) - (width < 240 ? 16 : 24)
    const fullWidth = datetime ? 19 * 8 : 10 * 8
    if (config.style !== 'compact' && !(width < TABLE_NARROW_WIDTH && cellWidth < fullWidth))
      return null
    const values = frame.rows.map(row => compactDate(row[index], datetime))
    // One style for the column: every date shows its year, or none does.
    const years = new Set(values.flatMap(date => date ? [date.getUTCFullYear()] : [])).size > 1
    const format = new Intl.DateTimeFormat(locale, { ...(years ? { year: 'numeric' } : {}), month: 'short', day: 'numeric', timeZone: 'UTC' })
    return { datetime, values, format }
  })
  const renderers = picked.map(({ index, column }, c) => {
    const config = record(formats[column.name])
    if (config.format === 'status') {
      column.status = true
      column.numeric = false
      const tones = record(config.tones)
      return (row: unknown[]) => statusCell(row[index], tones)
    }
    const dateColumn = dates[c]
    if (dateColumn) {
      column.numeric = false
      return (row: unknown[], r: number): TableCell => {
        const cell = cellText(row[index], false, locale)
        const date = dateColumn.values[r]
        if (!date)
          return cell
        const time = dateColumn.datetime ? ` ${date.toISOString().slice(11, 16)}` : ''
        return { ...cell, compactDate: dateColumn.format.format(date) + time }
      }
    }
    if (column.numeric) {
      const cells = frame.rows.map(row => asNumber(row[index]) === null ? null : row[index] as NumericCell)
      const texts = showNumbers(cells.filter(cell => cell !== null), config, locale)
      const shown = new Map<number, ShownNumber>()
      cells.forEach((cell, r) => {
        if (cell !== null)
          shown.set(r, texts[shown.size])
      })
      return (row: unknown[], r: number): TableCell => {
        const number = shown.get(r)
        return number ? { ...number, numeric: true, isNull: false } : cellText(row[index], true, locale)
      }
    }
    return (row: unknown[]) => cellText(row[index], false, locale)
  })
  const columns = picked.map(p => p.column)
  const first = picked[0]
  const identity = first && isDimension(frame.fields[first.index]) ? emptyName(first.column.name) : ''
  const rows = frame.rows.map((row, r) => renderers.map((render, c): TableCell => {
    const cell = render(row, r)
    return cell.isNull || cell.text === '' ? { text: c === 0 ? identity : '', numeric: cell.numeric, isNull: true } : cell
  }))
  return { table: { columns, rows }, error: null }
}
