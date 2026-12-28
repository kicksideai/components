// SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
// @vitest-environment happy-dom
import { flushPromises, mount } from '@vue/test-utils'
import { afterEach, beforeEach, expect, it, vi } from 'vitest'
import { ref } from 'vue'
import Sso from './sso.vue'

const { get, post, del, propsRef, emit } = vi.hoisted(() => ({
  get: vi.fn(),
  post: vi.fn(),
  del: vi.fn(),
  propsRef: { value: { mode: 'buttons' } as Record<string, unknown> },
  emit: vi.fn(),
}))

vi.mock('@wippy-fe/proxy', () => ({ api: { get, post, delete: del } }))
vi.mock('../constants.ts', () => ({
  useComponentProps: () => ref(propsRef.value),
  useComponentEvents: () => emit,
}))

beforeEach(() => {
  vi.clearAllMocks()
  propsRef.value = { mode: 'buttons' }
  window.location.hash = ''
  get.mockImplementation(async (url: string) => {
    if (url.includes('/providers')) return { data: { success: true, providers: [] } }
    if (url.includes('/connections')) return { data: { success: true, connections: [] } }
    return { data: { success: false } }
  })
})

afterEach(() => {
  window.location.hash = ''
  vi.restoreAllMocks()
})

it('decodes #sso_error once without throwing on literal percent signs and clears loading', async () => {
  const replaceState = vi.spyOn(history, 'replaceState')
  window.location.hash = '#sso_error=100%25+failed'
  const wrapper = mount(Sso)
  await flushPromises()
  expect(wrapper.find('.sso-muted').text()).toBe('No sign-in providers are enabled.')
  expect(wrapper.get('.sso-err').text()).toBe('100% failed')
  expect(replaceState).toHaveBeenCalledOnce()
  wrapper.unmount()
})

it('still finishes loading when consumeHash throws', async () => {
  vi.spyOn(history, 'replaceState').mockImplementation(() => { throw new Error('history blocked') })
  window.location.hash = '#sso_linked=google'
  const wrapper = mount(Sso)
  await flushPromises()
  expect(wrapper.text()).not.toContain('Loading…')
  expect(wrapper.get('.sso-err').text()).toBe('history blocked')
  wrapper.unmount()
})

it('encodes provider IDs in connect and disconnect link API calls', async () => {
  const providerId = 'corp/oidc?a#b'
  const encoded = encodeURIComponent(providerId)
  propsRef.value = { mode: 'account' }
  let connected = false
  get.mockImplementation(async (url: string) => {
    if (url.includes('/providers')) {
      return { data: { success: true, providers: [{ id: providerId, label: 'Corp OIDC', start: '/start' }] } }
    }
    return { data: { success: true, connections: connected ? [{ provider: providerId }] : [] } }
  })
  post.mockResolvedValue({ data: { success: false, error: 'stop redirect' } })
  del.mockImplementation(async () => { connected = false; return { data: { success: true } } })

  const wrapper = mount(Sso)
  await flushPromises()
  await wrapper.get('button.sso-link').trigger('click')
  await flushPromises()
  expect(post).toHaveBeenCalledWith(expect.stringMatching(new RegExp(`^/api/v1/sso/${encoded}/link\\?redirect=`)), undefined)
  wrapper.unmount()

  connected = true
  const connectedWrapper = mount(Sso)
  await flushPromises()
  await connectedWrapper.get('button.sso-unlink').trigger('click')
  await flushPromises()
  expect(del).toHaveBeenCalledWith(`/api/v1/sso/${encoded}/link`)
  connectedWrapper.unmount()
})
