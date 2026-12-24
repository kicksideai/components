// SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
/**
 * Dates on an axis. A data source names its points "2025-01", "2025-01-01" or "2025-01-01T15:42:11", and all of them are hard
 * to read. The axis shows "Jan 2025", "Jan 1" or "Jan 1, 15:42" in the language of the viewer.
 */

const MONTH = /^(\d{4})-(0[1-9]|1[0-2])$/
const FIRST_DAY = /^(\d{4})-(0[1-9]|1[0-2])-01$/
const DAY = /^\d{4}-(?:0[1-9]|1[0-2])-\d{2}$/
/** With "T" or a space, with or without seconds. A zone is not read: the text shows the clock time of the data. */
const CLOCK = /^(\d{4}-(?:0[1-9]|1[0-2])-\d{2})[T ](\d{2}:\d{2})(?::(\d{2})(?:\.\d+)?)?(?:Z|[+-]\d{2}:?\d{2})?$/

export type AxisKind = 'month' | 'day' | 'clock'

/** True when every label is a month, or when the labels are first days of at least two months. */
export function isMonthly(labels: readonly string[]): boolean {
  if (labels.length === 0)
    return false
  return labels.every(label => MONTH.test(label)) || (new Set(labels).size > 1 && labels.every(label => FIRST_DAY.test(label)))
}

/** What the labels of an axis are when all of them are dates of one kind, else null. */
export function axisKind(labels: readonly string[]): AxisKind | null {
  if (isMonthly(labels))
    return 'month'
  if (labels.length === 0)
    return null
  if (labels.every(label => DAY.test(label) && real(label)))
    return 'day'
  return labels.every(label => real(CLOCK.exec(label)?.[1])) ? 'clock' : null
}

function real(day: string | undefined): boolean {
  const date = new Date(`${day}T00:00:00Z`)
  return Number.isFinite(date.getTime()) && date.toISOString().slice(0, 10) === day
}

/** The labels of an axis: dates in words, any other labels as they are. Two points never get one label. */
export function axisLabels(labels: string[], locale?: string): string[] {
  const kind = axisKind(labels)
  if (kind === null)
    return labels
  const years = new Set(labels.map(label => label.slice(0, 4))).size > 1
  const format = new Intl.DateTimeFormat(locale, {
    calendar: 'gregory', month: 'short', timeZone: 'UTC',
    ...(kind === 'month' ? { year: 'numeric' } : { day: 'numeric', ...(years ? { year: 'numeric' } : {}) }),
  })
  const write = (seconds: boolean) => labels.map((label) => {
    const day = format.format(new Date(`${label.slice(0, 7)}-${kind === 'month' ? '01' : label.slice(8, 10)}T00:00:00Z`))
    if (kind !== 'clock')
      return day
    const [, , minutes, second = '00'] = CLOCK.exec(label) ?? []
    return `${day}, ${minutes}${seconds ? `:${second}` : ''}`
  })
  const distinct = new Set(labels).size
  for (const seconds of kind === 'clock' ? [false, true] : [false]) {
    const shown = write(seconds)
    if (new Set(shown).size === distinct)
      return shown
  }
  return labels
}
