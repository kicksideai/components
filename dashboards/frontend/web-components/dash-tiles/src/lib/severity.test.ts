// SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
import { describe, expect, it } from 'vitest'
import { orderBySeverity, orderCategories, severityTones } from './severity.ts'

const frame = (values: unknown[]) => ({ fields: [{ name: 'priority', type: 'string' }, { name: 'n', type: 'number' }], rows: values.map((value, i) => [value, i]) })
const order = (values: unknown[], field = 'priority') => (orderBySeverity(frame(values), field) as { rows: unknown[][] }).rows.map(row => row[0])

describe('orderBySeverity', () => {
  it('puts severities and priorities from the worst to the least', () => {
    expect(order(['low', 'Urgent', 'normal', 'HIGH'])).toEqual(['Urgent', 'HIGH', 'normal', 'low'])
    expect(order(['Medium', 'Low', 'Critical'])).toEqual(['Critical', 'Medium', 'Low'])
  })

  it('puts an empty name last', () => {
    expect(order([null, 'low', '', 'high'])).toEqual(['high', 'low', null, ''])
  })

  it('leaves other categories, and a mix of both, in the order of the data', () => {
    expect(order(['low', 'high', 'Europe'])).toEqual(['low', 'high', 'Europe'])
    expect(order([null, 'low'], 'absent')).toEqual([null, 'low'])
    expect(order([null, null])).toEqual([null, null])
  })

  it('does not change the data of the page', () => {
    const data = frame(['low', 'high'])
    orderBySeverity(data, 'priority')
    expect(data.rows[0]?.[0]).toBe('low')
  })
})

describe('orderCategories', () => {
  const names = (order: unknown, values: unknown[] = ['low', 'high', 'medium']) => (orderCategories(frame(values), 'priority', order, true) as { rows: unknown[][] }).rows.map(row => row[0])

  it('lets the order of the author win, and puts the names that it leaves out behind it', () => {
    expect(names(['medium', 'low'])).toEqual(['medium', 'low', 'high'])
    expect(names(['West', 'East'], ['East', 'North', 'West'])).toEqual(['West', 'East', 'North'])
    expect(names(['No priority'], ['low', null])).toEqual([null, 'low'])
  })

  it('orders severities without an order of the author, where the chart asks for it', () => {
    expect(names(undefined)).toEqual(['high', 'medium', 'low'])
    expect(names([])).toEqual(['high', 'medium', 'low'])
    const data = frame(['low', 'high'])
    expect(orderCategories(data, 'priority', undefined, false)).toBe(data)
  })
})

describe('severityTones', () => {
  const tones = (values: unknown[], authored?: unknown) => severityTones(frame(values), 'priority', authored)

  it('gives each severity its own tone, so that the eye finds the worst one first', () => {
    expect(tones(['low', 'Urgent', 'normal', 'high', null])).toEqual({ 'Urgent': 'bad', 'high': 'warning', 'normal': 'routine', 'low': 'neutral', 'No priority': 'neutral' })
    expect(tones(['Critical', 'Medium'])).toEqual({ Critical: 'bad', Medium: 'routine' })
    // A tone does not depend on the other names, so a filter changes no colour.
    expect(tones(['low', 'high'])).toEqual({ low: 'neutral', high: 'warning' })
  })

  it('lets the author win, but keeps a normal severity quiet', () => {
    expect(tones(['urgent', 'normal', 'low'], { urgent: 'warning', normal: 'info', low: 'info' })).toEqual({ urgent: 'warning', normal: 'routine', low: 'info' })
    expect(tones(['urgent', 'normal'], { normal: 'good' })).toEqual({ urgent: 'bad', normal: 'good' })
  })

  it('gives other categories only the tones of the author', () => {
    expect(tones(['East', 'high'])).toEqual({})
    expect(tones(['East', 'normal'], { normal: 'info' })).toEqual({ normal: 'info' })
  })
})
