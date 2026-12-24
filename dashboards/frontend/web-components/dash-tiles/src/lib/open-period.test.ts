// SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
import { describe, expect, it } from 'vitest'
import { buildChartData, plotData } from './chart.ts'
import { createEarlierSeries } from './compare.ts'
import { findOpenPeriod, openBucket } from './open-period.ts'

const now = new Date('2026-12-15T09:30:00Z')
const bucket = (labels: string[], grain?: string, at = now) => openBucket(labels, { grain, now: at, locale: 'en' })

describe('openBucket', () => {
  it('finds the month, the week or the day that is not over', () => {
    expect(bucket(['2026-10', '2026-11', '2026-12'])).toEqual({ index: 2, text: 'Dec so far' })
    expect(bucket(['2026-11-01', '2026-12-01'])).toEqual({ index: 1, text: 'Dec so far' })
    expect(bucket(['2026-11-01T00:00:00Z', '2026-12-01T00:00:00Z'])).toEqual({ index: 1, text: 'Dec so far' })
    expect(bucket(['2026-11-30', '2026-12-07', '2026-12-14'])).toEqual({ index: 2, text: 'Week of Dec 14 so far' })
    expect(bucket(['2026-11-09', '2026-12-14'], 'week')).toEqual({ index: 1, text: 'Week of Dec 14 so far' })
    expect(bucket(['2026-12-13', '2026-12-14', '2026-12-15'])).toEqual({ index: 2, text: 'Dec 15 so far' })
    expect(bucket(['2026-11-05', '2026-12-05'], 'month')).toEqual({ index: 1, text: 'Dec so far' })
  })

  it('finds none in a closed series, in quarters, in clock times, in one point and in other names', () => {
    for (const labels of [['2026-10', '2026-11'], ['2026-12-13', '2026-12-14'], ['2026-11-30', '2026-12-07'], ['2025-11', '2025-12'],
      ['2026-12-15T08:00:00Z', '2026-12-15T09:00:00Z'], ['2026-12'], ['East', 'West'], []])
      expect(bucket(labels), labels.join()).toBeNull()
    expect(bucket(['2026-07-01', '2026-10-01'], undefined, new Date('2026-10-20T00:00:00Z'))).toBeNull()
  })
})

describe('findOpenPeriod', () => {
  const find = (names: string[], rows: unknown[][], options: Record<string, unknown> = {}, at = now) => {
    const data = { fields: [{ name: 'x', type: 'string' }, ...names.map(name => ({ name, type: 'number' }))], rows }
    const chart = buildChartData(data, { x: 'x', y: names, series: null }).chart!
    const open = findOpenPeriod(chart, options, createEarlierSeries()(chart.datasets, options.compare), { now: at, locale: 'en' })
    return open && { ...open, keys: [...open.keys].map(key => JSON.parse(key)[1]) }
  }

  it('marks the present month in the series of the present period only', () => {
    expect(find(['this_year', 'last_year'], [['Nov', 9, 8], ['Dec', 4, 9]])).toEqual({ index: 1, text: 'Dec so far', keys: ['this_year'] })
    expect(find(['this_year', 'last_year'], [['November', 9, 8], ['December', 4, 9]])).toEqual({ index: 1, text: 'Dec so far', keys: ['this_year'] })
    expect(find(['sales', 'before'], [['Nov', 9, 8], ['Dec', 4, 9]], { compare: 'before' })).toMatchObject({ keys: ['sales'] })
    expect(find(['2025', '2026'], [['Nov', 9, 8], ['Dec', 4, 9]])).toMatchObject({ keys: ['2026'] })
    expect(find(['this_week', 'last_week'], [['Mon', 3, 4], ['Tue', 1, 4], ['Wed', null, 5]])).toEqual({ index: 1, text: 'Tue so far', keys: ['this_week'] })
  })

  it('does not take the name of a month alone for the present month', () => {
    expect(find(['sales'], [['Nov', 9], ['Dec', 4]])).toBeNull()
    expect(find(['this_year', 'last_year'], [['Nov', 9, 8], ['Dec', 4, 9], ['Jan', 7, 9]])).toBeNull()
  })

  it('marks every series of a date axis except an earlier one, when its last value is the open one', () => {
    expect(find(['web', 'store'], [['2026-11', 9, 8], ['2026-12', 4, null]])).toMatchObject({ index: 1, keys: ['web'] })
    expect(find(['web'], [['2026-12', 9], ['2026-11', 4]])).toBeNull()
  })

  it('leaves a series that has only the open value as it is, because its own name marks it', () => {
    // A projection: actual months, the running month as "so far", and the months ahead.
    const rows = [['2026-10', 9, null, null], ['2026-11', 8, null, null], ['2026-12', null, 1, null], ['2027-01', null, null, 9], ['2027-02', null, null, 9]]
    expect(find(['actual', 'so far', 'projected'], rows, { open_period: true })).toBeNull()
    expect(find(['so far', 'before'], [['2026-11', null, 8], ['2026-12', 4, 9]], { compare: 'before' })).toBeNull()
    expect(find(['web', 'store'], [['2026-11', 9, null], ['2026-12', 4, 2]])).toMatchObject({ keys: ['web'] })
  })

  it('is off with open_period: false', () => {
    expect(find(['web'], [['2026-11', 9], ['2026-12', 4]], { open_period: false })).toBeNull()
  })
})

describe('an open period in Chart.js', () => {
  const colors = { text: 'T', muted: 'M', grid: 'G', surface: 'rgb(255, 255, 255)', palette: ['rgb(185, 52, 31)'], fills: ['F'] }
  const data = { fields: [{ name: 'm', type: 'string' }, { name: 'v', type: 'number' }], rows: [['2026-10', 5], ['2026-11', 8], ['2026-12', 3]] }
  const chart = buildChartData(data, { x: 'm', y: ['v'], series: null }).chart!
  const open = findOpenPeriod(chart, {}, new Map(), { now, locale: 'en' })

  it('ends a line before the open period, which is a hollow point of its own', () => {
    const [line, tail, ...rest] = plotData(chart, 'line', colors, undefined, undefined, new Map(), open).datasets
    expect(rest).toEqual([])
    expect(line?.data).toEqual([5, 8, null])
    expect(tail).toMatchObject({ label: 'v', data: [null, null, 3], pointRadius: 4, pointBackgroundColor: colors.surface, pointBorderColor: 'rgb(185, 52, 31)', fill: false })
    expect(tail).not.toHaveProperty('borderDash')
  })

  it('shows the only closed reading as a point', () => {
    const two = buildChartData({ ...data, rows: data.rows.slice(1) }, { x: 'm', y: ['v'], series: null }).chart!
    const [line] = plotData(two, 'line', colors, undefined, undefined, new Map(), findOpenPeriod(two, {}, new Map(), { now, locale: 'en' })).datasets
    expect(line).toMatchObject({ data: [8, null], pointRadius: [3, 0] })
  })

  it('draws the last bar with a light fill and an outline', () => {
    const [bars, ...rest] = plotData(chart, 'bar', colors, undefined, undefined, new Map(), open).datasets
    expect(rest).toEqual([])
    expect(bars?.data).toEqual([5, 8, 3])
    expect(bars?.borderWidth).toEqual([0, 0, 1.5])
    expect((bars?.backgroundColor as string[]).slice(0, 2)).toEqual(['rgb(185, 52, 31)', 'rgb(185, 52, 31)'])
    expect((bars?.backgroundColor as string[])[2]).not.toBe('rgb(185, 52, 31)')
    expect((bars?.borderColor as string[])[2]).toBe('rgb(185, 52, 31)')
  })
})
