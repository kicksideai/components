// SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
import type { TileError } from '@kickside/dashboards-tile-helper'
import { fieldIndex, isFrame, mismatch, readFrame } from './frame.ts'
import type { NumericCell } from './frame.ts'
import { numberToDecimal } from './format.ts'
import { numberGroup, readNumberStyle, showNumber, showPair } from './number-style.ts'
import type { NumberStyle, ShownNumber } from './number-style.ts'

export interface ReadingItem extends NumberStyle {
  field: string
  label: string
  unit?: string
  prefix?: string
}

/** Add a narrow nonbreaking space at the edge next to the reading. */
export function readingAffix(value: string, side: 'prefix' | 'unit'): string {
  const edge = side === 'prefix' ? /\p{L}$/u : /^\p{L}/u
  if (!edge.test(value) || (side === 'unit' && value === 'B'))
    return value
  return side === 'prefix' ? `${value}\u202F` : `\u202F${value}`
}

type ReadingOptions = NumberStyle & { prefix?: string, unit?: string, signed?: boolean }

/** The text of a reading with its prefix, unit and number style. `exact` is set when the text leaves digits out. */
export function showReading(value: NumericCell | null, options: ReadingOptions = {}, locale?: string): ShownNumber {
  if (value === null)
    return { text: 'No value' }
  return dressReading(value, options, showNumber(value, options, locale))
}

/** A number in its style with the prefix, the unit and the sign around it. */
function dressReading(value: NumericCell, options: ReadingOptions, number: ShownNumber): ShownNumber {
  const positive = !String(value).startsWith('-') && /[1-9]/.test(String(value))
  const around = (text: string) => `${options.signed && positive ? '+' : ''}${readingAffix(options.prefix ?? '', 'prefix')}${text}${readingAffix(options.unit ?? '', 'unit')}`
  return { text: around(number.text), ...(number.exact === undefined ? {} : { exact: around(number.exact) }) }
}

/** A reading and the earlier one beside it, with equal decimals. A missing reading says so. */
export function showComparison(value: NumericCell | null, previous: NumericCell | null, options: ReadingOptions = {}, locale?: string): { current: ShownNumber, previous: ShownNumber } {
  if (value === null || previous === null)
    return { current: showReading(value, options, locale), previous: showReading(previous, options, locale) }
  const pair = showPair(value, previous, options, locale)
  return { current: dressReading(value, options, pair.current), previous: dressReading(previous, options, pair.previous ?? pair.current) }
}

/** The way to write the readings of a strip that share a unit. One alone follows its earlier reading. */
export function readingGroup(values: NumericCell[], options: ReadingOptions = {}, locale?: string): (value: NumericCell | null, previous: NumericCell | null) => { current: ShownNumber, previous: ShownNumber } {
  if (values.length < 2 || options.format !== 'compact')
    return (value, previous) => showComparison(value, previous, options, locale)
  const write = numberGroup(values, options, locale)
  const show = (value: NumericCell | null) => value === null ? showReading(null) : dressReading(value, options, write(value))
  return (value, previous) => ({ current: show(value), previous: show(previous) })
}

export function formatReading(value: NumericCell | null, options: ReadingOptions = {}, locale?: string): string {
  return showReading(value, options, locale).text
}

export interface Delta {
  direction: 'up' | 'down' | 'flat'
  sign: '+' | '−' | ''
  /** The size of the change with its unit: 32.8%, 133% or 0.5 pts. */
  amount: string
  tone: 'good' | 'bad' | 'neutral'
  /** The change in words, where the amount is an abbreviation. */
  words?: string
}

/** A ratio in full digits, rounded half up. */
function fixed(numerator: bigint, divisor: bigint, digits: number): string {
  const unit = 10n ** BigInt(digits)
  const rounded = (numerator * unit + divisor / 2n) / divisor
  return digits === 0 ? String(rounded) : `${rounded / unit}.${String(rounded % unit).padStart(digits, '0')}`
}

/**
 * The change against the earlier reading. One decimal below 100, none from there on. A number changes in percent of the
 * magnitude of the baseline, so zero has no change. A percentage changes in percentage points, so that "+1.1%" beside 45.8%
 * cannot mean two things.
 */
export function kpiDelta(value: NumericCell | null, previous: NumericCell | null, goodDirection: unknown = 'up', style: { format?: unknown, unit?: unknown, decimals?: unknown } = {}): Delta | null {
  if (value === null || previous === null)
    return null
  const parts = [value, previous].map(v => (typeof v === 'number' ? numberToDecimal(v) : v).split('.'))
  const scale = Math.max(...parts.map(p => p[1]?.length ?? 0))
  const [current = 0n, prior = 0n] = parts.map(([whole, fraction = '']) => BigInt(whole + fraction.padEnd(scale, '0')))
  const ratio = style.format === 'percent'
  const points = ratio || (typeof style.unit === 'string' && style.unit.trim() === '%')
  if (prior === 0n && !points)
    return null
  const difference = current - prior
  const direction = difference > 0n ? 'up' : difference < 0n ? 'down' : 'flat'
  const magnitude = (difference < 0n ? -difference : difference) * (points && !ratio ? 1n : 100n)
  const divisor = points ? 10n ** BigInt(scale) : prior < 0n ? -prior : prior
  const digits = ratio ? Math.max(1, readNumberStyle(style).decimals ?? 1) : 1
  const exact = fixed(magnitude, divisor, digits)
  const size = Number(exact) < 100 ? exact : fixed(magnitude, divisor, 0)
  return {
    direction, amount: points ? `${size} pts` : `${size}%`, sign: direction === 'up' ? '+' : direction === 'down' ? '−' : '',
    tone: direction === 'flat' ? 'neutral' : direction === goodDirection ? 'good' : 'bad',
    ...(points ? { words: direction === 'flat' ? 'no change' : `${direction} ${size} percentage points` } : {}),
  }
}

/**
 * The live claim of a reading: the text for the direction of the change, with the values of the data in it. There is no
 * claim without a change (a missing reading, or a missing or zero baseline).
 */
export function liveClaim(claim: unknown, delta: Delta | null, value: string, previous: string): string {
  if (typeof claim !== 'object' || claim === null || delta === null)
    return ''
  const text = (claim as Record<string, unknown>)[delta.direction]
  if (typeof text !== 'string')
    return ''
  const filled: Record<string, string> = { delta: delta.amount, value, previous }
  return text.replace(/\{(delta|value|previous)\}/g, (_match, name: string) => filled[name])
}

/**
 * The value of a `scalar` input: the field `field` of the single row. No row, or a null cell, is
 * `value: null` (the tile says "No value", never 0). A cell that is not a number is a format mismatch.
 */
export function readKpi(data: unknown, field: string): { value: NumericCell | null, error: TileError | null } {
  if (typeof data === 'object' && data !== null && !Array.isArray(data) && !isFrame(data)) {
    const record = data as Record<string, unknown>
    if (!Object.prototype.hasOwnProperty.call(record, field))
      return { value: null, error: mismatch(`The record has no field "${field}".`, field) }
    return numericReading(record[field], field)
  }
  const { frame, error } = readFrame(data)
  if (!frame)
    return { value: null, error }
  const index = fieldIndex(frame, field)
  if (index < 0)
    return { value: null, error: mismatch(`The frame has no field "${field}".`, field) }
  const row = frame.rows[0]
  if (!row)
    return { value: null, error: null }
  return numericReading(row[index], field)
}

function numericReading(cell: unknown, field: string): { value: NumericCell | null, error: TileError | null } {
  if (cell === null || cell === undefined)
    return { value: null, error: null }
  if (typeof cell === 'number' && Number.isFinite(cell))
    return { value: cell, error: null }
  if (typeof cell === 'string' && /^-?\d+(\.\d+)?$/.test(cell))
    return { value: cell, error: null }
  return { value: null, error: mismatch(`The field "${field}" is not a number.`, field) }
}
