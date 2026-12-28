// SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
import { expect, it } from 'vitest'
import { attributeChange, dateText, display, isSafePreviewImage } from './forms'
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

it('renders meaningful labels for asset, product, and component references', () => {
  expect(display({ ref: ['asset', 'a1'] })).toBe('1 file')
  expect(display([{ ref: ['asset', 'a1'] }, { ref: ['asset', 'a2'] }])).toBe('2 files')
  expect(display(
    [{ ref: ['asset', 'a1'] }, { ref: ['asset', 'a2'] }],
    undefined,
    undefined,
    {
      assets: {
        a1: { asset_id: 'a1', filename: 'front.png', media_type: 'image/png', size: 120 },
        a2: { asset_id: 'a2', filename: 'spec.pdf', media_type: 'application/pdf', size: 400 },
      },
    },
  )).toBe('front.png, spec.pdf')
  expect(display(
    { ref: ['product', 'p1'] },
    undefined,
    undefined,
    { products: { p1: { sku: 'BOOT-01', title: 'Ridge Boot' } } },
  )).toBe('BOOT-01 · Ridge Boot')
  expect(display(
    { ref: ['component', 'c1'] },
    undefined,
    undefined,
    { components: { c1: { component_id: 'c1', title: 'Supplier Handbook' } } },
  )).toBe('Supplier Handbook')
})

it('allows only safe raster image types for inline previews', () => {
  expect(isSafePreviewImage('image/png')).toBe(true)
  expect(isSafePreviewImage('image/jpeg')).toBe(true)
  expect(isSafePreviewImage('image/webp')).toBe(true)
  expect(isSafePreviewImage('image/gif')).toBe(true)
  expect(isSafePreviewImage('image/svg+xml')).toBe(false)
  expect(isSafePreviewImage('text/html')).toBe(false)
  expect(isSafePreviewImage('application/pdf')).toBe(false)
})
