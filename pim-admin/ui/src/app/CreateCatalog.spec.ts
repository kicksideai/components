// SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
import { beforeEach, expect, it, vi } from 'vitest'
import { flushPromises, mount } from '@vue/test-utils'
import CreateCatalog from './CreateCatalog.vue'
import { successResponse } from '../test/proxy'

const get = vi.hoisted(() => vi.fn<(path: string, options?: unknown) => Promise<unknown>>())
const post = vi.hoisted(() => vi.fn<(path: string, body: unknown) => Promise<unknown>>())
vi.mock('@wippy-fe/proxy', () => ({ api: { get, post } }))

beforeEach(() => {
  get.mockReset()
  post.mockReset()
  get.mockResolvedValue(successResponse({ packs: [], ui_apps: [], can_create_catalog: true }))
})

it('creates a catalog from the shared dialog and reports its id to either host', async () => {
  post.mockResolvedValue(successResponse({ catalog_id: 'new-catalog', title: 'Apparel' }))
  const w = mount(CreateCatalog, { props: { visible: true } }); await flushPromises()
  await w.get('input').setValue(' Apparel ')
  await w.get('form').trigger('submit'); await flushPromises()
  expect(post).toHaveBeenCalledWith('/api/v1/pim/catalogs', expect.objectContaining({ title: 'Apparel' }))
  expect(w.emitted('created')).toEqual([['new-catalog']])
  expect(w.emitted('close')).toEqual([[]])
  w.unmount()
})

it('keeps a refused creation open with the draft and error', async () => {
  post.mockRejectedValue({ response: { status: 503, data: { success: false, message: 'Catalog creation is unavailable' } } })
  const w = mount(CreateCatalog, { props: { visible: true } }); await flushPromises()
  await w.get('input').setValue('Apparel'); await w.get('form').trigger('submit'); await flushPromises()
  expect(w.text()).toContain('Catalog creation is unavailable')
  expect((w.get('input').element as HTMLInputElement).value).toBe('Apparel')
  expect(w.emitted('close')).toBeUndefined()
  w.unmount()
})

it('replays the committed catalog when the create response is lost', async () => {
  const clock = vi.spyOn(Date, 'now').mockReturnValue(1_000)
  const catalogs = new Map<string, string>()
  post.mockImplementation(async (_path, body) => {
    const { idempotency_key: key, title } = body as { idempotency_key: string; title: string }
    const existing = catalogs.get(key)
    if (existing) return successResponse({ catalog_id: existing, title })

    const id = `catalog-${catalogs.size + 1}`
    catalogs.set(key, id)
    if (catalogs.size === 1) throw new Error('Connection lost')
    return successResponse({ catalog_id: id, title })
  })

  const w = mount(CreateCatalog, { props: { visible: true } }); await flushPromises()
  await w.get('input').setValue('Apparel')
  await w.get('form').trigger('submit')
  await flushPromises()
  expect(catalogs.size).toBe(1)
  const committedId = [...catalogs.values()][0]
  expect(w.emitted('created')).toBeUndefined()

  clock.mockReturnValue(2_000)
  await w.get('form').trigger('submit')
  await flushPromises()
  expect(catalogs.size).toBe(1)
  expect(w.emitted('created')).toEqual([[committedId]])
  w.unmount()
})

it('starts a new create intent when the dialog reopens', async () => {
  post.mockResolvedValue(successResponse({ catalog_id: 'new-catalog', title: 'Apparel' }))
  const w = mount(CreateCatalog, { props: { visible: false } })

  for (let i = 0; i < 2; i++) {
    await w.setProps({ visible: true }); await flushPromises()
    await w.get('input').setValue('Apparel')
    await w.get('form').trigger('submit')
    await flushPromises()
    await w.setProps({ visible: false })
  }

  expect(post).toHaveBeenCalledTimes(2)
  const [first, second] = post.mock.calls.map(([, body]) => body as { idempotency_key: string })
  expect(first.idempotency_key).toBeTruthy()
  expect(second.idempotency_key).toBeTruthy()
  expect(second.idempotency_key).not.toBe(first.idempotency_key)
  w.unmount()
})

it('selects an installed pack, toggles starter items, and overrides UI app on creation', async () => {
  get.mockResolvedValue(successResponse({
    packs: [
      {
        id: 'acme.pack:starter',
        title: 'Starter Pack',
        version: '1.2.0',
        icon: 'tabler:sparkles',
        description: 'Ready-to-use catalog schema.',
        ui_app: 'acme.ui:grid',
        has_declaration: true,
        has_starter: true,
        requires: [],
      },
      {
        id: 'acme.pack:broken',
        title: 'Broken Pack',
        has_declaration: false,
        problem: { code: 'invalid_pack', message: 'Pack metadata is invalid' },
      },
    ],
    ui_apps: [
      { id: 'acme.ui:grid', title: 'Grid Workspace', icon: 'tabler:layout-grid', page: '/grid' },
      { id: 'acme.ui:board', title: 'Board Workspace', icon: 'tabler:layout-kanban', page: '/board' },
    ],
    can_create_catalog: true,
  }))
  post.mockResolvedValue(successResponse({ catalog_id: 'packed-cat', title: 'Hardware' }))

  const w = mount(CreateCatalog, { props: { visible: true } }); await flushPromises()
  expect(w.text()).toContain('Starter Pack')
  expect(w.text()).toContain('Broken Pack')
  expect(w.text()).toContain('Pack metadata is invalid')

  await w.get('input').setValue('Hardware')
  const buttons = w.findAll('.pim-pack-choices button')
  const starterBtn = buttons.find(b => b.text().includes('Starter Pack'))!
  const brokenBtn = buttons.find(b => b.text().includes('Broken Pack'))!
  expect(brokenBtn.attributes('disabled')).toBeDefined()

  await starterBtn.trigger('click'); await flushPromises()
  const starterToggle = w.get('input[aria-label="Include starter items"]')
  expect((starterToggle.element as HTMLInputElement).checked).toBe(true)
  await starterToggle.setValue(false); await flushPromises()

  // Override UI app from Grid Workspace to Board Workspace
  const select = w.findComponent({ name: 'Select' })
  expect(select.props('modelValue')).toBe('acme.ui:grid')
  await select.vm.$emit('update:modelValue', 'acme.ui:board'); await flushPromises()

  await w.get('form').trigger('submit'); await flushPromises()
  expect(post).toHaveBeenCalledWith('/api/v1/pim/catalogs', expect.objectContaining({
    title: 'Hardware',
    pack: 'acme.pack:starter',
    version: '1.2.0',
    starter: false,
    ui_app: 'acme.ui:board',
  }))
  expect(w.emitted('created')).toEqual([['packed-cat']])
  w.unmount()
})

it('allows creating an empty catalog and reloading packs when pack discovery fails', async () => {
  get.mockRejectedValueOnce(new Error('Pack service offline'))
    .mockResolvedValueOnce(successResponse({ packs: [], ui_apps: [], can_create_catalog: true }))
  post.mockResolvedValue(successResponse({ catalog_id: 'empty-cat', title: 'Fallback' }))

  const w = mount(CreateCatalog, { props: { visible: true } }); await flushPromises()
  expect(w.text()).toContain('Pack service offline')

  const reload = w.findAll('button').find(b => b.text() === 'Reload packs')!
  await reload.trigger('click'); await flushPromises()
  expect(get).toHaveBeenCalledTimes(2)

  await w.get('input').setValue('Fallback')
  await w.get('form').trigger('submit'); await flushPromises()
  expect(post).toHaveBeenCalledWith('/api/v1/pim/catalogs', expect.objectContaining({ title: 'Fallback' }))
  expect(w.emitted('created')).toEqual([['empty-cat']])
  w.unmount()
})
