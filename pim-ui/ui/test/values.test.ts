// SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
import { describe, expect, it } from 'vitest'
import { attributeChange, display, isNumeric } from '../src/forms'
import { attribute } from '../src/test/fixtures'
import type { AttributeView } from '../src/types'

const typed = (type: string, form: string, config: Record<string, unknown> = {}): AttributeView =>
  ({ ...attribute, type: 'kickside.pim.types:' + type, form, config })
const dollars = typed('money', 'dec', { currency: 'USD', scale: 2 })

describe('values as their type declares them', () => {
  it('shows money with its currency and decimals', () => {
    expect(display({ m: 129, e: 0 }, undefined, dollars)).toBe('$129.00')
    expect(display({ m: 12999, e: -2 }, undefined, dollars)).toBe('$129.99')
    expect(display({ m: 129, e: 2 }, undefined, dollars)).toBe('$12,900.00')
    expect(display({ m: -5, e: -1 }, undefined, dollars)).toBe('-$0.50')
    expect(display({ m: 1500, e: 0 }, undefined, typed('money', 'dec', { currency: 'JPY' }))).toBe('¥1,500')
  })
  it('keeps every digit a person entered', () => {
    expect(display({ m: 129995, e: -3 }, undefined, dollars)).toBe('$129.995')
  })
  it('shows money without a declared currency as an amount only', () => {
    expect(display({ m: 129, e: 0 }, undefined, typed('money', 'dec', { scale: 2 }))).toBe('129.00')
  })
  it('names a currency code the browser does not know', () => {
    expect(display({ m: 5, e: 0 }, undefined, typed('money', 'dec', { currency: 'points', scale: 0 }))).toBe('5 points')
  })
  it('shows a number with its declared decimals and an integer as it is', () => {
    expect(display({ m: 25, e: -1 }, undefined, typed('number', 'dec', { scale: 2 }))).toBe('2.50')
    expect(display({ m: 25, e: -1 }, undefined, typed('number', 'dec'))).toBe('2.5')
    expect(display(12900, undefined, typed('integer', 'int'))).toBe('12900')
  })
  it('uses the same words in the history', () => {
    expect(attributeChange('Price', { m: 129, e: 0 }, { m: 149, e: 0 }, dollars)).toBe('Price: $129.00 → $149.00')
  })
  it('knows which columns hold numbers', () => {
    expect(isNumeric(dollars)).toBe(true)
    expect(isNumeric(typed('integer', 'int'))).toBe(true)
    expect(isNumeric(typed('quantity', 'quantity'))).toBe(true)
    expect(isNumeric(typed('text', 'text'))).toBe(false)
    expect(isNumeric({ ...dollars, cardinality: 'list' })).toBe(false)
  })
})
