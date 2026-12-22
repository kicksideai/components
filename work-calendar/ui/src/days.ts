// SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
// Days are YYYY-MM-DD text. The arithmetic runs in UTC, so no time zone moves a day.
const DAY = 86_400_000

const at = (day: string) => Date.parse(day + 'T00:00:00Z')
const text = (time: number) => new Date(time).toISOString().slice(0, 10)

export function addDays(day: string, count: number) {
  return text(at(day) + count * DAY)
}

export function daysBetween(from: string, to: string) {
  return Math.round((at(to) - at(from)) / DAY)
}

// The day of the person who looks at the calendar.
export function today(now = new Date()) {
  const pad = (value: number) => String(value).padStart(2, '0')
  return `${now.getFullYear()}-${pad(now.getMonth() + 1)}-${pad(now.getDate())}`
}

export function monthOf(day: string) {
  return day.slice(0, 7)
}

export function shiftMonth(month: string, count: number) {
  const first = new Date(at(month + '-01'))
  first.setUTCMonth(first.getUTCMonth() + count)
  return text(first.valueOf()).slice(0, 7)
}

// The weeks that show a month, each from Monday to Sunday.
export function monthWeeks(month: string): string[][] {
  const first = month + '-01'
  const monday = addDays(first, -((new Date(at(first)).getUTCDay() + 6) % 7))
  const end = shiftMonth(month, 1) + '-01'
  const weeks: string[][] = []
  for (let day = monday; day < end; day = addDays(day, 7)) {
    weeks.push(Array.from({ length: 7 }, (_, index) => addDays(day, index)))
  }
  return weeks
}

export function formatDay(day: string, options: Intl.DateTimeFormatOptions) {
  return new Date(at(day)).toLocaleDateString(undefined, { ...options, timeZone: 'UTC' })
}

// A stored date is a day or a UTC instant; both begin with their day.
export function dayOf(value: unknown) {
  return typeof value === 'string' && /^\d{4}-\d{2}-\d{2}/.test(value) ? value.slice(0, 10) : undefined
}

// The stored value on another day; an instant keeps its time.
export function onDay(value: unknown, day: string) {
  return dayOf(value) ? day + (value as string).slice(10) : day
}
