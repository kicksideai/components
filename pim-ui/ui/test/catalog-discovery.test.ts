// SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
import { afterEach, beforeEach, expect, it, vi } from 'vitest'
import { flushPromises, mount, type VueWrapper } from '@vue/test-utils'
import { api } from '@wippy-fe/proxy'
import Catalogs from '../src/app/Catalogs.vue'
import CatalogShell from '../src/app/CatalogShell.vue'
import { createSchema } from '../src/test/fixtures'

const rows = Array.from({ length: 51 }, (_, i) => ({ catalog_id: `cat-${i + 1}`, title: `Catalog ${i + 1}`, product_count: i, access: { read: true, write: true, admin: false } }))
const wrappers: VueWrapper[] = []
afterEach(() => wrappers.splice(0).forEach(w => w.unmount()))
beforeEach(() => {
  vi.mocked(api.get).mockReset()
  vi.mocked(api.get).mockImplementation(async (path: string, options?: { params?: Record<string, string> }) => {
    if (path === '/api/v1/pim/catalogs') return { data: { success: true, data: options?.params?.after === '50' ? { catalogs: rows.slice(50) } : { catalogs: rows.slice(0, 50), after: 50 } } }
    if (path.endsWith('/summary')) return { data: { success: true, data: rows[50] } }
    if (path.endsWith('/schema')) return { data: { success: true, data: createSchema() } }
    throw new Error(`Unexpected GET ${path}`)
  })
})

it('loads catalog 51 into the catalog cards using the continuation', async () => {
  const w = mount(Catalogs); wrappers.push(w); await flushPromises()
  expect(w.text()).not.toContain('Catalog 51')
  await w.findAll('button').find(b => b.text() === 'Load more catalogs')!.trigger('click'); await flushPromises()
  expect(vi.mocked(api.get)).toHaveBeenCalledWith('/api/v1/pim/catalogs', { params: { after: '50' } })
  expect(w.findAll('.pim-entity-card')).toHaveLength(51)
  expect(w.findAll('button').some(b => b.text() === 'Load more catalogs')).toBe(false)
})

it('names a count failure on its own card and keeps the others', async () => {
  vi.mocked(api.get).mockImplementation(async (path: string) => {
    if (path === '/api/v1/pim/catalogs') return { data: { success: true, data: { catalogs: [rows[0], rows[1]] } } }
    if (path === '/api/v1/pim/catalogs/cat-2/schema') return { data: { success: false, error: 'catalog access denied' } }
    return { data: { success: true, data: createSchema() } }
  })
  const w = mount(Catalogs); wrappers.push(w); await flushPromises()
  const cards = w.findAll('.pim-entity-card')
  expect(cards[0].text()).toContain('0 products · 1 field · 0 families')
  expect(cards[1].text()).toContain('Counts unavailable: catalog access denied')
})

it('gets the exact catalog title without requesting discovery pages', async () => {
  const w = mount(CatalogShell, { props: { catalogId: 'cat-51' }, global: { stubs: { ProductsGrid: { props: ['title'], template: '<h1>{{ title }}</h1>' } } } })
  wrappers.push(w); await flushPromises()
  expect(w.get('h1').text()).toBe('Catalog 51')
  expect(vi.mocked(api.get)).toHaveBeenCalledWith('/api/v1/pim/catalogs/cat-51/summary', { params: undefined })
  expect(vi.mocked(api.get).mock.calls.some(([path]) => path === '/api/v1/pim/catalogs')).toBe(false)
})

it('skips custom-ui_app catalogs across pages without calling their schema endpoints', async () => {
  const customPage = Array.from({ length: 50 }, (_, i) => ({ ...rows[i], ui_app: 'acme.store:storefront' }))
  vi.mocked(api.get).mockImplementation(async (path: string, options?: { params?: Record<string, string> }) => {
    if (path === '/api/v1/pim/catalogs') {
      return { data: { success: true, data: options?.params?.after === '50' ? { catalogs: [rows[50]] } : { catalogs: customPage, after: 50 } } }
    }
    if (path === '/api/v1/pim/catalogs/cat-51/schema') return { data: { success: true, data: createSchema() } }
    throw new Error(`Unexpected GET ${path}`)
  })
  const w = mount(Catalogs); wrappers.push(w); await flushPromises()
  expect(w.findAll('.pim-entity-card').map(card => card.get('.kx-card-name').text())).toEqual(['Catalog 51'])
  expect(vi.mocked(api.get)).toHaveBeenCalledWith('/api/v1/pim/catalogs', { params: { after: '50' } })
  expect(vi.mocked(api.get).mock.calls.filter(([path]) => path.endsWith('/schema'))).toEqual([['/api/v1/pim/catalogs/cat-51/schema', { params: undefined }]])
})
