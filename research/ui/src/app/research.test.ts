// SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
// @vitest-environment happy-dom
import { flushPromises, mount } from '@vue/test-utils'
import { beforeEach, expect, it, vi } from 'vitest'
import Research from './research.vue'
import { EVENT_TYPES } from './events'

const { get, post, on, loadByTagName } = vi.hoisted(() => ({
  get: vi.fn(),
  post: vi.fn(),
  on: vi.fn(() => () => {}),
  loadByTagName: vi.fn().mockResolvedValue(undefined),
}))

vi.mock('@wippy-fe/proxy', () => ({ api: { get, post }, on, loadByTagName }))
vi.mock('@iconify/vue', () => ({ Icon: { render: () => null } }))

beforeEach(() => {
  vi.clearAllMocks()
  on.mockReturnValue(() => {})
  loadByTagName.mockResolvedValue(undefined)
})

it('surfaces list API { success: false } errors instead of masking them as No research yet', async () => {
  get.mockResolvedValueOnce({ data: { success: false, error: 'Research index unavailable' } })
  const wrapper = mount(Research)
  await flushPromises()
  expect(wrapper.get('.kx-err').text()).toBe('Research index unavailable')
  expect(wrapper.text()).not.toContain('No research yet')
  wrapper.unmount()
})

it('shows a retryable error when loading run events throws or returns success: false instead of empty report placeholder', async () => {
  const run = { research_id: 'run-1', thread_id: 't-1', agent_id: 'a-1', status: 'complete', title: 'Solar outlook' }
  get
    .mockResolvedValueOnce({ data: { success: true, items: [run] } })
    .mockRejectedValueOnce(new Error('Events stream timed out'))
    .mockResolvedValueOnce({ data: { success: false, error: 'Events store locked' } })
    .mockResolvedValueOnce({
      data: {
        success: true,
        events: [{ type: EVENT_TYPES.result, seq: 2, body: { markdown: '# Findings' } }],
      },
    })

  const wrapper = mount(Research)
  await flushPromises()
  await wrapper.get('.kx-row-head').trigger('click')
  await flushPromises()

  expect(wrapper.get('[role="alert"]').text()).toContain('Events stream timed out')
  expect(wrapper.text()).not.toContain('This run completed without a report.')

  await wrapper.get('[role="alert"] button').trigger('click')
  await flushPromises()
  expect(wrapper.get('[role="alert"]').text()).toContain('Events store locked')
  expect(wrapper.text()).not.toContain('This run completed without a report.')

  await wrapper.get('[role="alert"] button').trigger('click')
  await flushPromises()
  expect(wrapper.find('[role="alert"]').exists()).toBe(false)
  expect(wrapper.get('wc-render-markdown').attributes('source')).toBe('# Findings')
  wrapper.unmount()
})
