// SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
import { describe, expect, it } from 'vitest'
import { readable, termLabel } from '../src/forms'
import { coordinateKey, parseRecord } from '../src/state'

describe('edit identity', () => {
  it('projects dirty coordinates onto the declared scope in canonical order', () => {
    expect(coordinateKey('core.name', [], { locale: 'en' })).toBe(coordinateKey('core.name', [], { locale: 'fr' }))
    expect(coordinateKey('core.name', ['locale', 'channel'], { channel: 'web', locale: 'en' })).toBe('core.name|{"channel":"web","locale":"en"}')
    expect(coordinateKey('core.name', ['market', 'locale'], { locale: 'en', market: 'us', channel: 'web' }))
      .toBe(coordinateKey('core.name', ['locale', 'market'], { market: 'us', locale: 'en' }))
  })
  it('accepts record objects and rejects scalar and array JSON', () => {
    expect(parseRecord('{"width":3}')).toEqual({ width: 3 })
    for (const text of ['null', '[]', '"value"', '{']) expect(() => parseRecord(text)).toThrow()
  })
})

it('labels terms by English, another available language, or code', () => {
  expect(termLabel({ code: 'blue', labels: { en: 'Blue', de: 'Blau' }, retired: false })).toBe('Blue')
  expect(termLabel({ code: 'blue', labels: { de: 'Blau' }, retired: false })).toBe('Blau')
  expect(termLabel({ code: 'blue', labels: {}, retired: false })).toBe('blue')
})

it('shows server labels and hides opaque ids', () => {
  expect(readable('Ada Lovelace', 'Person')).toBe('Ada Lovelace')
  expect(readable('95fc46c1-4d10-4786-aad3-b05bfb37e89c', 'Person')).toBe('Person')
  expect(readable('kickside.pim.inventory.binding:stock', 'Scope')).toBe('Scope')
})
