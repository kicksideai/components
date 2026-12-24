// SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
import { describe, expect, it } from 'vitest'
import { axisLabels, isMonthly } from './axis-labels.ts'

describe('months on an axis', () => {
  it('names months and first days of months with their year', () => {
    expect(axisLabels(['2025-01', '2025-02', '2026-01'], 'en-US')).toEqual(['Jan 2025', 'Feb 2025', 'Jan 2026'])
    expect(axisLabels(['2025-12-01', '2026-01-01'], 'en-US')).toEqual(['Dec 2025', 'Jan 2026'])
  })

  it('counts in the calendar of the data, so two months never get one name', () => {
    expect(axisLabels(['2014-02', '2014-03'], 'en-US-u-ca-hebrew')).toEqual(['Feb 2014', 'Mar 2014'])
  })

  it('names days and clock times, with the year only when there are two', () => {
    expect(axisLabels(['2026-12-01', '2026-12-08'], 'en-US')).toEqual(['Dec 1', 'Dec 8'])
    expect(axisLabels(['2025-12-31', '2026-01-01'], 'en-US')).toEqual(['Dec 31, 2025', 'Jan 1, 2026'])
    expect(axisLabels(['2026-12-15T15:42:11', '2026-12-15 16:00'], 'en-US')).toEqual(['Dec 15, 15:42', 'Dec 15, 16:00'])
    expect(axisLabels(['2026-12-15T15:42:11+01:00'], 'en-US')).toEqual(['Dec 15, 15:42'])
    expect(axisLabels(['2026-12-15T15:42:11', '2026-12-15T15:42:40'], 'en-US')).toEqual(['Dec 15, 15:42:11', 'Dec 15, 15:42:40'])
  })

  it('keeps the labels of the data when two of them would read the same', () => {
    const labels = ['2026-12-15T15:42:11.1', '2026-12-15T15:42:11.2']
    expect(axisLabels(labels, 'en-US')).toBe(labels)
  })

  it('leaves every other label as it is', () => {
    for (const labels of [[], ['2025-13'], ['2025-01', 'Total'], ['2025-02-30'], ['2025-01-01', 'Total'], ['2025', '2026'], ['2025-02-30T10:00']]) {
      expect(isMonthly(labels)).toBe(false)
      expect(axisLabels(labels, 'en-US')).toBe(labels)
    }
  })
})
