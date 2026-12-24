// SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
import { describe, expect, it } from 'vitest'
import { readTrend, trendEnds, trendShape, trendText } from './trend.ts'

const months = { fields: [{ name: 'month', type: 'string' }, { name: 'revenue', type: 'decimal' }], rows: [['2026-01', '3300000'], ['2026-02', '2500000'], ['2026-03', '2900000']] }
const usd = { format: 'compact', currency: 'USD' } as const

describe('the trend of a number card', () => {
  it('finds the measure and the dimension by type, or takes the mapped fields', () => {
    expect(readTrend(months, {}).points?.map(point => point.value)).toEqual([3300000, 2500000, 2900000])
    const two = { fields: [{ name: 'orders', type: 'number' }, { name: 'day', type: 'date' }, { name: 'revenue', type: 'number' }], rows: [[1, '2026-01-01', 10], [2, '2026-01-02', 20]] }
    expect(readTrend(two, {}).points?.map(point => [point.name, point.value])).toEqual([['2026-01-01', 1], ['2026-01-02', 2]])
    expect(readTrend(two, { trend_x: 'day', trend_y: ['revenue'] }).points?.map(point => point.value)).toEqual([10, 20])
  })

  it('puts dates in their order, and leaves names in the order of the data', () => {
    const turned = { ...months, rows: [...months.rows].reverse() }
    expect(readTrend(turned, {}).points?.map(point => point.name)).toEqual(['2026-01', '2026-02', '2026-03'])
    const names = { fields: months.fields, rows: [['Q2', 1], ['Q1', 2]] }
    expect(readTrend(names, {}).points?.map(point => point.name)).toEqual(['Q2', 'Q1'])
  })

  it('names the measure of the line', () => {
    expect(readTrend(months, {}).measure).toBe('revenue')
    const two = { fields: [{ name: 'orders', type: 'number' }, { name: 'day', type: 'date' }, { name: 'net_revenue', type: 'number' }], rows: [[1, '2026-01-01', 10]] }
    expect(readTrend(two, { trend_y: 'net_revenue' }).measure).toBe('net_revenue')
  })

  it('writes the first and the last x value in the short date style of a table', () => {
    const ends = (names: string[]) => trendEnds(names.map(name => ({ name, value: 1, exact: 1 })), 'en')
    expect(ends(['2026-12-01', '2026-12-02', '2026-12-15'])).toEqual(['Dec 1', 'Dec 15'])
    expect(ends(['2026-12-01T00:00:00Z', '2026-12-15T00:00:00Z'])).toEqual(['Dec 1', 'Dec 15'])
    expect(ends(['2025-12-31', '2026-01-01'])).toEqual(['Dec 31, 2025', 'Jan 1, 2026'])
    expect(ends(['2026-01', '2026-03'])).toEqual(['Jan 2026', 'Mar 2026'])
    expect(ends(['Q1', 'Q2'])).toEqual(['Q1', 'Q2'])
  })

  it('reports a frame that it cannot draw', () => {
    expect(readTrend({ value: 1 }, {}).error?.code).toBe('format_mismatch')
    expect(readTrend(months, { trend_y: 'cost' }).error).toMatchObject({ code: 'format_mismatch', field: 'cost' })
    expect(readTrend({ fields: [{ name: 'a', type: 'string' }], rows: [] }, {}).error?.code).toBe('format_mismatch')
    expect(readTrend({ fields: months.fields, rows: [['2026-01', 'many']] }, {}).error?.field).toBe('revenue')
  })

  it('says how many months, days, weeks or points the line has, and its ends in the style of the card', () => {
    expect(trendText(readTrend(months, {}).points ?? [], usd, 'en')).toBe('Trend of 3 months, from $3.3M to $2.9M')
    const at = (names: string[]) => trendText(names.map((name, i) => ({ name, value: i, exact: i })), {}, 'en')
    expect(at(['2026-01-01', '2026-01-02'])).toBe('Trend of 2 days, from 0 to 1')
    expect(at(['2026-01-05', '2026-01-12', '2026-01-19'])).toBe('Trend of 3 weeks, from 0 to 2')
    expect(at(['Q1', 'Q2'])).toBe('Trend of 2 points, from 0 to 1')
  })

  it('draws from edge to edge, breaks at a missing value and marks the last reading', () => {
    const shape = trendShape([1, 3, null, 2, 2].map((value, i) => ({ name: String(i), value, exact: value })))
    expect(shape?.line.match(/M/g)).toHaveLength(2)
    expect(shape?.line.startsWith('M0,')).toBe(true)
    expect(shape?.last.x).toBe(100)
    expect(shape?.area.match(/Z/g)).toHaveLength(2)
    expect(trendShape([{ name: 'a', value: 1, exact: 1 }, { name: 'b', value: null, exact: null }])).toBeNull()
    const flat = trendShape([4, 4].map((value, i) => ({ name: String(i), value, exact: value })))
    expect(flat?.line).toBe('M0,50L100,50')
  })
})

it('takes the last segment out of the line when its period is not over', () => {
  const points = [['a', 1], ['b', 3], ['c', 2]].map(([name, value]) => ({ name: String(name), value: Number(value), exact: Number(value) }))
  const closed = trendShape(points)
  const open = trendShape(points, true)
  expect(open?.last).toEqual(closed?.last)
  expect(closed?.line.startsWith(open?.line ?? '-')).toBe(true)
  // Neither the line nor the light area goes to the open point.
  expect(open?.line).not.toContain(`${closed?.last.x},${closed?.last.y}`)
  expect(open?.area).not.toContain('100,')
  expect(closed?.area).toContain('L100,100')
})
