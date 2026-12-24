// SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
import { describe, expect, it } from 'vitest'
import { readableName, surfaceOf } from './surface'

describe('surfaceOf', () => {
  it.each([
    ['plain', 'plain', 'plain', 'plain'],
    ['card', 'card', 'card', 'card'],
    ['flat_note', 'plain', 'flat_note', 'plain'],
    ['glass2', 'card', 'glass2', 'card'],
    ['glass', undefined, 'glass', 'card'],
  ])('keeps the safe name %s with base %s', (surface, base, name, expected) => {
    expect(surfaceOf(surface, base)).toEqual({ name, base: expected })
  })

  it.each([undefined, null, 5, {}, '', 'Plain', 'a b', 'a"b', '1x', 'flat-note', 'a'.repeat(41)])('falls back to the card with the card base for %j', (surface) => {
    expect(surfaceOf(surface, 'plain')).toEqual({ name: 'card', base: 'card' })
  })

  it('accepts a name of 40 characters', () => {
    expect(surfaceOf('a'.repeat(40), 'plain')).toEqual({ name: 'a'.repeat(40), base: 'plain' })
  })
})

describe('readableName', () => {
  it('uses the stored name of the readable form', () => {
    expect(readableName('weekly-chart', 'weekly_chart')).toBe('weekly-chart')
  })

  it.each(['Weekly', 'a b', 'a"b', 'x_y', '1a', '', 7, null, undefined, 'a'.repeat(42)])('uses the id for the name %j', (name) => {
    expect(readableName(name, 'weekly_chart')).toBe('weekly-chart')
  })

  it('gives nothing without a usable name and id', () => {
    expect(readableName(undefined, undefined)).toBeUndefined()
    expect(readableName('bad name', '')).toBeUndefined()
  })
})
