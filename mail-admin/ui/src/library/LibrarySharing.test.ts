// SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
import { flushPromises, mount } from '@vue/test-utils'
import { host, loadByTagName } from '@wippy-fe/proxy'
import { afterEach, describe, expect, it, vi } from 'vitest'
import MailAdmin from '../app/MailAdmin.vue'
import { calls, get, ok, post, put, refuse, remove, resource, row, serve } from '../test/fixtures'
import { dialogButton } from '../test/mail'
import type { Capabilities, LibraryGrant } from '../types'

const SHARING = '/api/v1/mail/library-sharing'
const RESOLVE = '/api/v1/principals/resolve'
const sharer: Capabilities = { send: true, edit_library: true, share_library: true, administer_delivery: false }
const directory = [
  { type: 'user', id: 'user-1', label: 'Dana Lee', sublabel: 'dana@example.org' },
  { type: 'group', id: 'app:editors', label: 'Editors', sublabel: 'app:editors' },
]

function routes(options: { access?: LibraryGrant[]; capabilities?: Capabilities; library?: () => Promise<unknown> } = {}) {
  const access = options.access ?? []
  serve([
    get('/api/v1/mail/capabilities', () => ok(options.capabilities ?? sharer)),
    get('/api/v1/mail/library', options.library ?? (() => ok({ items: [], total: 0 }))),
    get(SHARING, () => ok({ component_id: 'library', access: [...access] })),
    post(RESOLVE, () => Promise.resolve({ data: { success: true, principals: directory } })),
    put(SHARING, () => ok({ component_id: 'library', changes_made: true })),
    remove(SHARING, () => ok({ component_id: 'library', changes_made: true })),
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

const sharedNames = () => [...document.body.querySelectorAll('.mail-share .mail-share-name')].map(node => node.textContent)
const sentBodies = (method: 'put' | 'delete') => calls(method).filter(([path]) => path === SHARING).map(([, body]) => body)

describe('Library sharing', () => {
  afterEach(() => { document.body.innerHTML = '' })

  it('shows the Sharing action only when Mail says the person may share', async () => {
    routes({ capabilities: { ...sharer, share_library: false } })
    let wrapper = await open()
    expect(dialogButton('Sharing')).toBeUndefined()
    expect(calls('get').some(([path]) => path === SHARING)).toBe(false)
    wrapper.unmount()
    routes()
    wrapper = await open()
    expect(dialogButton('Sharing')).toBeDefined()
    wrapper.unmount()
  })

  it('lists who has access by name, with the access each share gives', async () => {
    routes({ access: [{ subject_id: 'user-1', subject_type: 'user', access_mask: 1 }, { subject_id: 'app:editors', subject_type: 'group', access_mask: 3 }] })
    const wrapper = await openSharing()
    expect(calls('post').filter(([path]) => path === RESOLVE).map(([, body]) => body)).toEqual([
      { refs: [{ type: 'user', id: 'user-1' }, { type: 'group', id: 'app:editors' }] },
    ])
    expect(sharedNames()).toEqual(['Editors', 'Dana Lee'])
    const text = document.body.querySelector('.mail-share')!.textContent
    expect(text).toContain('Can edit')
    expect(text).toContain('Can view')
    expect(text).toContain('To edit, people also need the Edit mail library permission in Security.')
    expect(text).not.toContain('user-1')
    expect(text).not.toContain('app:editors')
    expect([...document.body.querySelectorAll('.mail-share .mail-sub')].map(node => node.textContent))
      .toEqual(['Role', 'dana@example.org'])
    expect(loadByTagName).toHaveBeenCalledWith('wc-principal-picker', expect.anything())
    wrapper.unmount()
  })

  it('groups the picker and each person’s details above their controls in narrow layout order', async () => {
    routes({ access: [{ subject_id: 'user-1', subject_type: 'user', access_mask: 1 }] })
    const wrapper = await openSharing()
    const dialog = document.body.querySelector('.mail-share-dialog')!
    expect(dialog.querySelector('.kx-modal-head-sub')?.textContent).toBe('Choose who can view and edit the mail templates.')
    const picker = dialog.querySelector('.mail-share-add > .mail-share-pick')!
    expect(picker.querySelector('wc-principal-picker')).not.toBeNull()
    const addControls = picker.nextElementSibling!
    expect(addControls.querySelector('[aria-label="Access for the new share"]')).not.toBeNull()
    expect(addControls.contains(dialogButton('Share')!)).toBe(true)
    const person = dialog.querySelector('.mail-list-row > .mail-share-person')!
    expect(person.querySelector('.mail-share-name')?.textContent).toBe('Dana Lee')
    expect(person.querySelector('.mail-sub')?.textContent).toBe('dana@example.org')
    expect(person.nextElementSibling?.querySelector('[aria-label="Access for Dana Lee"]')).not.toBeNull()
    wrapper.unmount()
  })

  it('says plainly when nobody has access yet and offers to share', async () => {
    routes()
    const wrapper = await openSharing()
    expect(calls('post').some(([path]) => path === RESOLVE)).toBe(false)
    const text = document.body.querySelector('.mail-share')!.textContent
    expect(text).toContain('Not shared with anyone yet')
    expect(text).toContain('Choose a person or role above to let them view or edit the mail templates.')
    expect(document.body.querySelector('.mail-share wc-principal-picker')).not.toBeNull()
    expect(dialogButton('Share')!.disabled).toBe(true)
    wrapper.unmount()
  })

  it('shares with the person or role picked in the platform picker at the chosen access', async () => {
    routes()
    const wrapper = await openSharing()
    const picker = document.body.querySelector('.mail-share wc-principal-picker')!
    picker.dispatchEvent(new CustomEvent('config-changed', { detail: { id: 'app:editors', principal_id: 'app:editors', type: 'group', label: 'Editors' } }))
    await flushPromises()
    dialogButton('Share')!.click()
    await flushPromises()
    expect(sentBodies('put')).toEqual([{ subject: { subject_id: 'app:editors', subject_type: 'group' }, access_mask: 1 }])
    expect(calls('get').filter(([path]) => path === SHARING)).toHaveLength(2)
    expect(dialogButton('Share')!.disabled).toBe(true)
    wrapper.unmount()
  })

  it('changes the access of a share and removes a share after confirmation', async () => {
    routes({ access: [{ subject_id: 'user-1', subject_type: 'user', access_mask: 1 }] })
    const wrapper = await openSharing()
    const level = wrapper.findAllComponents({ name: 'Select' }).find(select => select.props('ariaLabel') === 'Access for Dana Lee')!
    level.vm.$emit('update:modelValue', 'edit')
    await flushPromises()
    expect(sentBodies('put')).toEqual([{ subject: { subject_id: 'user-1', subject_type: 'user' }, access_mask: 3 }])

    vi.mocked(host.confirm).mockResolvedValueOnce(false)
    dialogButton('Remove Dana Lee')!.click()
    await flushPromises()
    expect(sentBodies('delete')).toEqual([])
    vi.mocked(host.confirm).mockResolvedValueOnce(true)
    dialogButton('Remove Dana Lee')!.click()
    await flushPromises()
    expect(vi.mocked(host.confirm).mock.calls.at(-1)?.[0]).toMatchObject({ header: 'Remove access', message: 'Remove Dana Lee’s access to the mail library?' })
    expect(sentBodies('delete')).toEqual([{ data: { subject: { subject_id: 'user-1', subject_type: 'user' } } }])
    wrapper.unmount()
  })

  it('shows a refusal in the dialog the way the rest of Mail shows errors', async () => {
    serve([
      get('/api/v1/mail/capabilities', () => ok(sharer)),
      get('/api/v1/mail/library', () => ok({ items: [], total: 0 })),
      get(SHARING, () => ok({ component_id: 'library', access: [] })),
      put(SHARING, () => refuse(403, { error: 'Mail manages infrastructure grants', kind: 'PERMISSION_DENIED', details: { code: 'mail_library_service_grant' } })),
    ])
    const wrapper = await openSharing()
    document.body.querySelector('.mail-share wc-principal-picker')!
      .dispatchEvent(new CustomEvent('config-changed', { detail: { id: 'user-2', type: 'user', label: 'Sam Roe' } }))
    await flushPromises()
    dialogButton('Share')!.click()
    await flushPromises()
    const alert = document.body.querySelector('.mail-share .kx-err[role="alert"]')!
    expect(alert.textContent).toBe('Mail keeps this access for its own services, so it cannot be changed here.')
    wrapper.unmount()
  })

  it('shows a list that could not be read with a retry', async () => {
    serve([
      get('/api/v1/mail/capabilities', () => ok(sharer)),
      get('/api/v1/mail/library', () => ok({ items: [], total: 0 })),
      get(SHARING, () => refuse(500, { error: 'boom', kind: 'INTERNAL' })),
    ])
    const wrapper = await openSharing()
    const alert = document.body.querySelector('.mail-share .mail-error')!
    expect(alert.textContent).toContain('Who has access to the mail library could not be loaded. Try again in a moment.')
    expect(dialogButton('Retry')).toBeDefined()
    wrapper.unmount()
  })

  it('lets a person who may share but cannot open the library manage sharing without a broken library page', async () => {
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
    expect(document.body.querySelector('.mail-share')).not.toBeNull()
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
  // Mail with state: the first administrator's email-shaped ID opens the library only while it holds a share.
  const ADMIN = 'First.Admin@Example.org'
  function selfService(initial: LibraryGrant[]) {
    const grants = [...initial]
    const bodyOf = (body: unknown) => body as { subject: { subject_id: string; subject_type: 'user' | 'group' }; access_mask?: number }
    const find = (subject: { subject_id: string; subject_type: string }) =>
      grants.findIndex(grant => grant.subject_id === subject.subject_id && grant.subject_type === subject.subject_type)
    serve([
      get('/api/v1/mail/capabilities', () => ok(sharer)),
      get('/api/v1/mail/library', () => grants.some(grant => grant.subject_id === ADMIN)
        ? ok({ items: [row(resource('message', 'notice', { title: 'Notice' }))], total: 1 })
        : refuse(403, { error: 'denied', kind: 'PERMISSION_DENIED', details: { code: 'mail_library_read_denied' } })),
      get(SHARING, () => ok({ component_id: 'library', access: grants.map(grant => ({ ...grant })) })),
      post(RESOLVE, () => Promise.resolve({ data: { success: true, principals: [{ type: 'user', id: ADMIN, label: 'First Admin' }] } })),
      put(SHARING, (_path, body) => {
        const { subject, access_mask } = bodyOf(body)
        const at = find(subject)
        if (at >= 0) grants[at] = { ...subject, access_mask: access_mask! }
        else grants.push({ ...subject, access_mask: access_mask! })
        return ok({ component_id: 'library', changes_made: true })
      }),
      remove(SHARING, (_path, options) => {
        const at = find(bodyOf((options as { data: unknown }).data).subject)
        if (at >= 0) grants.splice(at, 1)
        return ok({ component_id: 'library', changes_made: at >= 0 })
      }),
    ])
  }
  const notice = 'The mail templates are not shared with you. Use Sharing to choose who can view and edit them.'

  it('shows the library as soon as an administrator shares it with themselves', async () => {
    selfService([])
    const wrapper = await openSharing()
    expect(wrapper.find('.kx-notice').text()).toBe(notice)
    document.body.querySelector('.mail-share wc-principal-picker')!
      .dispatchEvent(new CustomEvent('config-changed', { detail: { id: ADMIN, principal_id: ADMIN, type: 'user', label: 'First Admin' } }))
    await flushPromises()
    dialogButton('Share')!.click()
    await flushPromises()
    expect(sentBodies('put')).toEqual([{ subject: { subject_id: ADMIN, subject_type: 'user' }, access_mask: 1 }])
    expect(wrapper.find('.kx-notice').exists()).toBe(false)
    expect(wrapper.findAll('.mail-name').map(node => node.text())).toEqual(['Notice'])
    wrapper.unmount()
  })

  it('changes and removes an email-shaped share, and returns the page to the notice when the administrator removes their own', async () => {
    selfService([{ subject_id: ADMIN, subject_type: 'user', access_mask: 1 }])
    const wrapper = await openSharing()
    expect(wrapper.findAll('.mail-name').map(node => node.text())).toEqual(['Notice'])
    expect(sharedNames()).toEqual(['First Admin'])
    wrapper.findAllComponents({ name: 'Select' }).find(select => select.props('ariaLabel') === 'Access for First Admin')!
      .vm.$emit('update:modelValue', 'edit')
    await flushPromises()
    expect(sentBodies('put')).toEqual([{ subject: { subject_id: ADMIN, subject_type: 'user' }, access_mask: 3 }])
    expect(document.body.querySelector('.mail-share')!.textContent).toContain('Can edit')

    vi.mocked(host.confirm).mockResolvedValueOnce(true)
    dialogButton('Remove First Admin')!.click()
    await flushPromises()
    expect(sentBodies('delete')).toEqual([{ data: { subject: { subject_id: ADMIN, subject_type: 'user' } } }])
    expect(wrapper.find('.kx-notice').text()).toBe(notice)
    expect(wrapper.find('.mail-name').exists()).toBe(false)
    expect(document.body.querySelector('.mail-share')!.textContent).toContain('Not shared with anyone yet')
    wrapper.unmount()
  })

  it('keeps each share the directory cannot name distinct without showing its ID', async () => {
    routes({ access: [{ subject_id: 'user-gone', subject_type: 'user', access_mask: 1 }, { subject_id: 'user-left', subject_type: 'user', access_mask: 1 },
      { subject_id: 'user-1', subject_type: 'user', access_mask: 1 }] })
    const wrapper = await openSharing()
    expect(sharedNames()).toEqual(['Dana Lee', 'Unknown person 1', 'Unknown person 2'])
    const details = [...document.body.querySelectorAll('.mail-share .mail-list-row .mail-sub')].map(node => node.textContent)
    expect(details).toEqual(['dana@example.org', 'Person', 'Person'])
    expect(dialogButton('Remove Unknown person 1')).toBeDefined()
    expect(dialogButton('Remove Unknown person 2')).toBeDefined()
    wrapper.unmount()
  })

  it('says when the chosen person or role is no longer in the directory', async () => {
    serve([
      get('/api/v1/mail/capabilities', () => ok(sharer)),
      get('/api/v1/mail/library', () => ok({ items: [], total: 0 })),
      get(SHARING, () => ok({ component_id: 'library', access: [] })),
      put(SHARING, () => refuse(400, { error: 'Choose an existing directory user or group', kind: 'INVALID', details: { code: 'mail_library_unknown_subject' } })),
    ])
    const wrapper = await openSharing()
    document.body.querySelector('.mail-share wc-principal-picker')!
      .dispatchEvent(new CustomEvent('config-changed', { detail: { id: 'user-2', type: 'user', label: 'Sam Roe' } }))
    await flushPromises()
    dialogButton('Share')!.click()
    await flushPromises()
    const text = document.body.querySelector('.mail-share .kx-err[role="alert"]')!.textContent!
    expect(text).toBe('This person or role is no longer in the directory. Choose someone from the list.')
    expect(text).not.toMatch(/shorten|format/i)
    wrapper.unmount()
  })
})
