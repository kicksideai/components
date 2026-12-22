// SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
import { expect, it } from 'vitest'
import { addDays, dayOf, daysBetween, monthWeeks, onDay, shiftMonth, today } from './days'

it('shows whole weeks from Monday around the month', () => {
  const december = monthWeeks('2026-12')
  expect(december).toHaveLength(5)
  expect([december[0]![0], december.at(-1)![6]]).toEqual(['2026-11-30', '2027-01-03'])
  expect(monthWeeks('2027-02')).toHaveLength(4)
  expect(monthWeeks('2026-08')).toHaveLength(6)
})

it('counts days over clock changes and years', () => {
  expect(addDays('2026-10-24', 2)).toBe('2026-10-26')
  expect(addDays('2026-03-29', -1)).toBe('2026-03-28')
  expect(daysBetween('2026-12-31', '2027-01-02')).toBe(2)
  expect(shiftMonth('2026-01', -1)).toBe('2025-12')
})

it('keeps a day a day and the time of an instant', () => {
  expect(dayOf('2026-12-24')).toBe('2026-12-24')
  expect(dayOf('2026-12-24T23:30:00Z')).toBe('2026-12-24')
  expect(onDay('2026-12-24', '2026-12-26')).toBe('2026-12-26')
  expect(onDay('2026-12-24T23:30:00Z', '2026-12-26')).toBe('2026-12-26T23:30:00Z')
  expect(onDay(undefined, '2026-12-26')).toBe('2026-12-26')
  expect(today(new Date(2026, 11, 5, 23, 59))).toBe('2026-12-05')
})
