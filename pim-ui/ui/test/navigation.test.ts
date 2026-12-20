// SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
import { beforeEach, expect, it, vi } from 'vitest'
import { flushPromises, mount } from '@vue/test-utils'
import { reactive } from 'vue'
import { hostProps } from '../src/test/setup'
import { bind, go, parse, route } from '../src/app/route'
import { host } from '@wippy-fe/proxy'
import PimApp from '../src/app/PimApp.vue'
import Catalogs from '../src/app/Catalogs.vue'
import { pim } from '../src/api'
vi.mock('../src/api', () => ({ pim: { listCatalogs: vi.fn(), administration: vi.fn() } }))
beforeEach(() => { vi.mocked(pim.administration).mockResolvedValue(true); vi.mocked(pim.listCatalogs).mockResolvedValue({ catalogs: [{ catalog_id: 'c', title: 'Catalog', access: { read: true, write: true, admin: true } }] }) })

it('host routing remains authoritative immediately after local navigation', async () => {
  hostProps.value = reactive({ route: 'first' })
  const w = mount(PimApp, { global: { stubs: { CatalogShell: true, ProductEditor: true, Catalogs: true } } })
  go({ name: 'catalog', id: 'clicked' })
  hostProps.value.route = 'back'; await flushPromises()
  expect(route.view).toEqual({ name: 'catalog', id: 'back' }); w.unmount()
})
it('catalogs use native keyboard navigation controls', async () => {
  const w = mount(Catalogs); await flushPromises()
  expect(w.find('.pim-card-open').text()).toContain('Catalog');
  expect(w.get('.pim-card-open').element.tagName).toBe('BUTTON');
  const navigate = vi.fn(); bind(navigate); await w.get('.pim-card-open').trigger('click'); expect(navigate).toHaveBeenCalledWith('c'); w.unmount()
})
it('reads product addresses and treats unknown suffixes as the catalog', () => {
  expect(parse('')).toEqual({ name: 'catalogs' })
  expect(parse('cat/p/p1')).toEqual({ name: 'product', id: 'cat', product: 'p1' })
  expect(parse('cat/layout')).toEqual({ name: 'catalog', id: 'cat' })
})

it('gates card settings by catalog ADMIN and opens catalog administration', async () => {
  const w = mount(Catalogs); await flushPromises()
  await w.get('.pim-card-settings').trigger('click')
  expect(host.navigate).toHaveBeenLastCalledWith('/system/pim/c/overview')
  w.unmount()
  vi.mocked(pim.listCatalogs).mockResolvedValue({ catalogs: [{ catalog_id: 'c', title: 'Catalog', access: { read: true, write: true, admin: false } }] })
  const reader = mount(Catalogs); await flushPromises()
  expect(reader.find('.pim-card-settings').exists()).toBe(false)
  reader.unmount()
})
it('restores the page navigator after its settings component unmounts', () => {
  const page = vi.fn(), settings = vi.fn()
  const stopPage = bind(page), stopSettings = bind(settings)
  go({ name: 'catalog', id: 'from-settings' })
  expect(settings).toHaveBeenCalledWith('from-settings')
  stopSettings()
  go({ name: 'catalog', id: 'from-page' })
  expect(page).toHaveBeenCalledWith('from-page')
  expect(settings).toHaveBeenCalledTimes(1)
  stopPage()
})
it('does not restore an owner that unmounts before its nested settings', () => {
  const page = vi.fn(), settings = vi.fn()
  const stopPage = bind(page), stopSettings = bind(settings)
  stopPage(); stopSettings()
  go({ name: 'catalogs' })
  expect(page).not.toHaveBeenCalled()
  expect(settings).not.toHaveBeenCalled()
})
