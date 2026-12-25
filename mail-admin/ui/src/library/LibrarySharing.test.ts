// SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
import { flushPromises, mount } from '@vue/test-utils'
import { loadByTagName } from '@wippy-fe/proxy'
import { afterEach, describe, expect, it, vi } from 'vitest'
import MailAdmin from '../app/MailAdmin.vue'
import { calls, get, ok, refuse, resource, row, serve } from '../test/fixtures'
import { dialogButton } from '../test/mail'
import type { Capabilities } from '../types'

const sharer: Capabilities = { send: true, edit_library: true, share_library: true, administer_delivery: false }

function routes(options: { capabilities?: Capabilities; library?: () => Promise<unknown> } = {}) {
  serve([
    get('/api/v1/mail/capabilities', () => ok(options.capabilities ?? sharer)),
    get('/api/v1/mail/library', options.library ?? (() => ok({ items: [], total: 0 }))),
  ])
}

async function open(route = '') {
  const wrapper = mount(MailAdmin, { props: { route }, attachTo: document.body })
  await flushPromises()
  return wrapper
}

async function openSharing(route = '') {
  const wrapper = await open(route)
  dialogButton('Sharing')!.click()
  await flushPromises()
  return wrapper
}

describe('Library sharing', () => {
  afterEach(() => {
    document.body.innerHTML = ''
    vi.mocked(loadByTagName).mockReset()
  })

  it('shows the Sharing action only when Mail says the person may share', async () => {
    routes({ capabilities: { ...sharer, share_library: false } })
    let wrapper = await open()
    expect(dialogButton('Sharing')).toBeUndefined()
    expect(loadByTagName).not.toHaveBeenCalledWith('kickside-share', expect.anything())
    wrapper.unmount()

    routes()
    wrapper = await open()
    expect(dialogButton('Sharing')).toBeDefined()
    wrapper.unmount()
  })

  it('mounts the shared kickside-share component configured for the Mail library', async () => {
    routes()
    const wrapper = await openSharing()
    expect(loadByTagName).toHaveBeenCalledWith('kickside-share', expect.anything())
    const share = wrapper.find('kickside-share')
    expect(share.exists()).toBe(true)
    expect(JSON.parse(share.attributes('config')!)).toEqual({
      resource_id: 'mail-library',
      title: 'Mail library',
      access_url: '/api/v1/mail/library-sharing',
      share_url: '/api/v1/mail/library-sharing',
    })
    share.element.dispatchEvent(new CustomEvent('close'))
    await flushPromises()
    expect(wrapper.find('kickside-share').exists()).toBe(false)
    wrapper.unmount()
  })

  it('reloads the mail library when kickside-share reports a change', async () => {
    let shared = false
    serve([
      get('/api/v1/mail/capabilities', () => ok(sharer)),
      get('/api/v1/mail/library', () => shared
        ? ok({ items: [row(resource('message', 'notice', { title: 'Notice' }))], total: 1 })
        : refuse(403, { error: 'denied', kind: 'PERMISSION_DENIED', details: { code: 'mail_library_read_denied' } })),
    ])
    const notice = 'The mail templates are not shared with you. Use Sharing to choose who can view and edit them.'
    const wrapper = await openSharing()
    expect(wrapper.find('.kx-notice').text()).toBe(notice)

    shared = true
    wrapper.find('kickside-share').element.dispatchEvent(new CustomEvent('changed'))
    await flushPromises()
    expect(wrapper.find('.kx-notice').exists()).toBe(false)
    expect(wrapper.findAll('.mail-name').map(node => node.text())).toEqual(['Notice'])

    shared = false
    wrapper.find('kickside-share').element.dispatchEvent(new CustomEvent('changed'))
    await flushPromises()
    expect(wrapper.find('.kx-notice').text()).toBe(notice)
    expect(wrapper.find('.mail-name').exists()).toBe(false)
    wrapper.unmount()
  })

  it('lets a person who may share but cannot open the library open kickside-share without a broken page', async () => {
    routes({ capabilities: { send: false, edit_library: false, share_library: true, administer_delivery: false } })
    const wrapper = await open('messages/notice/content')
    expect(wrapper.emitted('navigate')).toEqual([['']])
    expect(calls('get').some(([path]) => path === '/api/v1/mail/library')).toBe(false)
    expect(wrapper.find('.kx-notice').text()).toBe('The mail templates are not shared with you. Use Sharing to choose who can view and edit them.')
    expect(dialogButton('New')).toBeUndefined()
    expect(dialogButton('Preview all messages')).toBeUndefined()
    expect(wrapper.findAll('nav[aria-label="Mail sections"] .kx-settings-rail-label').map(node => node.text())).toEqual(['All resources'])
    dialogButton('Sharing')!.click()
    await flushPromises()
    expect(wrapper.find('kickside-share').exists()).toBe(true)
    wrapper.unmount()
  })

  it('keeps Sharing available when the library list is refused to an editor without a share', async () => {
    routes({ library: () => refuse(403, { error: 'denied', kind: 'PERMISSION_DENIED', details: { code: 'mail_library_denied' } }) })
    const wrapper = await open()
    expect(wrapper.find('.kx-notice').text()).toBe('The mail templates are not shared with you. Use Sharing to choose who can view and edit them.')
    expect(dialogButton('New')).toBeUndefined()
    expect(dialogButton('Sharing')).toBeDefined()
    wrapper.unmount()
  })

  it('shows a retryable error dialog if kickside-share cannot be loaded', async () => {
    routes()
    vi.mocked(loadByTagName).mockRejectedValueOnce(new Error('network timeout'))
    const wrapper = await openSharing()
    expect(wrapper.find('kickside-share').exists()).toBe(false)
    const alert = document.body.querySelector('.mail-error[role="alert"]')!
    expect(alert.textContent).toContain('Sharing could not be loaded. network timeout')

    vi.mocked(loadByTagName).mockResolvedValueOnce(undefined)
    dialogButton('Retry')!.click()
    await flushPromises()
    expect(wrapper.find('kickside-share').exists()).toBe(true)
    wrapper.unmount()
  })
})
