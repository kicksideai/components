// SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
import { beforeEach, expect, it, vi } from 'vitest'
import { flushPromises, mount } from '@vue/test-utils'
import { api } from '@wippy-fe/proxy'
import ProductsGrid from './ProductsGrid.vue'
import { emptySlots } from '../placements'
import { attribute, createSchema } from '../test/fixtures'

beforeEach(() => {
  localStorage.clear()
  vi.mocked(api.get).mockReset()
  vi.mocked(api.post).mockReset()
})

it('resolves asset filenames, product SKUs/titles, and component titles in grid cells', async () => {
  const base = createSchema()
  base.attributes['media.photo'] = { ...attribute, id: 2, type: 'kickside.pim.types:asset', form: 'ref', index: 'key', config: { target: 'asset' } }
  base.attributes['core.related'] = { ...attribute, id: 3, type: 'kickside.pim.types:reference', form: 'ref', index: 'key', config: { target: 'product' } }
  base.attributes['core.doc'] = { ...attribute, id: 4, type: 'kickside.pim.types:link', form: 'ref', index: 'key', config: { target: 'component' } }
  base.declaration.aspects = [{
    namespace: 'core',
    attributes: [
      { code: 'name', type: attribute.type },
      { code: 'related', type: 'kickside.pim.types:reference' },
      { code: 'doc', type: 'kickside.pim.types:link' },
    ],
  }, {
    namespace: 'media',
    attributes: [{ code: 'photo', type: 'kickside.pim.types:asset' }],
  }]

  vi.mocked(api.post).mockResolvedValue({
    data: {
      success: true,
      data: {
        items: [{
          product_id: 'p1', sku: 'SKU-1', family: 'generic', level: 0, is_item: true, status: 'active', version: 1, root_id: 'p1',
          values: {
            'media.photo': { ref: ['asset', 'a-grid-1'] },
            'core.related': { ref: ['product', 'p-grid-2'] },
            'core.doc': { ref: ['component', 'c-grid-1'] },
          },
        }],
        total: 1, rebuilding: false, as_of: 1,
      },
    },
  } as never)

  vi.mocked(api.get).mockImplementation(async (url: string) => {
    if (url.includes('/schema/options')) return { data: { success: true, data: { scopes: [] } } } as never
    if (url.includes('/assets/a-grid-1')) return { data: { success: true, data: { asset_id: 'a-grid-1', filename: 'cover.png', media_type: 'image/png', size: 100 } } } as never
    if (url.includes('/product')) {
      return {
        data: {
          success: true,
          data: {
            product: { product_id: 'p-grid-2', sku: 'ACC-9', family: 'generic', level: 0, is_item: true, status: 'active', version: 1, root_id: 'p-grid-2' },
            values: { 'core.name': { state: 'provided', value: 'Lace Kit', owner: 'p-grid-2' } },
            as_of: 1,
          },
        },
      } as never
    }
    if (url.includes('/api/v1/components/c-grid-1')) {
      return { data: { success: true, component_id: 'c-grid-1', impl_id: 'kickside.knowledge:kb', meta: { title: 'Care Guide' } } } as never
    }
    return { data: { success: true, tabs: [] } } as never
  })

  const w = mount(ProductsGrid, { props: { catalogId: 'cat-grid', schema: base, slots: emptySlots(), title: 'Catalog' } })
  await flushPromises()
  const text = w.text()
  expect(text).toContain('cover.png')
  expect(text).toContain('ACC-9 · Lace Kit')
  expect(text).toContain('Care Guide')
  expect(text).not.toContain('Linked asset')
  expect(text).not.toContain('Linked product')
  expect(text).not.toContain('Linked component')
  w.unmount()
})
