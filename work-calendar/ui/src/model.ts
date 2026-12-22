// SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
import { dayOf } from './days'
import type { BoardSchema, Dates, Entry, Field, Item, Schema, State, Tone } from './types'
import { ApiError } from './work'

const plugin = 'kickside.work.calendar:plugin'

// The board's settings name the fields; without them the calendar uses due_date.
export function calendarDates(board: BoardSchema): { dates?: Dates; unindexed?: Field } {
  const states = Array.isArray(board.plugins) ? board.plugins : []
  const config = states.find(state => state.plugin === plugin)?.config ?? {}
  const date = (code?: string) => board.compiled.fields.find(field =>
    field.code === code && field.form === 'time' && !['set', 'list'].includes(field.cardinality ?? ''))
  const indexed = (field?: Field) => field?.index !== undefined && field.index !== 'none'
  const due = date(config.due_field ?? 'due_date')
  const start = date(config.start_field)
  const unindexed = [due, start].find(field => field && !indexed(field))
  return due && !unindexed ? { dates: { due, start } } : { unindexed }
}

function stateOf(schema: Schema, item: Item, id: string): State | undefined {
  const process = schema.processes.find(entry => entry.id === schema.item_types.find(type => type.id === item.type)?.process)
  return process?.states.find(state => state.id === id)
}

function toneOf(state?: State): Tone {
  if (state?.id === 'blocked') return 'danger'
  if (state?.category === 'completed') return 'success'
  if (state?.kind === 'gate' || state?.id === 'review') return 'warn'
  return state?.category === 'started' ? 'info' : undefined
}

export function entryOf(schema: Schema, dates: Dates, item: Item): Entry {
  const ids = typeof item.state === 'string' ? [item.state] : Object.values(item.state)
  const states = ids.map(id => stateOf(schema, item, id))
  const due = dayOf(item.values[dates.due.code])
  const start = dates.start && dayOf(item.values[dates.start.code])
  const title = item.values.title ?? item.values.name
  return {
    id: item.id, item, due,
    // An item that starts after it is due stands on its due date.
    start: start && due && start < due ? start : due,
    title: typeof title === 'string' && title ? title : item.key,
    status: states.map((state, index) => state?.name ?? ids[index]!.replaceAll('_', ' ')).join(', '),
    tone: toneOf(states[0]),
    done: states.every(state => state?.category === 'completed' || state?.category === 'canceled'),
  }
}

const open = { field: 'category', op: 'nin', value: ['completed', 'canceled'] }

export function itemsBetween(dates: Dates, first: string, after: string) {
  const begins = (field: Field) => ({ field: field.code, op: 'lt', value: after })
  return { and: [
    { field: dates.due.code, op: 'gte', value: first },
    dates.start ? { or: [begins(dates.due), begins(dates.start)] } : begins(dates.due),
  ] }
}

export function overdueItems(dates: Dates, today: string) {
  return { and: [{ field: dates.due.code, op: 'lt', value: today }, open] }
}

export function undatedItems(schema: Schema, dates: Dates) {
  const types = schema.item_types.filter(type => type.fields?.includes(dates.due.code)).map(type => type.id)
  return { and: [{ field: dates.due.code, op: 'is_null', value: true }, { field: 'type', op: 'in', value: types }, open] }
}

export interface Bar { entry: Entry; column: number; span: number; row: number; continues: boolean; extends: boolean }

// The bars of one week in a fixed number of rows. A day counts the items that found no row.
export function weekBars(entries: Entry[], week: string[], rows: number) {
  const first = week[0]!, last = week[6]!
  const taken = Array.from({ length: rows }, () => new Set<string>())
  const bars: Bar[] = []
  const more = new Map<string, number>()
  const inWeek = entries.filter(entry => entry.due && entry.start! <= last && entry.due >= first)
    .sort((a, b) => compare(a.start!, b.start!) || compare(b.due!, a.due!) || compare(a.id, b.id))
  for (const entry of inWeek) {
    const days = week.filter(day => day >= entry.start! && day <= entry.due!)
    const row = taken.findIndex(used => !days.some(day => used.has(day)))
    if (row < 0) {
      for (const day of days) more.set(day, (more.get(day) ?? 0) + 1)
      continue
    }
    for (const day of days) taken[row]!.add(day)
    bars.push({ entry, row, column: week.indexOf(days[0]!) + 1, span: days.length, continues: entry.start! < first, extends: entry.due! > last })
  }
  return { bars, more }
}

function compare(a: string, b: string) {
  return a < b ? -1 : a > b ? 1 : 0
}

export function entriesOn(entries: Entry[], day: string) {
  return entries.filter(entry => entry.due && entry.start! <= day && entry.due >= day)
}

export function isAccessLoss(error: unknown) {
  return error instanceof ApiError && [401, 403, 404].includes(error.status ?? 0)
}

const messages: Record<string, string> = {
  work_read_incomplete: 'Work is updating this board. Try again in a moment.',
  permission_denied: 'You do not have permission to make this change.',
  field_denied: 'You cannot change this date.',
  field_read_only: 'You cannot change this date.',
  item_not_found: 'This is no longer on the board.',
}

export function problem(error: unknown): string {
  const code = error instanceof ApiError ? error.details?.code : undefined
  if (typeof code === 'string' && Object.hasOwn(messages, code)) return messages[code]!
  const status = error instanceof ApiError ? error.status : undefined
  if (status === 403) return 'You do not have access to do that.'
  if (status === 404) return 'That board or item is no longer available.'
  return error instanceof ApiError ? 'Work could not complete the request. Try again.'
    : 'Could not reach Work. Check your connection and try again.'
}
