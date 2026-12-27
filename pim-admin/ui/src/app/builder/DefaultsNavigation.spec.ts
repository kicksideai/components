// SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
import { beforeEach, expect, it, vi } from 'vitest'
import { flushPromises, mount } from '@vue/test-utils'
import { api, host } from '@wippy-fe/proxy'
import SchemaBuilder from './SchemaBuilder.vue'
import { pim } from '../../api'
import { resetSystemTabs } from '../../shared/systemTabs'
import { createSchema } from '../../test/fixtures'

vi.mock('../../api', () => ({
  pim: {
    schema: vi.fn(),
    schemaOptions: vi.fn(),
  },
}))

const navigate = vi.fn()

beforeEach(() => {
  vi.clearAllMocks()
  resetSystemTabs()
  vi.mocked(pim.schema).mockResolvedValue(createSchema())
  vi.mocked(pim.schemaOptions).mockResolvedValue({
    types: [], scopes: [], plugins: [], checks: [], link_kinds: [], ui_apps: [], packs: [],
  })
  Object.assign(host, { navigate })
})

async function openDefaultsDialog() {
  const w = mount(SchemaBuilder, { props: { catalogId: 'cat-1', title: 'Apparel' } })
  await flushPromises()
  await w.get('.kx-disclosure-toggle').trigger('click')
  await flushPromises()
  const viewDefaults = w.findAll('button').find(button => button.text() === 'View defaults')!
  await viewDefaults.trigger('click')
  await flushPromises()
  return w
}

it('hides Open application settings when the settings tab is absent for the current user', async () => {
  vi.mocked(api.get).mockResolvedValueOnce({ data: { success: true, tabs: [{ key: 'pim' }] } } as never)
  const w = await openDefaultsDialog()
  expect(w.findAll('button').some(button => button.text() === 'Open application settings')).toBe(false)
  w.unmount()
})

it('shows Open application settings when the settings tab is available', async () => {
  vi.mocked(api.get).mockResolvedValueOnce({ data: { success: true, tabs: [{ key: 'pim' }, { key: 'settings' }] } } as never)
  const w = await openDefaultsDialog()
  const openBtn = w.findAll('button').find(button => button.text() === 'Open application settings')
  expect(openBtn).toBeDefined()
  await openBtn!.trigger('click')
  await flushPromises()
  expect(navigate).toHaveBeenCalledWith('/system/settings')
  w.unmount()
})
