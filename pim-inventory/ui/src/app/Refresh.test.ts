// SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
import { beforeEach, expect, it, vi } from 'vitest'
import { mount, flushPromises } from '@vue/test-utils'
import LocationPicker from './LocationPicker.vue'
import LocationDetail from './LocationDetail.vue'
import { inventory } from '../api'
import { events, hostProps } from '../test/setup'
vi.mock('../api', () => ({ inventory: { locations: vi.fn() } }))
beforeEach(() => {
  events.clear(); hostProps.value = { catalogId: 'cat', target: 'location' }
  vi.mocked(inventory.locations).mockResolvedValue([{ location_id: 'location', code: 'main', title: 'Main', active: true }])
})
it.each([LocationPicker, LocationDetail])('refreshes location widgets on catalog changes and releases listeners', async component => {
  const w = mount(component); await flushPromises()
  const before = vi.mocked(inventory.locations).mock.calls.length
  events.get('component.cat')?.(); await flushPromises()
  expect(inventory.locations).toHaveBeenCalledTimes(before + 1)
  w.unmount(); expect(events.has('component.cat')).toBe(false)
})
it('names the location control after the field it edits', async () => {
  hostProps.value = { catalogId: 'cat', label: 'Ships from' }
  const w = mount(LocationPicker); await flushPromises()
  expect(w.get('[role=combobox]').attributes('aria-label')).toBe('Ships from')
  w.unmount()
})
