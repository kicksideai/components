// SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
import { axisKind } from './axis-labels.ts'
import type { ChartData, ChartDataset } from './chart.ts'
import { isPresent } from './compare.ts'

/**
 * A period that is not over. The bucket of the present month, week or day holds only a part of its values, so its line
 * falls at the end and its bar is short without a reason in the data. A chart draws it open and says so.
 */

const DAY_MS = 86_400_000
const MIDNIGHT = /[T ]00:00(?::00(?:\.0+)?)?(?:Z|[+-]\d{2}:?\d{2})?$/

export interface OpenBucket {
  /** The place of the label. */
  index: number
  /** The words of the legend, for example "Dec so far". */
  text: string
}

export interface OpenPeriod extends OpenBucket {
  /** The datasets whose last value belongs to the open period. */
  keys: ReadonlySet<string>
}

interface Clock { grain?: unknown, now?: Date, locale?: string }

const write = (date: Date | number, options: Intl.DateTimeFormatOptions, locale?: string) =>
  new Intl.DateTimeFormat(locale, { calendar: 'gregory', timeZone: 'UTC', ...options }).format(date)

/** Labels at midnight name days, so their clock time says nothing. Other labels stay as they are. */
export function calendarLabels(labels: readonly string[]): string[] {
  return labels.every(label => MIDNIGHT.test(label)) ? labels.map(label => label.slice(0, 10)) : [...labels]
}

/** The date bucket that contains today (UTC), or null. Clock times are observations and not periods. */
export function openBucket(labels: readonly string[], { grain, now = new Date(), locale }: Clock = {}): OpenBucket | null {
  const days = calendarLabels(labels)
  const kind = axisKind(days)
  if (days.length < 2 || kind === null || kind === 'clock')
    return null
  const today = now.toISOString().slice(0, 10)
  if (kind === 'month' || grain === 'month') {
    const months = [...new Set(days.map(day => Number(day.slice(0, 4)) * 12 + Number(day.slice(5, 7))))].sort((a, b) => a - b)
    // First days that are all more than one month apart start quarters or years.
    if (!months.some((month, i) => month - (months[i - 1] ?? -Infinity) === 1))
      return null
    const index = days.findIndex(day => day.slice(0, 7) === today.slice(0, 7))
    return index < 0 ? null : { index, text: `${write(now, { month: 'short' }, locale)} so far` }
  }
  const starts = days.map(day => Date.parse(day))
  const sorted = [...new Set(starts)].sort((a, b) => a - b)
  const weekly = grain === 'week' || sorted.slice(1).every((start, i) => (start - (sorted[i] ?? 0)) % (7 * DAY_MS) === 0)
  const index = starts.findIndex(start => start <= Date.parse(today) && Date.parse(today) < start + (weekly ? 7 : 1) * DAY_MS)
  const text = index < 0 ? '' : write(starts[index] ?? 0, { month: 'short', day: 'numeric' }, locale)
  return index < 0 ? null : { index, text: `${weekly ? 'Week of ' : ''}${text} so far` }
}

/** The short and the long names of the months of a year, or of the days of a week, in one language. */
function calendarNames(field: 'month' | 'weekday', language?: string) {
  // The first of January 2024 is a Monday.
  const dates = Array.from({ length: field === 'month' ? 12 : 7 }, (_, i) => field === 'month' ? Date.UTC(2024, i, 1) : Date.UTC(2024, 0, i + 1))
  const names = (['short', 'long'] as const).map(width => (date: number | Date) => plainName(write(date, { [field]: width }, language)))
  return { names, known: new Set(names.flatMap(name => dates.map(name))) }
}
const plainName = (label: string) => label.trim().toLowerCase().replace(/\.$/, '')

/** A quarter, a week or a clock time, with or without its year: "Q1 2026", "Week 12", "09:00", "9 am". */
const TIME_NAME = /^(?:\d{4}[ -]?)?(?:q[1-4]|(?:w|week |cw ?)\d{1,2})(?:[ -]\d{4})?$|^\d{1,2}:\d{2}$|^\d{1,2} ?[ap]m$/

/** Are all labels names of times? A reader can fill in such a label when it is left out. */
export function isTimeNames(labels: readonly string[], locale?: string): boolean {
  const given = labels.map(plainName)
  // "Jan 2026", "Jan '26" and "Jan 5" are names of times too.
  const months = given.map(label => label.replace(/[ '’-]+(?:\d{1,2}|\d{4})$/, '').replace(/\.$/, ''))
  const areNames = (names: string[], field: 'month' | 'weekday') => ['en', locale].some((language) => {
    const { known } = calendarNames(field, language)
    return names.every(name => known.has(name))
  })
  return given.length > 1 && (given.every(label => TIME_NAME.test(label)) || areNames(months, 'month') || areNames(given, 'weekday'))
}

/** The present month or weekday among labels that are all names of months or of weekdays, or null. */
function namedBucket(labels: readonly string[], { now = new Date(), locale }: Clock): OpenBucket | null {
  const given = labels.map(plainName)
  for (const field of ['month', 'weekday'] as const) {
    for (const language of ['en', locale]) {
      const { names, known } = calendarNames(field, language)
      if (labels.length < 2 || !given.every(label => known.has(label)))
        continue
      const index = given.findIndex(label => names.some(name => name(now) === label))
      return index < 0 ? null : { index, text: `${write(now, { [field]: 'short' }, language)} so far` }
    }
  }
  return null
}

const lastReading = (dataset: ChartDataset) => dataset.data.reduce<number>((last, value, i) => value === null ? last : i, -1)
const firstReading = (dataset: ChartDataset) => dataset.data.findIndex(value => value !== null)

/**
 * The open period of a chart, or null. The x value is a date bucket that contains today, or the name of the present month
 * or weekday in the series of the present period. A name alone does not tell its year. `open_period: false` turns it off.
 * A series that has only the open value, such as "so far" beside "actual" and "projected", is marked by its own name.
 */
export function findOpenPeriod(chart: ChartData, options: Record<string, unknown>, earlier: ReadonlyMap<string, string>, clock: Clock = {}): OpenPeriod | null {
  if (options.open_period === false)
    return null
  const dated = openBucket(chart.labels, clock)
  const bucket = dated ?? namedBucket(chart.labels, clock)
  if (!bucket)
    return null
  const year = String((clock.now ?? new Date()).getUTCFullYear())
  const present = new Set(earlier.values())
  const keys = chart.datasets.filter(dataset => !earlier.has(dataset.key)
    && (dated !== null || present.has(dataset.key) || isPresent(dataset) || dataset.label === year)
    && lastReading(dataset) === bucket.index && firstReading(dataset) < bucket.index).map(dataset => dataset.key)
  return keys.length > 0 ? { ...bucket, keys: new Set(keys) } : null
}
