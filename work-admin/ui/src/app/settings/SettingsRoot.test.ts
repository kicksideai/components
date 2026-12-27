// SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
import { beforeEach, expect, it, vi } from 'vitest'
import { flushPromises, mount } from '@vue/test-utils'
import { on } from '@wippy-fe/proxy'
import { work } from '../../api'
import { hostProps, subscriptions } from '../../test/setup'
import SettingsRoot from './SettingsRoot.vue'
import BoardSettings from './BoardSettings.vue'

vi.mock('../../api', () => ({
  work: {
    boards: vi.fn(),
    schema: vi.fn(),
    options: vi.fn(),
    packs: vi.fn(),
    stateCounts: vi.fn(),
  },
}))

beforeEach(() => {
  vi.clearAllMocks()
  subscriptions.clear()
  hostProps.value = {}
  vi.mocked(work.boards).mockResolvedValue([])
  vi.mocked(work.schema).mockResolvedValue({ generation: 1, declaration: {}, compiled: {}, key_prefix: '', as_of: 0 })
  vi.mocked(work.options).mockResolvedValue({
    access: { read: true, write: true, admin: true },
    schema_options: { plugins: [], field_types: [], guards: [], scopes: [], ui_apps: [] },
  })
  vi.mocked(work.packs).mockResolvedValue([])
  vi.mocked(work.stateCounts).mockResolvedValue({})
})

it('does not mount BoardSettings, subscribe to component., or fetch board endpoints when SettingsRoot has an empty boardId', async () => {
  hostProps.value = { boardId: '' }
  const w = mount(SettingsRoot)
  await flushPromises()
  expect(w.findComponent(BoardSettings).exists()).toBe(false)
  expect(on).not.toHaveBeenCalled()
  expect(work.schema).not.toHaveBeenCalled()
  expect(work.options).not.toHaveBeenCalled()
  expect(work.boards).not.toHaveBeenCalled()

  hostProps.value = { boardId: 'b-1' }
  await flushPromises()
  expect(w.findComponent(BoardSettings).exists()).toBe(true)
  expect(subscriptions.has('component.b-1')).toBe(true)
  expect(subscriptions.has('component.')).toBe(false)
  expect(work.schema).toHaveBeenCalledWith('b-1', undefined, true)
  expect(work.options).toHaveBeenCalledWith('b-1')
  w.unmount()
})

it('early-returns in BoardSettings when mounted directly with an empty boardId', async () => {
  const w = mount(BoardSettings, { props: { boardId: '' } })
  await flushPromises()
  expect(on).not.toHaveBeenCalled()
  expect(subscriptions.has('component.')).toBe(false)
  expect(work.schema).not.toHaveBeenCalled()
  expect(work.options).not.toHaveBeenCalled()
  expect(work.boards).not.toHaveBeenCalled()

  await w.setProps({ boardId: 'b-2' })
  await flushPromises()
  expect(subscriptions.has('component.b-2')).toBe(true)
  expect(work.schema).toHaveBeenCalledWith('b-2', undefined, true)
  w.unmount()
})
