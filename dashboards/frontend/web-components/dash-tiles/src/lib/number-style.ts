// SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
import type { NumericCell } from './frame.ts'
import { formatNumber, fractionDigits, numberToDecimal, toFractionDigits } from './format.ts'

/**
 * How a tile shows a number: the same three options in every tile (tile contract section 5.6). Without them a number shows at
 * most two decimals. The full value is never lost: `exact` holds it when the text is shorter, and the tile puts it in the title.
 */
export interface NumberStyle {
  format?: unknown
  currency?: unknown
  decimals?: unknown
}

export interface ShownNumber {
  text: string
  /** The value with every digit, only when the text does not show it. */
  exact?: string
}

const NUMBER_DECIMALS = 2
const PERCENT_DECIMALS = 1
/** The most decimals that a format takes in every browser that the host supports. */
const MOST_DECIMALS = 20
/** The decimals of a number without a format. */
const INTL_DECIMALS = 3
/** A compact number from here on gets a letter. 7,384 reads faster than 7.38K. */
const COMPACT_FROM = 10_000
/** A compact column gets letters when its largest number is at least this. Below it, full numbers are as easy to compare. */
const COLUMN_COMPACT_FROM = 100_000
/** From here on a number rounds to the next letter: 999,600 is 1.0M and not 1,000K. */
const MILLION_FROM = 999_500

interface Style {
  format: 'number' | 'compact' | 'percent'
  currency: string | null
  decimals: number | null
}

export function readNumberStyle(raw: NumberStyle): Style {
  const { format, currency, decimals } = raw
  return {
    format: format === 'compact' || format === 'percent' ? format : 'number',
    currency: typeof currency === 'string' && /^[A-Z]{3}$/.test(currency) ? currency : null,
    decimals: typeof decimals === 'number' && Number.isInteger(decimals) && decimals >= 0 && decimals <= 6 ? decimals : null,
  }
}

function plain(value: NumericCell): string {
  return typeof value === 'number' && Number.isFinite(value) ? numberToDecimal(value) : String(value).replace(/^\+/, '')
}

/** The largest size of any count of items, at least 0. */
function largestOf<T>(items: T[], size: (item: T) => number): number {
  return items.reduce((most, item) => Math.max(most, size(item) || 0), 0)
}

/** The decimals of one number, or of a whole column, in full: at most two, and two significant digits when every value is below 0.1. */
function decimalsOf(texts: string[], style: Style): number {
  if (style.decimals !== null)
    return style.decimals
  const most = largestOf(texts, fractionDigits)
  if (style.format === 'percent') {
    const whole = texts.every(text => Number.isInteger(Math.round(Number(text) * 1e8) / 1e6))
    return whole ? 0 : PERCENT_DECIMALS
  }
  const largest = largestOf(texts, text => Math.abs(Number(text)))
  const limit = largest > 0 && largest < 0.1 ? Math.min(MOST_DECIMALS, Math.ceil(-Math.log10(largest)) + 1) : NUMBER_DECIMALS
  if (style.currency !== null)
    return most === 0 ? 0 : Math.max(NUMBER_DECIMALS, Math.min(most, limit))
  return Math.min(most, limit)
}

/** Intl takes a decimal text without a float in every browser that the host supports. */
function intl(text: string, options: Intl.NumberFormatOptions, locale: string | undefined): string {
  return new Intl.NumberFormat(locale, options).format(text as unknown as number)
}

function exactText(text: string, style: Style, locale: string | undefined): string {
  if (style.currency === null || style.format === 'percent')
    return formatNumber(text, locale)
  const digits = Math.min(20, fractionDigits(text))
  return intl(text, { style: 'currency', currency: style.currency, minimumFractionDigits: digits, maximumFractionDigits: digits }, locale)
}

/** How one text is written: with a letter or in full, and with how many decimals. */
interface Form {
  short: boolean
  digits: number
}

const sizeOf = (text: string) => Math.abs(Number(text))

/** The letter of a compact number and the decimals before it. `full` keeps the zeros of three significant digits. */
function compactParts(text: string, locale: string | undefined, full: boolean, most?: number): { letter: string, digits: number } {
  const limit = most === undefined ? { maximumSignificantDigits: 3, ...(full ? { minimumSignificantDigits: 3 } : {}) } : { maximumFractionDigits: most }
  const parts = new Intl.NumberFormat(locale, { notation: 'compact', ...limit }).formatToParts(text as unknown as number)
  const find = (type: string) => parts.find(part => part.type === type)?.value ?? ''
  return { letter: find('compact'), digits: find('fraction').length }
}

/** A number that stands alone: three significant digits and a letter from 10,000 on. */
function formOfOne(text: string, style: Style, locale: string | undefined): Form {
  if (style.format !== 'compact' || sizeOf(text) < 1000)
    return { short: false, digits: decimalsOf([text], style) }
  const short = sizeOf(text) >= COMPACT_FROM
  return { short, digits: style.decimals ?? (short ? compactParts(text, locale, false).digits : 0) }
}

/** The numbers of a column: equal decimals at the same letter, so that the digits line up. */
function formOfColumn(texts: string[], style: Style): (text: string) => Form {
  const largest = largestOf(texts, sizeOf)
  if (style.format !== 'compact' || largest < COLUMN_COMPACT_FROM) {
    const digits = style.format === 'compact' && largest >= 1000 ? style.decimals ?? 0 : decimalsOf(texts, style)
    return () => ({ short: false, digits })
  }
  return text => ({ short: sizeOf(text) >= 1000, digits: style.decimals ?? (sizeOf(text) >= MILLION_FROM ? 1 : 0) })
}

/** Below this, the decimals of a compared number change what the reader takes from it: 0.6 is not 1. */
const SMALL_PAIR = 100

/** A number and the one it is compared with. The second follows the decimals of the first, and small numbers show those of both. */
function formsOfPair(current: string, previous: string, style: Style, locale: string | undefined): [Form, Form] {
  const main = formOfOne(current, style, locale)
  const equal = (digits: number): [Form, Form] => [{ ...main, digits }, { short: main.short && sizeOf(previous) >= 1000, digits }]
  if (style.decimals !== null)
    return equal(style.decimals)
  if (style.format === 'percent')
    return equal(decimalsOf([current, previous], style))
  if (!main.short) {
    if (Math.min(sizeOf(current), sizeOf(previous)) < SMALL_PAIR)
      return equal(decimalsOf([current, previous], style))
    const forms = equal(main.digits)
    const same = current !== previous && toFractionDigits(current, main.digits) === toFractionDigits(previous, main.digits)
    return same ? equal(decimalsOf([current, previous], style)) : forms
  }
  if (sizeOf(previous) < 1000)
    return [main, formOfOne(previous, style, locale)]
  const room = compactParts(current, locale, true)
  const before = compactParts(previous, locale, false, room.digits)
  return room.letter === before.letter ? equal(Math.max(main.digits, before.digits))
    : [main, { short: true, digits: compactParts(previous, locale, false).digits }]
}

function render(text: string, style: Style, { short, digits }: Form, locale: string | undefined): string {
  const fixed = { minimumFractionDigits: digits, maximumFractionDigits: digits }
  const currency = style.currency === null ? {} : { style: 'currency' as const, currency: style.currency }
  if (style.format === 'percent')
    return intl(text, { style: 'percent', ...fixed }, locale)
  if (short) {
    const size = sizeOf(text)
    const whole = style.decimals === null && size >= MILLION_FROM && size < 1_000_000 ? `${text.startsWith('-') ? '-' : ''}1000000` : text
    return intl(whole, { ...currency, notation: 'compact', ...fixed }, locale)
  }
  return style.currency === null ? formatNumber(toFractionDigits(text, digits), locale) : intl(text, { ...currency, ...fixed }, locale)
}

function show(text: string, style: Style, form: Form, locale: string | undefined): ShownNumber {
  if (!/^-?\d+(?:\.\d+)?$/.test(text))
    return { text: formatNumber(text, locale) }
  const number = Number(text)
  const { digits } = form
  // A small number is not zero, so the text says that it is below the last digit.
  const places = style.format === 'percent' ? digits + 2 : digits
  if ((digits > 0 || style.decimals === null) && number !== 0 && Number(toFractionDigits(text, places)) === 0) {
    const smallest = 10 ** -places
    const step = render(toFractionDigits(numberToDecimal(number > 0 ? smallest : -smallest), places), style, form, locale)
    return { text: `${number > 0 ? '<' : '>'}${step}`, exact: exactText(text, style, locale) }
  }
  const shown = render(text, style, form, locale)
  const whole = style.format !== 'percent' && !form.short && fractionDigits(text) <= digits
  return whole ? { text: shown } : { text: shown, exact: exactText(text, style, locale) }
}

/** The decimals that a chart shows for all of its values. */
export function decimalsFor(values: Array<NumericCell | null>, style: NumberStyle): number {
  return decimalsOf(values.filter(value => value !== null).map(plain), readNumberStyle(style))
}

/**
 * The options of `Intl.NumberFormat` for an axis and its tooltip, for a chart that takes no function. Null leaves the numbers
 * to the chart. Chart.js uses one format for both, so a compact axis has a compact tooltip with up to two decimals.
 */
export function axisNumberFormat(values: Array<NumericCell | null>, raw: NumberStyle): Intl.NumberFormatOptions | null {
  const style = readNumberStyle(raw)
  const currency = style.currency === null ? {} : { style: 'currency' as const, currency: style.currency }
  // The smallest value gets the decimals at which it does not read as zero.
  const shift = style.format === 'percent' ? 2 : 0
  const smallest = values.reduce<number>((least, value) => Math.min(least, Math.abs(Number(value)) || Infinity), Infinity)
  const readable = (digits: number) => smallest * 10 ** (digits + shift) >= 0.5 ? digits
    : Math.min(MOST_DECIMALS, Math.ceil(-Math.log10(smallest)) + 1 - shift, fractionDigits(numberToDecimal(smallest)) - shift)
  const upTo = (digits: number) => ({ minimumFractionDigits: style.decimals ?? 0, maximumFractionDigits: readable(style.decimals ?? digits) })
  if (style.format === 'percent')
    return { style: 'percent', ...upTo(PERCENT_DECIMALS) }
  const largest = largestOf(values, value => Math.abs(Number(value)))
  if (style.format === 'compact' && largest >= COMPACT_FROM)
    return { ...currency, notation: 'compact', ...upTo(NUMBER_DECIMALS) }
  const digits = decimalsFor(values, raw)
  const longest = largestOf(values, value => value === null ? 0 : fractionDigits(plain(value)))
  return style.currency !== null || style.decimals !== null || longest > digits || longest > INTL_DECIMALS ? { ...currency, ...upTo(digits) } : null
}

/**
 * The same format for a round axis, whose steps Chart.js chooses itself: up to ten of them, each 1, 2 or 5 with zeros. So a
 * step never needs more decimals than a tenth of the largest value.
 */
export function radialNumberFormat(values: Array<NumericCell | null>, raw: NumberStyle): Intl.NumberFormatOptions | null {
  const format = axisNumberFormat(values, raw)
  const largest = largestOf(values, value => Math.abs(Number(value))) * (format?.style === 'percent' ? 100 : 1)
  if (!format || largest === 0)
    return format
  const step = format.notation === 'compact' ? NUMBER_DECIMALS : Math.min(MOST_DECIMALS, Math.ceil(1 - Math.log10(largest)))
  return { ...format, maximumFractionDigits: Math.max(format.maximumFractionDigits ?? 0, step) }
}

export function showNumber(value: NumericCell, style: NumberStyle = {}, locale?: string): ShownNumber {
  const read = readNumberStyle(style)
  const text = plain(value)
  return show(text, read, formOfOne(text, read, locale), locale)
}

/** A number and the earlier one beside it, with equal decimals: $2.88M against $2.10M. */
export function showPair(value: NumericCell, previous: NumericCell | null, style: NumberStyle = {}, locale?: string): { current: ShownNumber, previous: ShownNumber | null } {
  if (previous === null)
    return { current: showNumber(value, style, locale), previous: null }
  const read = readNumberStyle(style)
  const [current, before] = [plain(value), plain(previous)]
  const forms = formsOfPair(current, before, read, locale)
  return { current: show(current, read, forms[0], locale), previous: show(before, read, forms[1], locale) }
}

/** The way to write the numbers of one column. */
export function numberColumn(values: NumericCell[], style: NumberStyle = {}, locale?: string): (value: NumericCell) => ShownNumber {
  const read = readNumberStyle(style)
  const form = formOfColumn(values.map(plain), read)
  return value => show(plain(value), read, form(plain(value)), locale)
}

/**
 * The way to write the numbers of a legend or a strip that share a unit. Short numbers follow the column, and a number
 * below 1,000 keeps its own decimals. Numbers in full do not depend on each other.
 */
export function numberGroup(values: NumericCell[], style: NumberStyle = {}, locale?: string): (value: NumericCell) => ShownNumber {
  const column = numberColumn(values, style, locale)
  return value => readNumberStyle(style).format === 'compact' && sizeOf(plain(value)) >= 1000 ? column(value) : showNumber(value, style, locale)
}

export function showNumbers(values: NumericCell[], style: NumberStyle = {}, locale?: string): ShownNumber[] {
  return values.map(numberColumn(values, style, locale))
}
