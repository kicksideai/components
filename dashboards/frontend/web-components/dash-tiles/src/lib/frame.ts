// SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
import type { TileError } from '@kickside/dashboards-tile-helper'
import { NOT_SET_LABEL } from './format.ts'

/** One field of a `kickside.dashboard_frame` frame (contracts section 7). */
export interface FrameField {
  name: string
  type: string
  role?: string
  additive?: boolean
}

export interface Frame {
  fields: FrameField[]
  rows: unknown[][]
}

export type Cell = unknown

/** A numeric cell: a number, or a decimal or big integer that travels as a string (contracts section 7). */
export type NumericCell = number | string

export function mismatch(message: string, field?: string): TileError {
  return field === undefined
    ? { code: 'format_mismatch', message }
    : { code: 'format_mismatch', message, field }
}

/** Frame identity uses its marker or structure, so record keys can have the same names. */
export function isFrame(data: unknown): boolean {
  if (typeof data !== 'object' || data === null || Array.isArray(data))
    return false
  const raw = data as Record<string, unknown>
  return raw.schema === 'kickside.dashboard_frame' || (Array.isArray(raw.fields) && Array.isArray(raw.rows))
}

/** The frame inside a ready envelope, or an error when the data is not a frame. */
export function readFrame(data: unknown): { frame: Frame | null, error: TileError | null } {
  if (typeof data !== 'object' || data === null || Array.isArray(data))
    return { frame: null, error: mismatch('The data is not a frame.') }
  const raw = data as Record<string, unknown>
  if (!Array.isArray(raw.fields) || !Array.isArray(raw.rows))
    return { frame: null, error: mismatch('The data is not a frame.') }
  const fields: FrameField[] = []
  for (const f of raw.fields) {
    if (typeof f !== 'object' || f === null || typeof (f as Record<string, unknown>).name !== 'string')
      return { frame: null, error: mismatch('The frame has a field without a name.') }
    const rec = f as Record<string, unknown>
    fields.push({ name: rec.name as string, type: typeof rec.type === 'string' ? rec.type : 'string', ...(typeof rec.role === 'string' ? { role: rec.role } : {}),
      ...(typeof rec.additive === 'boolean' ? { additive: rec.additive } : {}) })
  }
  const rows: unknown[][] = []
  for (const r of raw.rows) {
    if (!Array.isArray(r))
      return { frame: null, error: mismatch('The frame has a row that is not a list.') }
    rows.push(r)
  }
  return { frame: { fields, rows }, error: null }
}

/** The name of a field for a reader: `model_id` becomes `Model id`. */
export function columnLabel(name: string): string {
  const spaced = name.replace(/_+/g, ' ').trim()
  return spaced === '' ? name : spaced.charAt(0).toUpperCase() + spaced.slice(1)
}

/** The position of a field in the frame, or -1. */
export function fieldIndex(frame: Frame, name: string): number {
  return frame.fields.findIndex(f => f.name === name)
}

/** Preserve valid numeric cells independently of the finite float used for plotting. Matches shape.lua decimals. */
export function asNumericCell(cell: Cell): NumericCell | null {
  if (typeof cell === 'number')
    return Number.isFinite(cell) ? cell : null
  if (typeof cell === 'string' && /^[+-]?\d+(\.\d+)?$/.test(cell))
    return cell
  return null
}

/** A finite plotting number, or null for missing, invalid or out-of-range cells. */
export function asNumber(cell: Cell): number | null {
  const exact = asNumericCell(cell)
  if (exact === null)
    return null
  const number = Number(exact)
  return Number.isFinite(number) ? number : null
}

/** The text of a cell, or null when it is missing. */
export function asText(cell: Cell): string | null {
  if (cell === null || cell === undefined)
    return null
  return typeof cell === 'string' ? cell : String(cell)
}

/** What stands for an empty name of a field: `region` gives "No region". A field without a readable name gives "Not set". */
export function emptyName(field = ''): string {
  const words = field.replace(/_+/g, ' ').trim()
  return words.length < 2 ? NOT_SET_LABEL : `No ${/^\p{Lu}\p{Ll}/u.test(words) ? words.charAt(0).toLowerCase() + words.slice(1) : words}`
}

/**
 * The names of a dimension column for a reader. A missing value and an empty text say "No region". When a column has both,
 * the empty text says "No region (blank)", so that two groups never become one. `blank` is the name that stands for it, and
 * `unnamed` has the names of all groups without one.
 */
export function dimensionNames(cells: Cell[], field?: string): { names: string[], blank?: string, unnamed?: string[] } {
  const texts = cells.map(asText)
  const empty = emptyName(field)
  const blank = texts.includes('') ? texts.includes(null) ? `${empty} (blank)` : empty : undefined
  const unnamed = [...(texts.includes(null) ? [empty] : []), ...(blank === undefined ? [] : [blank])]
  return { names: texts.map(text => text === '' && blank !== undefined ? blank : text ?? empty), ...(blank === undefined ? {} : { blank }), ...(unnamed.length ? { unnamed } : {}) }
}

/** A list of field names from a `fields` entry: a string, or a list of strings. Anything else is empty. */
export function nameList(value: unknown): string[] {
  if (typeof value === 'string')
    return value === '' ? [] : [value]
  if (Array.isArray(value))
    return value.filter((v): v is string => typeof v === 'string' && v !== '')
  return []
}
