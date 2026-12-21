// SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
import { expect, it } from 'vitest'
import { attributeChange, dateText, display } from './forms'
import { attribute } from './test/fixtures'

const date = { ...attribute, type: 'kickside.pim.types:date', form: 'time' }
const instant = { ...attribute, type: 'kickside.pim.types:datetime', form: 'time' }

it('shows a date the same way in a cell, a field and the history', () => {
  const day = dateText('2026-09-01', true)
  expect(day).not.toBe('2026-09-01')
  expect(display('2026-09-01', undefined, date)).toBe(day)
  expect(attributeChange('Released', undefined, '2026-09-01', date)).toBe('Released set to ' + day)
  expect(display('2026-09-01T08:30:00Z', undefined, instant)).toBe(dateText('2026-09-01T08:30:00Z', false))
})
