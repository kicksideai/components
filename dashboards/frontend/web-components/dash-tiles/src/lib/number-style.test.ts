// SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
import { describe, expect, it } from 'vitest'
import { axisNumberFormat, radialNumberFormat, showNumber, showNumbers, showPair } from './number-style.ts'

const text = (value: number | string, style = {}, locale = 'en-US') => showNumber(value, style, locale).text

describe('the one number style of all tiles', () => {
  it('shows at most two decimals without any option, and keeps the exact value beside it', () => {
    expect(showNumber('389.60998374864573', { }, 'en-US')).toEqual({ text: '389.61', exact: '389.60998374864573' })
    expect(showNumber(38.5, {}, 'en-US')).toEqual({ text: '38.5' })
    // Float noise is not a digit of the value, so it never shows as the exact value.
    expect(showNumber(7220.2300000000005, {}, 'en-US')).toEqual({ text: '7,220.23' })
    expect(showNumber(0.1 + 0.2, {}, 'en-US')).toEqual({ text: '0.3' })
    expect(showNumber('12.50', {}, 'en-US')).toEqual({ text: '12.50' })
    expect(showNumber(2876912, {}, 'en-US')).toEqual({ text: '2,876,912' })
    expect(text('12345678901234567890.126')).toBe('12,345,678,901,234,567,890.13')
  })

  it('never shows a small number as zero', () => {
    expect(text(0.00042)).toBe('0.00042')
    expect(text(0.0123456)).toBe('0.012')
    expect(text(0)).toBe('0')
  })

  it('makes large numbers short and leaves small ones whole', () => {
    expect(showNumber(2876912, { format: 'compact' }, 'en-US')).toEqual({ text: '2.88M', exact: '2,876,912' })
    expect(text(1958000, { format: 'compact' })).toBe('1.96M')
    expect(text(1958, { format: 'compact' })).toBe('1,958')
    expect(text(7384, { format: 'compact' })).toBe('7,384')
    expect(text(7384.52, { format: 'compact' })).toBe('7,385')
    expect(text(-45123, { format: 'compact' })).toBe('-45.1K')
    expect(text(389.6099, { format: 'compact' })).toBe('389.61')
    expect(text(2876912, { format: 'compact', decimals: 1 })).toBe('2.9M')
  })

  it('writes a currency in its own place and language', () => {
    expect(showNumber(2876912, { format: 'compact', currency: 'USD' }, 'en-US')).toEqual({ text: '$2.88M', exact: '$2,876,912' })
    expect(text(2876912, { currency: 'USD' })).toBe('$2,876,912')
    expect(text(389.6, { currency: 'USD' })).toBe('$389.60')
    expect(text(-389.6099, { currency: 'USD' })).toBe('-$389.61')
    expect(text(1234.5, { currency: 'EUR' }, 'de-DE')).toBe('1.234,50 €')
    expect(text(7384, { format: 'compact', currency: 'USD' })).toBe('$7,384')
  })

  it('shows a ratio as a percent', () => {
    expect(showNumber(0.458333, { format: 'percent' }, 'en-US')).toEqual({ text: '45.8%', exact: '0.458333' })
    expect(text(0.458, { format: 'percent', decimals: 0 })).toBe('46%')
    expect(text(1, { format: 'percent' })).toBe('100%')
  })

  it('keeps the decimals that the author asks for', () => {
    expect(text(3, { decimals: 2 })).toBe('3.00')
    expect(text('1.23456', { decimals: 4 })).toBe('1.2346')
  })

  it('ignores a style that is not one', () => {
    expect(text(5, { format: 'other', currency: 'DOLLARS', decimals: -1 })).toBe('5')
  })

  it('gives an axis the options of Intl, and leaves plain numbers to the chart', () => {
    const write = (values: number[], style: object, value: number) => new Intl.NumberFormat('en-US', axisNumberFormat(values, style) ?? {}).format(value)
    expect(axisNumberFormat([1, 2.5], {})).toBeNull()
    expect(write([389.60998], {}, 389.60998)).toBe('389.61')
    expect(write([5000000], { format: 'compact', currency: 'USD' }, 5000000)).toBe('$5M')
    expect(write([2876912], { format: 'compact', currency: 'USD' }, 2876912)).toBe('$2.88M')
    expect(write([7384], { format: 'compact', currency: 'USD' }, 7384)).toBe('$7,384')
    expect(write([0.458], { format: 'percent' }, 0.458)).toBe('45.8%')
  })

  it('lets no value of a chart read as zero, and gives a round axis the decimals of its steps', () => {
    const write = (format: Intl.NumberFormatOptions | null, value: number) => new Intl.NumberFormat('en-US', format ?? {}).format(value)
    for (const style of [{}, { decimals: 0 }, { decimals: 2 }, { currency: 'USD' }, { format: 'percent' }, { format: 'compact' }])
      expect(write(axisNumberFormat([12_000, 0.0004], style), 0.0004), JSON.stringify(style)).toMatch(/[1-9]/)
    expect(write(axisNumberFormat([12, 0.004], { currency: 'USD' }), 12)).toBe('$12')
    // Intl takes no more decimals than this in every browser.
    for (const style of [{}, { currency: 'USD' }, { format: 'percent' }]) {
      expect(() => write(axisNumberFormat([1e-103], style), 1e-103)).not.toThrow()
      expect(() => showNumber(1e-103, style, 'en-US')).not.toThrow()
    }
    const wrong = Array.from({ length: 500 }, (_, i) => 0.02 * 1.05 ** i).filter((largest) => {
      const power = 10 ** Math.floor(Math.log10(largest / 10))
      const step = ([1, 2, 5, 10].find(size => size * power >= largest / 10) ?? 10) * power
      const format = radialNumberFormat([largest], { currency: 'USD', decimals: 0 })
      return new Set(Array.from({ length: 11 }, (_, i) => write(format, i * step))).size < 11
    })
    expect(wrong).toEqual([])
  })

  it('gives the numbers of one column equal decimals', () => {
    const column = (values: Array<number | string>, style = {}) => showNumbers(values, style, 'en-US').map(item => item.text)
    expect(column([314, 38.5, 1321.3])).toEqual(['314.0', '38.5', '1,321.3'])
    expect(column([0.5, 0.458333], { format: 'percent' })).toEqual(['50.0%', '45.8%'])
    expect(column([12, 3.456], { currency: 'USD' })).toEqual(['$12.00', '$3.46'])
    expect(column([12.345, 0.0004, -0.0004, 0])).toEqual(['12.35', '<0.01', '>-0.01', '0.00'])
  })

  it('shortens a column with one scale of decimals: none for K, one for M', () => {
    const column = (values: Array<number | string>, style = {}) => showNumbers(values, { format: 'compact', ...style }, 'en-US').map(item => item.text)
    expect(column([229400, 160000, 99800, 75940], { currency: 'USD' })).toEqual(['$229K', '$160K', '$100K', '$76K'])
    expect(column([3000000, 2876912, 880000, 7384, 412, 0.4])).toEqual(['3.0M', '2.9M', '880K', '7K', '412', '<1'])
    expect(column([1200000, 999600, -999600])).toEqual(['1.2M', '1.0M', '-1.0M'])
    expect(column([229400, 99800], { decimals: 1 })).toEqual(['229.4K', '99.8K'])
    expect(showNumbers([229400], { format: 'compact' }, 'en-US')).toEqual([{ text: '229K', exact: '229,400' }])
  })

  it('shortens a column only when its largest value is 100,000 or more', () => {
    const column = (values: Array<number | string>, style = {}) => showNumbers(values, { format: 'compact', ...style }, 'en-US').map(item => item.text)
    expect(column([85612, 47013, 322])).toEqual(['85,612', '47,013', '322'])
    expect(column([99999, '1232.95'], { currency: 'USD' })).toEqual(['$99,999', '$1,233'])
    expect(column([100000, 85612])).toEqual(['100K', '86K'])
    expect(column([38.5, 4])).toEqual(['38.5', '4.0'])
  })

  it('gives the two numbers of a comparison equal decimals', () => {
    const pair = (value: number, previous: number | null, style = {}) => {
      const { current, previous: before } = showPair(value, previous, style, 'en-US')
      return [current.text, before?.text]
    }
    const money = { format: 'compact', currency: 'USD' }
    expect(pair(2876912, 2101000, money)).toEqual(['$2.88M', '$2.10M'])
    expect(pair(2000000, 2128000, money)).toEqual(['$2.00M', '$2.13M'])
    expect(pair(3000000, 2000000, money)).toEqual(['$3M', '$2M'])
    expect(pair(12460000, 9870000, money)).toEqual(['$12.5M', '$9.9M'])
    expect(pair(1020000, 985000, money)).toEqual(['$1.02M', '$985K'])
    expect(pair(9800, 12400, { format: 'compact' })).toEqual(['9,800', '12,400'])
    expect(pair(12400, 9800, { format: 'compact' })).toEqual(['12.4K', '9.8K'])
    expect(pair(1284, 1196.333)).toEqual(['1,284', '1,196'])
    expect(pair(45, 45.333)).toEqual(['45.00', '45.33'])
    // Small numbers show the decimals of both, so a rounded one never tells another change.
    expect(pair(2, 0.6)).toEqual(['2.0', '0.6'])
    expect(pair(3, 1.25, { currency: 'USD' })).toEqual(['$3.00', '$1.25'])
    expect(pair(2, 0.625, { format: 'compact' })).toEqual(['2.00', '0.63'])
    expect(pair(84500, 79333.33)).toEqual(['84,500', '79,333'])
    expect(pair(2, 0.6, { decimals: 0 })).toEqual(['2', '1'])
    expect(pair(0.458, 0.5, { format: 'percent' })).toEqual(['45.8%', '50.0%'])
    expect(pair(0.5, 0.458, { format: 'percent' })).toEqual(['50.0%', '45.8%'])
    expect(pair(2876912, 2101000, { ...money, decimals: 1 })).toEqual(['$2.9M', '$2.1M'])
    expect(pair(2876912, null, money)).toEqual(['$2.88M', undefined])
  })
})

describe('showNumber at its limits', () => {
  it('never shows a small share as zero', () => {
    expect(showNumber(0.00042, { format: 'percent' }, 'en-US')).toEqual({ text: '<0.1%', exact: '0.00042' })
    expect(showNumber(-0.00042, { format: 'percent' }, 'en-US').text).toBe('>-0.1%')
    expect(showNumber(0, { format: 'percent' }, 'en-US').text).toBe('0%')
    expect(showNumbers([0.001, 250.5], { format: 'compact' }, 'en-US')[0]?.text).toBe('<0.01')
  })
  it('reads a decimal with a plus sign', () => {
    expect(showNumber('+0.458', { format: 'percent' }, 'en-US').text).toBe('45.8%')
  })
})
