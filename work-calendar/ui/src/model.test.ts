// SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
import { expect, it } from 'vitest'
import { monthWeeks } from './days'
import { calendarDates, entryOf, undatedItems, weekBars } from './model'
import { item, schema } from './test/work'

const { dates } = calendarDates(schema)
const entry = (...args: Parameters<typeof item>) => entryOf(schema.compiled, dates!, item(...args))

it('uses the chosen date fields, or due_date without a choice', () => {
  expect(dates).toMatchObject({ due: { code: 'due' }, start: { code: 'start' } })
  const fields = [{ code: 'due_date', title: 'Due date', form: 'time', index: 'key' }]
  expect(calendarDates({ compiled: { ...schema.compiled, fields } }).dates).toEqual({ due: fields[0], start: undefined })
  expect(calendarDates({ compiled: { ...schema.compiled, fields: [] } })).toEqual({ unindexed: undefined })
  const plain = [{ code: 'due_date', title: 'Due date', form: 'time' }]
  expect(calendarDates({ compiled: { ...schema.compiled, fields: plain } })).toEqual({ unindexed: plain[0] })
})

it('puts items in rows and counts the ones without a row on each of their days', () => {
  const week = monthWeeks('2026-12')[3]!
  const { bars, more } = weekBars([
    entry('a', 'A', '2026-12-22', '2026-12-14'), entry('b', 'B', '2026-12-28', '2026-12-22'),
    entry('c', 'C', '2026-12-22'), entry('d', 'D', '2026-12-23', '2026-12-22'), entry('e', 'E', '2026-12-10'),
  ], week, 2)
  expect(bars.map(bar => [bar.entry.id, bar.row, bar.column, bar.span, bar.continues, bar.extends])).toEqual([
    ['a', 0, 1, 2, true, false], ['b', 1, 2, 6, false, true]])
  expect([...more]).toEqual([['2026-12-22', 2], ['2026-12-23', 1]])
})

it('shows an item that starts after its due date on the due date', () => {
  expect(entry('a', 'A', '2026-12-10', '2026-12-20')).toMatchObject({ start: '2026-12-10', due: '2026-12-10' })
})

it('offers only types that carry the due date as items without one', () => {
  expect(JSON.stringify(undatedItems(schema.compiled, dates!))).toContain('"value":["task"]')
})
