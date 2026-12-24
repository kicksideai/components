// SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
import { describe, expect, it } from 'vitest'
import { formatNumber } from './format.ts'
import { formatReading, kpiDelta, readKpi } from './kpi.ts'

describe('KPI comparisons', () => {
  it('calculates signed change and its meaning independently', () => {
    expect(kpiDelta(138, 100)).toMatchObject({ amount: '38.0%', sign: '+', direction: 'up', tone: 'good' })
    expect(kpiDelta(75, 100, 'down')).toMatchObject({ amount: '25.0%', sign: '−', direction: 'down', tone: 'good' })
    expect(kpiDelta(100, 100)).toMatchObject({ amount: '0.0%', sign: '', tone: 'neutral' })
    expect(kpiDelta(-50, -100)).toMatchObject({ amount: '50.0%', sign: '+' })
  })
  it('handles missing, zero, fractional and very large decimal baselines', () => {
    expect(kpiDelta(null, 100)).toBeNull()
    expect(kpiDelta(10, 0)).toBeNull()
    expect(kpiDelta('1.234', '1')).toMatchObject({ amount: '23.4%' })
    expect(kpiDelta('18014398509481986', '9007199254740993')).toMatchObject({ amount: '100%' })
  })
  it('writes one decimal below 100 % and none from there on', () => {
    const amount = (value: number) => kpiDelta(value, 1000)?.amount
    expect([1370, 1328, 1999.4, 1999.5, 2328, 3505].map(amount)).toEqual(['37.0%', '32.8%', '99.9%', '100%', '133%', '251%'])
  })
  it('gives the change of a percentage in percentage points', () => {
    const percent = { format: 'percent' }
    expect(kpiDelta(0.458, 0.453, 'up', percent)).toMatchObject({ amount: '0.5 pts', sign: '+', tone: 'good', words: 'up 0.5 percentage points' })
    expect(kpiDelta(0.027, 0.031, 'down', percent)).toMatchObject({ amount: '0.4 pts', sign: '−', tone: 'good', words: 'down 0.4 percentage points' })
    expect(kpiDelta(0.5, '0.5', 'up', percent)).toMatchObject({ amount: '0.0 pts', sign: '', words: 'no change' })
    expect(kpiDelta(2.5, 1, 'up', percent)).toMatchObject({ amount: '150 pts' })
    // Points need no baseline to divide by, so a start at zero has a change.
    expect(kpiDelta(0.031, 0, 'up', percent)).toMatchObject({ amount: '3.1 pts' })
    expect(kpiDelta(null, 0.5, 'up', percent)).toBeNull()
    // A number with the unit % is in points already.
    expect(kpiDelta(45.8, 45.3, 'up', { unit: ' %' })).toMatchObject({ amount: '0.5 pts', words: 'up 0.5 percentage points' })
    // A reading with more decimals shows them in its change too.
    expect(kpiDelta(0.0245, 0.0241, 'up', { format: 'percent', decimals: 2 })).toMatchObject({ amount: '0.04 pts' })
    expect(kpiDelta(138, 100, 'up', { format: 'compact' })?.words).toBeUndefined()
  })
  it.each([
    [1240000, { unit: 'calls' }, '1,240,000\u202Fcalls'],
    [84500, { unit: 'sessions' }, '84,500\u202Fsessions'],
    [32.3, { unit: '%' }, '32.3%'],
    [8940, { prefix: '$' }, '$8,940'],
    [1.2, { unit: 's' }, '1.2\u202Fs'],
    [1.2, { unit: ' s' }, '1.2 s'],
    [2.48, { unit: 'B' }, '2.48B'],
    [42, { prefix: 'État' }, 'État\u202F42'],
  ])('spaces the affixes for %s with %j', (value, options, expected) => {
    expect(formatReading(value, options, 'en')).toBe(expected)
  })

  it('formats signs, currency and units without decorating missing values', () => {
    expect(formatReading(38, { signed: true, unit: '%' }, 'en')).toBe('+38%')
    expect(formatReading(0, { signed: true, prefix: '$' }, 'en')).toBe('$0')
    expect(formatReading(null, { unit: '%' }, 'en')).toBe('No value')
  })
})

const frame = (rows: unknown[][], type = 'number') => ({
  schema: 'kickside.dashboard_frame',
  fields: [{ name: 'tokens', type, nullable: false }, { name: 'calls', type: 'number', nullable: false }],
  rows,
})

describe('formatNumber', () => {
  it('groups digits by the locale', () => {
    expect(formatNumber(550135, 'en')).toBe('550,135')
    expect(formatNumber(550135, 'de')).toBe('550.135')
    expect(formatNumber(14, 'en')).toBe('14')
  })

  it('shows a very small number and a very large one in full, without an exponent', () => {
    expect(formatNumber(1e-25, 'en')).toBe('0.0000000000000000000000001')
    expect(formatNumber(1.5e-7, 'en')).toBe('0.00000015')
    expect(formatNumber(1e21, 'en')).toBe('1,000,000,000,000,000,000,000')
    expect(formatNumber(-2.5e22, 'en')).toBe('-25,000,000,000,000,000,000,000')
  })

  it('shows a fraction without the noise of float arithmetic, and an integer with every digit', () => {
    expect(formatNumber(0.1 + 0.2, 'en')).toBe('0.3')
    expect(formatNumber(-(0.1 + 0.2), 'en')).toBe('-0.3')
    // A sum of cents from a database: the float of 7220.23 plus a little noise.
    expect(formatNumber(7220.2300000000005, 'en')).toBe('7,220.23')
    expect(formatNumber(0.123456789012345, 'en')).toBe('0.123456789012345')
    expect(formatNumber(Number.MAX_SAFE_INTEGER, 'en')).toBe('9,007,199,254,740,991')
    expect(formatNumber('7220.2300000000005', 'en')).toBe('7,220.2300000000005')
  })

  it('does not throw for a decimal beyond what Intl holds, and keeps every digit', () => {
    const fraction = '1'.repeat(101)
    expect(formatNumber('0.' + fraction, 'en')).toBe('0.' + fraction)
    expect(formatNumber('123456789012345678901234567890.5', 'en')).toBe('123,456,789,012,345,678,901,234,567,890.5')
    expect(formatNumber('-0.' + fraction, 'de')).toBe('-0,' + fraction)
  })

  it('gives back a text that is not a plain decimal as it is', () => {
    expect(formatNumber('1e5', 'en')).toBe('1e5')
    expect(formatNumber(Number.NaN, 'en')).toBe('NaN')
  })

  it('shows every digit of a number, not three', () => {
    expect(formatNumber(1.23456, 'en')).toBe('1.23456')
    expect(formatNumber(0.30000000000001, 'en')).toBe('0.30000000000001')
  })

  it('keeps a decimal string exact', () => {
    expect(formatNumber('12345678901234567890', 'en')).toBe('12,345,678,901,234,567,890')
    expect(formatNumber('1234.5', 'en')).toBe('1,234.5')
    expect(formatNumber('-0.10', 'en')).toBe('-0.10')
    expect(formatNumber('1234.50', 'en')).toBe('1,234.50')
    expect(formatNumber('0.000000000000000001', 'en')).toBe('0.000000000000000001')
  })
})

describe('readKpi', () => {
  it.each(['rows', 'schema'])('reads a record field named %s', (field) => {
    expect(readKpi({ [field]: 24 }, field)).toEqual({ value: 24, error: null })
  })

  it('retains frame validation for a schema marker or frame structure', () => {
    expect(readKpi({ schema: 'kickside.dashboard_frame', value: 24 }, 'value').error?.code).toBe('format_mismatch')
    expect(readKpi({ fields: [{ name: 'value' }], rows: [[24]] }, 'value')).toEqual({ value: 24, error: null })
  })

  it('reads the mapped field of the single row', () => {
    expect(readKpi(frame([[550135, 38]]), 'tokens')).toEqual({ value: 550135, error: null })
    expect(readKpi(frame([[550135, 38]]), 'calls')).toEqual({ value: 38, error: null })
  })

  it('keeps zero as zero', () => {
    expect(readKpi(frame([[0, 0]]), 'tokens').value).toBe(0)
  })

  it('reads a decimal that travels as a string', () => {
    expect(readKpi(frame([['12.50', 1]], 'decimal'), 'tokens')).toEqual({ value: '12.50', error: null })
  })

  it('gives null for no row or a null cell, never 0', () => {
    expect(readKpi(frame([]), 'tokens')).toEqual({ value: null, error: null })
    expect(readKpi(frame([[null, 1]]), 'tokens')).toEqual({ value: null, error: null })
  })

  it('reports a format mismatch for a missing field, a non-number or a non-frame', () => {
    expect(readKpi(frame([[1, 1]]), 'nope').error).toMatchObject({ code: 'format_mismatch', field: 'nope' })
    expect(readKpi(frame([['abc', 1]]), 'tokens').error).toMatchObject({ code: 'format_mismatch', field: 'tokens' })
    expect(readKpi(frame([[true, 1]]), 'tokens').error?.code).toBe('format_mismatch')
    expect(readKpi({ text: 'x' }, 'tokens').error?.code).toBe('format_mismatch')
    expect(readKpi(null, 'tokens').error?.code).toBe('format_mismatch')
  })
})
