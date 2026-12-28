// SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
import { beforeEach, expect, it, vi } from 'vitest'
import { api } from '@wippy-fe/proxy'
import { assetUrl, componentRoute, pim } from './api'

beforeEach(() => {
  vi.mocked(api.get).mockReset()
  vi.mocked(api.post).mockReset()
})

it('passes idempotency namespace and key to apply only when provided', async () => {
  vi.mocked(api.post).mockResolvedValue({ data: { success: true, data: { applied: true, outcomes: [] } } } as never)
  await pim.apply('cat-1', [{ product: { id: 'p1' }, expect_version: 1 }], 'req-123')
  expect(api.post).toHaveBeenLastCalledWith('/api/v1/pim/catalogs/cat-1/apply', {
    items: [{ product: { id: 'p1' }, expect_version: 1 }],
    idempotency: { namespace: 'pim-ui', key: 'req-123' },
  })
  await pim.apply('cat-1', [{ product: { id: 'p1' }, expect_version: 1 }])
  expect(api.post).toHaveBeenLastCalledWith('/api/v1/pim/catalogs/cat-1/apply', {
    items: [{ product: { id: 'p1' }, expect_version: 1 }],
  })
})

it('encodes catalog and asset path segments and validates internal component routes', () => {
  expect(assetUrl('cat/a', 'asset/1?x=2')).toBe('/api/v1/pim/catalogs/cat%2Fa/assets/asset%2F1%3Fx%3D2')
  expect(componentRoute('c1', 'kickside.pim.binding:catalog')).toBe('/pim/c1')
  expect(componentRoute('c2', 'custom:impl', { route: '/workspace/c2' })).toBe('/workspace/c2')
  expect(componentRoute('c3', 'custom:impl', { route: '//evil.example/x' })).toBeUndefined()
  expect(componentRoute('c4', 'custom:impl', { route: 'javascript:alert(1)' })).toBeUndefined()
})
