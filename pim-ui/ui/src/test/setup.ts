// SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
import { config } from '@vue/test-utils'
import { PrimeVuePlugin } from '@wippy-fe/theme/primevue-plugin'
import { vi } from 'vitest'
import { ref } from 'vue'

config.global.plugins = [PrimeVuePlugin]

export const hostProps = ref<Record<string, unknown>>({})
export const events = new Map<string, (message?: unknown) => void>()
export const hostEmit = vi.fn()
export const visibility = { task: undefined as undefined | (() => Promise<void>) }
vi.mock('@wippy-fe/proxy', () => ({
  on: vi.fn((topic: string, fn: (message?: unknown) => void) => { events.set(topic, fn); return () => events.delete(topic) }),
  api: { get: vi.fn(), post: vi.fn() },
  host: { navigate: vi.fn(), confirm: vi.fn().mockResolvedValue(true) },
  loadByTagName: vi.fn().mockResolvedValue(undefined),
}))
vi.mock('@wippy-fe/webcomponent-vue', async () => {
  const { onMounted, shallowRef } = await import('vue')
  return {
    useProps: vi.fn(() => hostProps),
    useEvents: () => hostEmit,
    useHostVisibilityRefresh: (task: () => Promise<void>) => {
      visibility.task = task
      onMounted(task)
      return shallowRef(true)
    },
  }
})
vi.mock('@iconify/vue', () => ({ Icon: { template: '<span />' } }))
