// SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
import { beforeEach, expect, it, vi } from 'vitest'
import { api } from '@wippy-fe/proxy'
import { inventory } from './api'

const envelope = (data: unknown) => ({ data: { success: true, data } })
beforeEach(() => vi.mocked(api.get).mockReset())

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
