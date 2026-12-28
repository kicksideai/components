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

it('uploads catalog assets with multipart/form-data header and caches metadata', async () => {
  const uploaded = { asset_id: 'asset-1', filename: 'photo.png', media_type: 'image/png', size: 123 }
  vi.mocked(api.post).mockResolvedValueOnce({ data: { success: true, data: uploaded } } as never)
  const file = new File([new Uint8Array([1, 2, 3])], 'photo.png', { type: 'image/png' })

  const result = await pim.uploadAsset('cat/1', file, 'media.photo')
  expect(result).toEqual(uploaded)
  expect(api.post).toHaveBeenCalledWith(
    '/api/v1/pim/catalogs/cat%2F1/assets',
    expect.any(FormData),
    { headers: { 'Content-Type': 'multipart/form-data' } },
  )
  const form = vi.mocked(api.post).mock.calls[0]?.[1] as FormData
  expect(form.get('file')).toBeInstanceOf(File)
  expect((form.get('file') as File).name).toBe('photo.png')
  expect(form.get('attribute')).toBe('media.photo')

  await expect(pim.assetMeta('cat/1', 'asset-1')).resolves.toEqual(uploaded)
  expect(api.get).not.toHaveBeenCalled()
})

it('fetches catalog asset bytes as an authenticated blob and surfaces JSON blob errors', async () => {
  const bytes = new Blob([new Uint8Array([137, 80, 78, 71])], { type: 'image/png' })
  vi.mocked(api.get).mockResolvedValueOnce({ data: bytes } as never)

  const blob = await pim.assetBlob('cat/1', 'asset/2')
  expect(blob).toBe(bytes)
  expect(api.get).toHaveBeenCalledWith(
    '/api/v1/pim/catalogs/cat%2F1/assets/asset%2F2',
    { responseType: 'blob' },
  )

  const jsonErrBlob = new Blob([JSON.stringify({ success: false, message: 'catalog asset not found' })], {
    type: 'application/json',
  })
  vi.mocked(api.get).mockRejectedValueOnce({ response: { status: 404, data: jsonErrBlob } })
  await expect(pim.assetBlob('cat/1', 'missing')).rejects.toThrow('catalog asset not found')
})

it('encodes catalog and asset path segments and validates internal component routes', () => {
  expect(assetUrl('cat/a', 'asset/1?x=2')).toBe('/api/v1/pim/catalogs/cat%2Fa/assets/asset%2F1%3Fx%3D2')
  expect(componentRoute('c1', 'kickside.pim.binding:catalog')).toBe('/pim/c1')
  expect(componentRoute('c2', 'custom:impl', { route: '/workspace/c2' })).toBe('/workspace/c2')
  expect(componentRoute('c3', 'custom:impl', { route: '//evil.example/x' })).toBeUndefined()
  expect(componentRoute('c4', 'custom:impl', { route: 'javascript:alert(1)' })).toBeUndefined()
})
