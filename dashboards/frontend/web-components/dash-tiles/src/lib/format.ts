// SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
import type { NumericCell } from './frame.ts'

/** What a tile says for an empty reading (data point contract section 5.1). It is never 0 and never an empty text. */
export const MISSING_LABEL = 'No value'
/** What a tile says for an empty name without a better text (`emptyName`), and what a screen reader hears for an empty table cell. */
export const NOT_SET_LABEL = 'Not set'

/** A boolean for a reader. */
export function yesNo(value: boolean): string {
  return value ? 'Yes' : 'No'
}

/**
 * The significant digits that a JavaScript number keeps through arithmetic. The digits after them are binary noise:
 * `0.1 + 0.2` is `0.30000000000000004`, and a sum of cents can end in `...0000000005`. Spreadsheets show 15 for the same reason.
 */
const FLOAT_DIGITS = 15

/**
 * A finite number as plain decimal text, with no exponent: `1e-25` becomes `0.0000000000000000000000001`
 * and `1e21` becomes `1000000000000000000000`. An integer keeps every digit. A fraction keeps at most 15 significant
 * digits, so `0.1 + 0.2` becomes `0.3` and `7220.2300000000005` becomes `7220.23`. A value that needs more digits
 * comes as a `decimal` text, which is never passed through here (data point contract section 5).
 */
export function numberToDecimal(value: number): string {
  const text = String(Number.isInteger(value) ? value : Number(value.toPrecision(FLOAT_DIGITS)))
  const match = /^(-?)(\d+)(?:\.(\d+))?e([+-]\d+)$/.exec(text)
  if (!match)
    return text
  const [, sign, whole, fraction = '', exponent] = match
  const digits = whole + fraction
  const shift = Number(exponent) + whole.length
  if (shift <= 0)
    return `${sign}0.${'0'.repeat(-shift)}${digits}`
  if (shift >= digits.length)
    return `${sign}${digits}${'0'.repeat(shift - digits.length)}`
  return `${sign}${digits.slice(0, shift)}.${digits.slice(shift)}`
}

const DECIMAL = /^(-?)(\d+)(?:\.(\d+))?$/

/** The number of fraction digits in a plain decimal text. */
export function fractionDigits(text: string): number {
  return DECIMAL.exec(text)?.[3]?.length ?? 0
}

/** A plain decimal text with exactly `digits` fraction digits: filled with zeros, or rounded half away from zero, without a float. */
export function toFractionDigits(text: string, digits: number): string {
  const match = DECIMAL.exec(text)
  if (!match)
    return text
  const [, sign, whole, fraction = ''] = match
  if (fraction.length <= digits)
    return digits === 0 ? text : `${sign}${whole}.${fraction.padEnd(digits, '0')}`
  const scaled = BigInt(whole + fraction.slice(0, digits)) + (fraction.charAt(digits) >= '5' ? 1n : 0n)
  const all = scaled.toString().padStart(digits + 1, '0')
  const body = digits === 0 ? all : `${all.slice(0, -digits)}.${all.slice(-digits)}`
  return scaled === 0n ? body : `${sign}${body}`
}

/** The decimal and minus signs of a locale, so the text of a decimal that Intl cannot hold still reads right. */
function signsOf(locale: string | string[] | undefined): { decimal: string, minus: string } {
  const parts = new Intl.NumberFormat(locale, { minimumFractionDigits: 1 }).formatToParts(-1.5)
  return {
    decimal: parts.find(p => p.type === 'decimal')?.value ?? '.',
    minus: parts.find(p => p.type === 'minusSign')?.value ?? '-',
  }
}

/**
 * A number in the grouping of a locale (550135 shows as 550,135 in English), with every digit it has.
 * The value is formatted from its decimal text, never through a float: the whole part goes through Intl as a
 * BigInt (any size), and the fraction digits stay as they are, so "12.50" shows as 12.50, "-0.10" as -0.10,
 * `1e-25` as 0.0000000000000000000000001, and a decimal with 101 fraction digits does not throw. A text that
 * is not a plain decimal is returned as it is.
 */
export function formatNumber(value: NumericCell, locale?: string | string[]): string {
  const text = typeof value === 'number' ? (Number.isFinite(value) ? numberToDecimal(value) : String(value)) : value
  const match = DECIMAL.exec(text)
  if (!match)
    return text
  const [, sign, whole, fraction] = match
  try {
    const { decimal, minus } = signsOf(locale)
    const grouped = new Intl.NumberFormat(locale).format(BigInt(whole))
    const body = fraction === undefined ? grouped : `${grouped}${decimal}${fraction}`
    return sign === '-' ? `${minus}${body}` : body
  }
  catch {
    return text
  }
}

/** The locale of the viewer's browser. Undefined lets Intl choose its default. */
export function browserLocale(): string | undefined {
  return typeof navigator !== 'undefined' && navigator.language ? navigator.language : undefined
}
