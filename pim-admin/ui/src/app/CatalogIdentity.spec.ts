// SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
import { beforeEach, expect, it, vi } from 'vitest'
import { flushPromises, mount } from '@vue/test-utils'
import { api, host } from '@wippy-fe/proxy'
import CatalogIdentity from './CatalogIdentity.vue'
import SchemaBuilder from './builder/SchemaBuilder.vue'
import { pim } from '../api'
import { resetNavPaths } from '../shared/systemTabs'
import { createSchema } from '../test/fixtures'
import { successResponse } from '../test/proxy'
import type { CatalogRow, UIApp } from '../types'

vi.mock('@wippy-fe/proxy', () => ({
  api: { get: vi.fn(), post: vi.fn(), put: vi.fn() },
  host: { navigate: vi.fn(), confirm: vi.fn().mockResolvedValue(true) },
  on: vi.fn(() => () => {}),
  loadByTagName: vi.fn().mockResolvedValue(undefined),
}))

const catalog: CatalogRow = {
  catalog_id: 'cat/1',
  title: 'Outdoor Gear',
  description: 'Packs and tents',
  icon: 'tabler:mountain',
  ui_app: 'acme.ui:grid',
  access: { read: true, write: true, admin: true },
}

const uiApps: UIApp[] = [
  { id: 'acme.ui:grid', title: 'Grid Workspace', icon: 'tabler:layout-grid', page: '/grid' },
  { id: 'acme.ui:board', title: 'Board Workspace', icon: 'tabler:layout-kanban', page: '/board/' },
  { id: 'acme.ui:widget', title: 'Embedded Widget', icon: 'tabler:box', component: 'acme-widget' },
]

beforeEach(() => {
  vi.clearAllMocks()
  resetNavPaths()
  vi.mocked(api.get).mockImplementation(async (path: string) => {
    if (path === '/api/v1/nav/list') return { data: { success: true, items: [{ path: '/pim' }] } }
    if (path === '/api/v1/settings/tabs') return { data: { success: true, tabs: [{ key: 'settings' }] } }
    if (path.endsWith('/schema')) return successResponse(createSchema())
    if (path.endsWith('/schema/options')) return successResponse({ types: [], checks: [], scopes: [], plugins: [], link_kinds: [], ui_apps: uiApps, packs: [] })
    return successResponse({})
  })
})

it('edits title, description, icon and ui_app through catalog settings', async () => {
  const spy = vi.spyOn(pim, 'updateCatalogSettings').mockResolvedValue({
    catalog_id: 'cat/1',
    title: 'Alpine Gear',
    description: 'High altitude kits',
    icon: 'tabler:compass',
    ui_app: 'acme.ui:board',
  })
  const w = mount(CatalogIdentity, {
    props: { catalogId: 'cat/1', catalog, uiApps, editable: true },
  })
  try {
    await w.get('input').setValue('Alpine Gear')
    await w.findComponent({ name: 'Select' }).vm.$emit('update:modelValue', 'acme.ui:board')
    await w.get('.pim-identity-appearance .kx-disclosure-toggle').trigger('click')
    await flushPromises()
    await w.get('textarea').setValue('High altitude kits')
    w.get('wc-icon-picker').element.dispatchEvent(new CustomEvent('select', { detail: 'tabler:compass' }))
    await flushPromises()

    expect(w.emitted('dirty-change')?.at(-1)).toEqual([true])
    await w.get('form').trigger('submit')
    await flushPromises()

    expect(spy).toHaveBeenCalledWith('cat/1', {
      title: 'Alpine Gear',
      description: 'High altitude kits',
      icon: 'tabler:compass',
      ui_app: 'acme.ui:board',
    })
    expect(w.emitted('saved')?.[0]).toEqual([{
      catalog_id: 'cat/1',
      title: 'Alpine Gear',
      description: 'High altitude kits',
      icon: 'tabler:compass',
      ui_app: 'acme.ui:board',
    }])
    expect(w.text()).toContain('Catalog details saved.')
  } finally {
    spy.mockRestore()
    w.unmount()
  }
})

it('surfaces an unavailable ui_app binding and lets an admin clear it to Default Products UI', async () => {
  const spy = vi.spyOn(pim, 'updateCatalogSettings').mockResolvedValue({
    catalog_id: 'cat/1',
    title: 'Outdoor Gear',
  })
  const w = mount(CatalogIdentity, {
    props: { catalogId: 'cat/1', catalog: { ...catalog, ui_app: 'removed.ns:app' }, uiApps, editable: true },
  })
  try {
    const select = w.findComponent({ name: 'Select' })
    expect(select.props('options')).toEqual([
      { id: '', title: 'Default Products UI' },
      { id: 'acme.ui:grid', title: 'Grid Workspace' },
      { id: 'acme.ui:board', title: 'Board Workspace' },
      { id: 'acme.ui:widget', title: 'Embedded Widget' },
      { id: 'removed.ns:app', title: 'Unavailable app', disabled: true },
    ])
    await select.vm.$emit('update:modelValue', '')
    await w.get('form').trigger('submit')
    await flushPromises()
    expect(spy).toHaveBeenCalledWith('cat/1', { ui_app: '' })
  } finally {
    spy.mockRestore()
    w.unmount()
  }
})

it('keeps identity fields read-only for non-admin viewers', async () => {
  const w = mount(CatalogIdentity, {
    props: { catalogId: 'cat/1', catalog, uiApps, editable: false },
  })
  try {
    expect(w.get('input').attributes('disabled')).toBeDefined()
    expect(w.findComponent({ name: 'Select' }).props('disabled')).toBe(true)
  } finally { w.unmount() }
})

it('launches bound page UI apps via host.navigate with encoded catalog id', async () => {
  const w = mount(SchemaBuilder, {
    props: { catalogId: 'cat/1', title: 'Outdoor Gear', catalog: { ...catalog, ui_app: 'acme.ui:board' } },
  })
  try {
    await flushPromises()
    const open = w.findAll('button').find(b => b.text() === 'Open in app')
    expect(open).toBeDefined()
    await open!.trigger('click')
    await flushPromises()
    expect(host.navigate).toHaveBeenCalledWith('/board/cat%2F1')
  } finally { w.unmount() }
})

it('hides Open in app for component-only or unavailable UI app bindings', async () => {
  const w = mount(SchemaBuilder, {
    props: { catalogId: 'cat/1', title: 'Outdoor Gear', catalog: { ...catalog, ui_app: 'acme.ui:widget' } },
  })
  try {
    await flushPromises()
    expect(w.findAll('button').find(b => b.text() === 'Open in app')).toBeUndefined()
  } finally { w.unmount() }
})

it('launches default catalogs at /pim/{id} when /pim is reachable and hides it when unreachable', async () => {
  const defaultCatalog: CatalogRow = { ...catalog, ui_app: undefined }
  const w = mount(SchemaBuilder, {
    props: { catalogId: 'cat/1', title: 'Outdoor Gear', catalog: defaultCatalog },
  })
  try {
    await flushPromises()
    const open = w.findAll('button').find(b => b.text() === 'Open in app')
    expect(open).toBeDefined()
    await open!.trigger('click')
    await flushPromises()
    expect(host.navigate).toHaveBeenCalledWith('/pim/cat%2F1')
  } finally { w.unmount() }

  resetNavPaths()
  vi.mocked(api.get).mockImplementation(async (path: string) => {
    if (path === '/api/v1/nav/list') return { data: { success: true, items: [{ path: '/other' }] } }
    if (path === '/api/v1/settings/tabs') return { data: { success: true, tabs: [] } }
    if (path.endsWith('/schema')) return successResponse(createSchema())
    if (path.endsWith('/schema/options')) return successResponse({ types: [], checks: [], scopes: [], plugins: [], link_kinds: [], ui_apps: uiApps, packs: [] })
    return successResponse({})
  })
  const w2 = mount(SchemaBuilder, {
    props: { catalogId: 'cat/1', title: 'Outdoor Gear', catalog: defaultCatalog },
  })
  try {
    await flushPromises()
    expect(w2.findAll('button').find(b => b.text() === 'Open in app')).toBeUndefined()
  } finally { w2.unmount() }
})
