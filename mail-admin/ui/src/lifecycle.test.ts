// SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
import { flushPromises, mount } from '@vue/test-utils'
import { afterEach, describe, expect, it, vi } from 'vitest'
import MailAdmin from './app/MailAdmin.vue'
import { ApiError, library, WRITTEN_TIMEOUT_MS } from './api'
import { subscriptions } from './test/setup'
import { calls, get, ok, post, resource, row, serve } from './test/fixtures'

const asset = resource('asset', 'logo', { title: 'Logo', asset: { source: 'upload', content_type: 'image/png', size: 1024, filename: 'logo.png' } })
const notice = resource('message', 'notice', { title: 'Notice' })

describe('Mail admin lifecycle and subscription bounds', () => {
  afterEach(() => { vi.useRealTimers() })

  it('clears the AssetsPage search debounce timer on unmount', async () => {
    vi.useFakeTimers({ toFake: ['setTimeout', 'clearTimeout'] })
    serve([
      get('/api/v1/mail/capabilities', () => ok({ send: true, edit_library: true, administer_delivery: false })),
      get('/api/v1/mail/library', () => ok({ items: [row(asset)], total: 1 })),
    ])
    const wrapper = mount(MailAdmin, { props: { route: 'assets' }, attachTo: document.body })
    await flushPromises()
    const before = calls('get').filter(([path]) => path === '/api/v1/mail/library').length
    await wrapper.find('input[type="search"]').setValue('late-asset-search')
    wrapper.unmount()
    vi.advanceTimersByTime(300)
    await flushPromises()
    expect(calls('get').filter(([path]) => path === '/api/v1/mail/library')).toHaveLength(before)
  })

  it('clears the LibraryPage search debounce timer on unmount', async () => {
    vi.useFakeTimers({ toFake: ['setTimeout', 'clearTimeout'] })
    serve([
      get('/api/v1/mail/capabilities', () => ok({ send: true, edit_library: true, administer_delivery: false })),
      get('/api/v1/mail/library', () => ok({ items: [row(notice)], total: 1 })),
    ])
    const wrapper = mount(MailAdmin, { props: { route: 'messages' }, attachTo: document.body })
    await flushPromises()
    const before = calls('get').filter(([path]) => path === '/api/v1/mail/library').length
    await wrapper.find('input[type="search"]').setValue('late-library-search')
    wrapper.unmount()
    vi.advanceTimersByTime(300)
    await flushPromises()
    expect(calls('get').filter(([path]) => path === '/api/v1/mail/library')).toHaveLength(before)
  })

  it('bounds written() waiting on a missed realtime event with a timeout and unsubscribes', async () => {
    vi.useFakeTimers()
    serve([
      post('/api/v1/mail/library', () => ok({ seq: 5, committed: true, projected: false })),
      get('/api/v1/mail/library/asset/brand', () => ok({ ...asset, name: 'brand', seq: 4 })),
    ])
    const pending = library.addAsset({ name: 'brand', upload_id: 'up-1', title: 'Brand' })
    const rejection = expect(pending).rejects.toSatisfy((err: unknown) =>
      err instanceof ApiError && err.kind === 'TIMEOUT' && err.details?.code === 'projection_timeout',
    )
    await flushPromises()
    expect(subscriptions.has('mail.library')).toBe(true)

    await vi.advanceTimersByTimeAsync(WRITTEN_TIMEOUT_MS + 100)
    await rejection
    expect(subscriptions.has('mail.library')).toBe(false)
  })
})
