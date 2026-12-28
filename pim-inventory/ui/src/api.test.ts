// SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
import { beforeEach, expect, it, vi } from 'vitest'
import { api } from '@wippy-fe/proxy'
import { inventory } from './api'

const envelope = (data: unknown) => ({ data: { success: true, data } })
beforeEach(() => {
  vi.mocked(api.get).mockReset()
  vi.mocked(api.post).mockReset()
})

it('reads every stock and hold page with the returned continuation', async () => {
  const next = { kind: 'held' as const, expires_at: '2030-01-01T00:00:00Z', reservation_id: 'hold-1' }
  vi.mocked(api.get)
    .mockResolvedValueOnce(envelope({ stock: [{ product_id: 'product', location_id: 'main', on_hand: 3, reserved: 2, available: 1 }], held: [], next }))
    .mockResolvedValueOnce(envelope({ stock: [], held: [{ reservation_id: 'hold-2', product_id: 'product', location_id: 'main', qty: 2, state: 'held' }] }))
  const result = await inventory.stock('catalog', ['product'])
  expect(result.stock).toHaveLength(1)
  expect(result.held).toHaveLength(1)
  expect(api.get).toHaveBeenNthCalledWith(2, '/api/v1/pim-inventory/catalogs/catalog/stock', { params: { products: 'product', after: JSON.stringify(next) } })
})

it('propagates a later page failure', async () => {
  vi.mocked(api.get)
    .mockResolvedValueOnce(envelope({ stock: [], held: [], next: { kind: 'stock', product_id: 'product', location_id: 'main' } }))
    .mockResolvedValueOnce({ data: { success: false, error: 'stock read unavailable' } })
  await expect(inventory.stock('catalog', ['product'])).rejects.toThrow('stock read unavailable')
})

it('encodes catalog IDs across every inventory endpoint', async () => {
  const id = 'a/b?c#d'
  const base = '/api/v1/pim-inventory/catalogs/a%2Fb%3Fc%23d'
  vi.mocked(api.get)
    .mockResolvedValueOnce(envelope({ locations: [] }))
    .mockResolvedValueOnce(envelope({ stock: [], held: [] }))
  vi.mocked(api.post)
    .mockResolvedValueOnce(envelope({ location: { id: 'l1', code: 'main', title: 'Main', active: true }, created: true }))
    .mockResolvedValueOnce(envelope({ movement_id: 'm1' }))
    .mockResolvedValueOnce(envelope({ movement_id: 'm2' }))
    .mockResolvedValueOnce(envelope({ reservation_id: 'r1', state: 'released' }))

  await inventory.locations(id, true)
  await inventory.stock(id, ['p1'])
  await inventory.upsertLocation(id, { code: 'main', title: 'Main' })
  await inventory.receive(id, 'p1', 'l1', 5, 'k1')
  await inventory.adjust(id, 'p1', 'l1', 4, 'k2')
  await inventory.release(id, 'r1')

  expect(api.get).toHaveBeenNthCalledWith(1, `${base}/locations`, { params: { active: 'true' } })
  expect(api.get).toHaveBeenNthCalledWith(2, `${base}/stock`, { params: { products: 'p1' } })
  expect(api.post).toHaveBeenNthCalledWith(1, `${base}/locations`, { location: { code: 'main', title: 'Main' } })
  expect(api.post).toHaveBeenNthCalledWith(2, `${base}/receive`, { key: 'k1', product: { id: 'p1' }, location: { id: 'l1' }, qty: 5, note: undefined })
  expect(api.post).toHaveBeenNthCalledWith(3, `${base}/adjust`, { key: 'k2', product: { id: 'p1' }, location: { id: 'l1' }, on_hand: 4, note: undefined })
  expect(api.post).toHaveBeenNthCalledWith(4, `${base}/release`, { reservation_id: 'r1' })
})
