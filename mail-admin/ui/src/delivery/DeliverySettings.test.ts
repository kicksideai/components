// SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
import { flushPromises, mount } from '@vue/test-utils'
import { host, loadByTagName } from '@wippy-fe/proxy'
import { describe, expect, it, vi } from 'vitest'
import DeliverySettings from './DeliverySettings.vue'
import { hostProps, hostVisible, notify } from '../test/setup'
import { calls, get, message, ok, post, put, refuse, serve, tabsRoute } from '../test/fixtures'
import type { DeliveryStatus, TransportStatus } from '../types'

const courier = 'example.courier:transport'
const dispatch = 'example.dispatch:transport'
const transports: (TransportStatus & { settings_ns: string })[] = [
  { id: courier, title: 'Courier', icon: 'tabler:mail', description: 'Sends through Courier.', settings_ns: 'example.courier', ready: true, idempotent: false },
  { id: dispatch, title: 'Dispatch', icon: 'tabler:send', description: 'Sends through Dispatch.', settings_ns: 'example.dispatch', ready: false,
    idempotent: true, code: 'api_key_required', reason: 'Add a Dispatch API key.' },
]

// Mail's delivery status read, and the Settings write of the driver key that checks the revision it was read at.
function server(initial: { driver?: string; revision?: number } = {}) {
  const state = { driver: initial.driver, revision: initial.revision ?? (initial.driver ? 4 : 0) }
  const status = (): DeliveryStatus => {
    const chosen = transports.find(item => item.id === state.driver)
    return {
      transports, driver_revision: state.revision, driver: chosen && { id: chosen.id, label: chosen.title },
      configured: !!chosen?.ready, ready: !!chosen?.ready,
      reason: !chosen ? 'Choose a delivery service for Mail.' : chosen.ready ? undefined : chosen.reason,
    }
  }
  const routes = [
    tabsRoute('mail', 'settings'),
    get('/api/v1/mail/delivery', () => ok(status())),
    put('/api/v1/settings', (_path, body) => {
      const write = body as { namespace: string; key: string; value: string; expected_revision: number }
      if (write.expected_revision !== state.revision) {
        return refuse(409, { conflict: true, namespace: write.namespace, key: write.key, revision: state.revision, message: 'setting changed' })
      }
      state.driver = write.value
      state.revision++
      return Promise.resolve({ data: { success: true, updated: [{ namespace: write.namespace, key: write.key, revision: state.revision }] } })
    }),
  ]
  return { state, routes }
}

async function open(namespaces = transports.map(item => item.settings_ns)) {
  hostProps.value = { config: { namespaces: ['kickside.mail', ...namespaces] } }
  const wrapper = mount(DeliverySettings, { attachTo: document.body })
  await flushPromises()
  await flushPromises()
  return wrapper
}
const button = (wrapper: Awaited<ReturnType<typeof open>>, label: string) =>
  wrapper.findAll('button').find(node => node.text() === label || node.attributes('aria-label') === label)
const providers = (wrapper: Awaited<ReturnType<typeof open>>) =>
  wrapper.findAll('kickside-settings-provider').map(node => JSON.parse(node.attributes('config') ?? '{}') as { namespace: string; title: string; icon?: string; help?: string })
async function choose(wrapper: Awaited<ReturnType<typeof open>>, id: string) {
  wrapper.findComponent({ name: 'Select' }).vm.$emit('update:modelValue', id)
  await flushPromises()
  await flushPromises()
}

describe('Mail delivery settings block', () => {
  it('lists the admitted services with their readiness and setup issue, and has no field for a typed ID', async () => {
    serve(server({ driver: dispatch }).routes)
    const wrapper = await open()
    const select = wrapper.findComponent({ name: 'Select' })
    expect(select.props('options')).toEqual([
      expect.objectContaining({ value: courier, label: 'Courier', ready: true }),
      expect.objectContaining({ value: dispatch, label: 'Dispatch', ready: false, reason: 'Add a Dispatch API key.' }),
    ])
    expect(select.props('modelValue')).toBe(dispatch)
    expect(wrapper.text()).toContain('Add a Dispatch API key.')
    expect(wrapper.findAll('input[type="text"], input:not([type])').length).toBe(0)
    wrapper.unmount()
  })

  it('shows the chosen service settings under the choice, then the sender fields, through the platform settings provider', async () => {
    serve(server({ driver: courier }).routes)
    const wrapper = await open()
    expect(loadByTagName).toHaveBeenCalledWith('kickside-settings-provider', expect.anything())
    expect(providers(wrapper).map(item => item.namespace)).toEqual(['example.courier', 'kickside.mail'])
    expect(providers(wrapper)[0]).toEqual({ namespace: 'example.courier', title: 'Courier', icon: 'tabler:mail', help: 'Sends through Courier.' })
    wrapper.unmount()
  })

  it('reads delivery status again when a settings card reports a save', async () => {
    const backend = server({ driver: dispatch })
    serve(backend.routes)
    const wrapper = await open()
    expect(wrapper.text()).toContain('Add a Dispatch API key.')
    backend.state.driver = courier
    wrapper.get('kickside-settings-provider').element.dispatchEvent(new CustomEvent('saved', { detail: { provider: 'example.dispatch' } }))
    await flushPromises()
    await flushPromises()
    expect(wrapper.text()).not.toContain('Add a Dispatch API key.')
    wrapper.unmount()
  })

  it('renders settings for a driver whose namespace Settings has not claimed', async () => {
    serve(server({ driver: courier }).routes)
    const wrapper = await open([])
    expect(providers(wrapper).map(item => item.namespace)).toEqual(['example.courier', 'kickside.mail'])
    const toggle = wrapper.get('.mail-other-services .kx-disclosure-toggle')
    expect(toggle.text()).toBe('Dispatch')
    await toggle.trigger('click')
    await flushPromises()
    expect(providers(wrapper).map(item => item.namespace)).toEqual(['example.courier', 'example.dispatch', 'kickside.mail'])
    wrapper.unmount()
  })

  it('keeps every other installed service in a collapsed section that opens its settings from the namespace it reports', async () => {
    const relay = { id: 'acme.relay:transport', title: 'Acme Relay', icon: 'tabler:plug', description: 'Sends through Acme.',
      settings_ns: 'acme.relay', ready: false, idempotent: false, code: 'api_key_required', reason: 'Add an Acme API key.' } satisfies TransportStatus
    const { routes } = server({ driver: courier })
    serve([get('/api/v1/mail/delivery', () => ok({ transports: [...transports, relay], driver_revision: 4,
      driver: { id: courier, label: 'Courier' }, configured: true, ready: true })), ...routes])
    const wrapper = await open([...transports.map(item => item.settings_ns), relay.settings_ns])
    const toggles = wrapper.findAll('.mail-other-services .kx-disclosure-toggle')
    expect(toggles.map(node => node.text())).toEqual(['Dispatch', 'Acme Relay'])
    expect(providers(wrapper).map(item => item.namespace)).toEqual(['example.courier', 'kickside.mail'])
    await toggles[1].trigger('click')
    await flushPromises()
    expect(providers(wrapper).map(item => item.namespace)).toEqual(['example.courier', 'acme.relay', 'kickside.mail'])
    wrapper.unmount()
  })

  it('mounts an unfamiliar driver’s declared settings component inside Mail', async () => {
    const driver = {
      id: 'app:fixture_binding', title: 'Fixture delivery', icon: 'tabler:mail',
      description: 'Accepts messages for the harness.', settings_ns: 'app.fixture',
      ui_component: 'example-delivery-settings', ready: true, idempotent: false,
    }
    serve([get('/api/v1/mail/delivery', () => ok({
      transports: [driver], driver_revision: 4, driver: { id: driver.id, label: driver.title },
      configured: true, ready: true,
    }))])
    const wrapper = await open([driver.settings_ns])
    expect(loadByTagName).toHaveBeenCalledWith(driver.ui_component, expect.anything())
    const editor = wrapper.get('.mail-delivery example-delivery-settings')
    expect(JSON.parse(editor.attributes('config') ?? '{}')).toMatchObject({ namespace: driver.settings_ns, title: driver.title })
    expect(providers(wrapper).map(item => item.namespace)).toEqual(['kickside.mail'])
    wrapper.unmount()
  })

  it('reads the delivery status again when the host shows the block again', async () => {
    const { state, routes } = server({ driver: courier })
    serve(routes)
    const wrapper = await open()
    hostVisible.value = false
    await flushPromises()
    state.driver = dispatch
    state.revision++
    hostVisible.value = true
    await flushPromises()
    await flushPromises()
    expect(calls('get').filter(([path]) => path === '/api/v1/mail/delivery')).toHaveLength(2)
    expect(wrapper.findComponent({ name: 'Select' }).props('modelValue')).toBe(dispatch)
    expect(providers(wrapper)[0].namespace).toBe('example.dispatch')
    wrapper.unmount()
  })

  it('emits a composed navigation event to the host', async () => {
    serve(server({ driver: courier }).routes)
    const wrapper = await open()
    const navigate = vi.fn()
    document.body.addEventListener('navigate', navigate, { once: true })
    try {
      await button(wrapper, 'Templates')!.trigger('click')
      expect(navigate).toHaveBeenCalledWith(expect.objectContaining({
        detail: { path: '/system/mail' }, bubbles: true, composed: true,
      }))
    } finally {
      document.body.removeEventListener('navigate', navigate)
      wrapper.unmount()
    }
  })

  it('shows an Activity read failure while keeping the send receipt', async () => {
    serve([
      post('/api/v1/mail/delivery/send-test', () => ok({ message_id: 'm-test', status: 'queued' })),
      get('/api/v1/mail/activity/m-test', () => refuse(503, { error: 'Activity temporarily unavailable' })),
      ...server({ driver: courier }).routes,
    ])
    const wrapper = await open()
    await button(wrapper, 'Send test email')!.trigger('click')
    await flushPromises()
    expect(wrapper.text()).toContain('The test email status could not be loaded.')
    expect(wrapper.text()).toContain('Sending the test…')
    wrapper.unmount()
  })

  it('switches the service from the revision it read, then shows that service settings', async () => {
    vi.mocked(host.confirm).mockResolvedValueOnce(true)
    const { state, routes } = server({ driver: courier, revision: 7 })
    serve(routes)
    const wrapper = await open()
    await choose(wrapper, dispatch)
    expect(host.confirm).toHaveBeenCalledOnce()
    expect(calls('put')).toEqual([['/api/v1/settings', { namespace: 'kickside.mail', key: 'driver', value: dispatch, expected_revision: 7 }]])
    expect(state.driver).toBe(dispatch)
    expect(providers(wrapper).map(item => item.namespace)).toEqual(['example.dispatch', 'kickside.mail'])
    expect(wrapper.text()).toContain('Mail now sends through Dispatch.')
    wrapper.unmount()
  })

  it('keeps the saved service when the switch is not confirmed', async () => {
    vi.mocked(host.confirm).mockResolvedValueOnce(false)
    serve(server({ driver: courier }).routes)
    const wrapper = await open()
    await choose(wrapper, dispatch)
    expect(calls('put')).toEqual([])
    expect(wrapper.findComponent({ name: 'Select' }).props('modelValue')).toBe(courier)
    wrapper.unmount()
  })

  it('reads the service again when someone else changed it meanwhile and writes nothing over it', async () => {
    const { state, routes } = server()
    serve(routes)
    const wrapper = await open()
    state.driver = courier
    state.revision = 1
    await choose(wrapper, dispatch)
    expect(calls('put')).toEqual([['/api/v1/settings', { namespace: 'kickside.mail', key: 'driver', value: dispatch, expected_revision: 0 }]])
    expect(state.driver).toBe(courier)
    expect(wrapper.findComponent({ name: 'Select' }).props('modelValue')).toBe(courier)
    expect(wrapper.text()).toContain('Someone changed the delivery service while you were here.')
    wrapper.unmount()
  })

  it('shows the server refusal beside the service and keeps the saved one', async () => {
    serve([
      get('/api/v1/mail/delivery', () => ok({ transports, driver_revision: 0, configured: false, ready: false, reason: 'Choose a delivery service for Mail.' })),
      put('/api/v1/settings', () => refuse(400, { namespace: 'kickside.mail', key: 'driver', message: 'The active mail driver is not admitted',
        error: 'kickside.mail:driver: The active mail driver is not admitted' })),
    ])
    const wrapper = await open()
    await choose(wrapper, courier)
    expect(host.confirm).not.toHaveBeenCalled()
    expect(wrapper.text()).toContain('The active mail driver is not admitted')
    expect(wrapper.findComponent({ name: 'Select' }).props('modelValue')).toBeUndefined()
    wrapper.unmount()
  })

  it('tells someone without delivery administration to ask for access and names no service', async () => {
    serve([get('/api/v1/mail/delivery', () => refuse(403, { error: 'Forbidden', kind: 'PERMISSION_DENIED' }))])
    const wrapper = await open()
    expect(wrapper.text()).toContain('Ask an administrator to grant you access to mail delivery.')
    expect(wrapper.text()).not.toMatch(/Courier|Dispatch/)
    expect(providers(wrapper)).toEqual([])
    wrapper.unmount()
  })

  it('explains an unconfigured service and holds the test, saying why in the row', async () => {
    serve(server().routes)
    const wrapper = await open()
    expect(wrapper.text()).toContain('Mail is not set up yet.')
    expect(wrapper.text()).toContain('Choose a delivery service for Mail.')
    expect(button(wrapper, 'Send test email')!.attributes('disabled')).toBeDefined()
    expect(wrapper.text()).toContain('Choose a service to send a test.')
    wrapper.unmount()
  })

  it('sends a test to the administrator and names the next step when the service refuses the credentials', async () => {
    let current = message('m-test', { status: 'queued' })
    serve([
      post('/api/v1/mail/delivery/send-test', () => ok({ message_id: 'm-test', status: 'queued' })),
      get('/api/v1/mail/activity/m-test', () => ok(current)),
      ...server({ driver: courier }).routes,
    ])
    const wrapper = await open()
    await button(wrapper, 'Send test email')!.trigger('click')
    await flushPromises()
    expect(wrapper.text()).toContain('Sending the test…')

    current = message('m-test', { status: 'failed', last_error: { kind: 'PERMISSION_DENIED', code: 'credentials_invalid', message: 'Ask a mail administrator to check delivery authorization.' } })
    notify('mail.activity')
    await flushPromises()
    expect(wrapper.text()).toContain('Courier refused the credentials.')
    expect(wrapper.text()).toContain('Check the API key above, save, and send again.')
    wrapper.unmount()
  })

  it('hides Templates and Activity links when the mail tab is absent from system tabs', async () => {
    let current = message('m-test', { status: 'failed', last_error: { kind: 'PERMISSION_DENIED', code: 'credentials_invalid', message: 'Check credentials.' } })
    serve([
      tabsRoute('settings'),
      post('/api/v1/mail/delivery/send-test', () => ok({ message_id: 'm-test', status: 'queued' })),
      get('/api/v1/mail/activity/m-test', () => ok(current)),
      get('/api/v1/mail/delivery', () => ok({
        transports, driver_revision: 4, driver: { id: courier, label: 'Courier' }, configured: true, ready: true,
      })),
    ])
    const wrapper = await open()
    expect(button(wrapper, 'Templates')).toBeUndefined()
    await button(wrapper, 'Send test email')!.trigger('click')
    await flushPromises()
    expect(button(wrapper, 'Open it in Activity')).toBeUndefined()
    wrapper.unmount()
  })

  it('hides the Templates button when delivery access is denied even if the mail tab is present', async () => {
    serve([
      tabsRoute('mail', 'settings'),
      get('/api/v1/mail/delivery', () => refuse(403, { error: 'Forbidden', kind: 'PERMISSION_DENIED' })),
    ])
    const wrapper = await open()
    expect(wrapper.text()).toContain('Ask an administrator to grant you access to mail delivery.')
    expect(button(wrapper, 'Templates')).toBeUndefined()
    wrapper.unmount()
  })
})
