// SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
import { beforeEach, expect, it, vi } from 'vitest'
import { flushPromises, mount } from '@vue/test-utils'
import { api, host, loadByTagName } from '@wippy-fe/proxy'
import { resetSystemTabs } from '../../systemTabs'
import WorkDefaults from './WorkDefaults.vue'
import { getButton } from '../../test/controls'
import { visibility } from '../../test/setup'
beforeEach(() => {
  vi.clearAllMocks()
  resetSystemTabs()
})
// The tag cache is module state, so the failed load runs before any successful one.
it('loads the settings provider again when the host shows the page after a failed load', async () => {
  vi.mocked(api.get).mockResolvedValueOnce({ data: { success: true, tabs: [{ key: 'settings' }] } } as never)
  vi.mocked(loadByTagName).mockRejectedValueOnce(new Error('offline'))
  const w = mount(WorkDefaults); await flushPromises()
  expect(w.text()).toContain('Application settings are unavailable.')
  for (const task of visibility) await task()
  await flushPromises()
  expect(w.find('kickside-settings-provider').exists()).toBe(true); w.unmount()
})

it('keeps defaults in the existing shared settings provider and links back to board settings when the work tab is available', async () => {
  vi.mocked(api.get).mockResolvedValueOnce({ data: { success: true, tabs: [{ key: 'settings' }, { key: 'work' }] } } as never)
  const w = mount(WorkDefaults); await flushPromises()
  expect(JSON.parse(w.get('kickside-settings-provider').attributes('config')!)).toMatchObject({ namespace: 'kickside.work' })
  await getButton(w, 'Board settings').trigger('click')
  expect(host.navigate).toHaveBeenCalledWith('/system/work'); w.unmount()
})

it('hides the Board settings button when the work tab is absent from system tabs', async () => {
  vi.mocked(api.get).mockResolvedValueOnce({ data: { success: true, tabs: [{ key: 'settings' }] } } as never)
  const w = mount(WorkDefaults); await flushPromises()
  expect(w.findAll('button').some(button => button.text() === 'Board settings')).toBe(false)
  w.unmount()
})
