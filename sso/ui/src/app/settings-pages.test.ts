// SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
// @vitest-environment happy-dom
import { flushPromises, mount } from '@vue/test-utils'
import PrimeVue from 'primevue/config'
import InputText from 'primevue/inputtext'
import { beforeEach, expect, it, vi } from 'vitest'
import { ref } from 'vue'
import Admin from './admin.vue'
import ProviderCard from './ProviderCard.vue'

const { get, put, config } = vi.hoisted(() => ({ get: vi.fn(), put: vi.fn(), config: { value: {} as Record<string, unknown> } }))
vi.mock('@wippy-fe/proxy', () => ({ api: { get, put }, loadByTagName: vi.fn() }))
vi.mock('@iconify/vue', () => ({ Icon: { render: () => null } }))
vi.mock('@wippy-fe/webcomponent-vue', () => ({ useProps: () => ref({ config: config.value }), useEvents: () => vi.fn() }))

const NS = 'kickside.sso'
const setting = (key: string, value_type: string, extra: object = {}) => ({ namespace: NS, key, value_type, ...extra })
const settings = {
  [`${NS}|enabled`]: setting('enabled', 'bool', { title: 'Enable single sign-on', value: false }),
  [`${NS}|auto_provision`]: setting('auto_provision', 'bool', { title: 'Auto-provision users', value: false }),
  [`${NS}|group_mapping`]: setting('group_mapping', 'json', { title: 'Group mapping', value: { Engineering: 'app:user' }, schema: { kind: 'mapping' } }),
  [`${NS}|post_login_redirect_allowlist`]: setting('post_login_redirect_allowlist', 'json', { title: 'Allowed return addresses', value: [], schema: { kind: 'string_list' } }),
}
const provider = (id: string, label: string, group_mapping_applies: boolean) =>
  ({ id, label, engine: 'oidc', namespace: `${NS}.providers.${id}`, fields: [], group_mapping_applies })

const show = (component: object, value: Record<string, unknown>) => {
  config.value = value
  return mount(component, { global: { plugins: [[PrimeVue, { theme: 'none' }]] } })
}

beforeEach(() => {
  get.mockReset().mockImplementation(async (url: string) => url.includes('assignable-scopes')
    ? { data: { success: true, scopes: [{ id: 'app:user', label: 'User' }] } }
    : { data: { success: true, global_namespace: NS, settings, providers: [provider('microsoft', 'Microsoft', false), provider('google', 'Google', true)] } })
  put.mockReset().mockResolvedValue({ data: { success: true } })
})

it('names the provider whose groups do not sync and where to change it', async () => {
  const page = show(Admin, { scope: 'global' })
  await flushPromises()
  expect(page.findAll('.ap-note').map(note => note.text()))
    .toEqual(['Microsoft groups sync only with your own tenant. Set it in the Microsoft settings.'])
})

it('adds a mapping with a named button and saves the typed group', async () => {
  const page = show(Admin, { scope: 'global' })
  await flushPromises()
  await page.findAll('button').find(button => button.text() === 'Add mapping')!.trigger('click')
  const groups = page.findAll('input[aria-label="Provider group"]')
  expect(groups).toHaveLength(2)
  await groups[0].setValue('Design')
  await page.findAll('button').find(button => button.text() === 'Save')!.trigger('click')
  await flushPromises()
  expect(put).toHaveBeenCalledWith('/api/v1/settings', { namespace: NS, key: 'group_mapping', value: { Design: 'app:user' } })
})

it('warns while unverified email is allowed, and only then', async () => {
  const text = 'People can sign in with unconfirmed addresses.'
  const card = show(ProviderCard, {
    namespace: `${NS}.providers.oidc`, label: 'OpenID Connect', engine: 'oidc',
    fields: [{ key: 'allow_unverified_email', value_type: 'bool', value: false, title: 'Allow unverified email', description: 'Keep this off unless you trust the provider.', schema: { notice: { when: ['true'], text } } }],
  })
  const toggle = card.findAll('button[role="switch"]')[1]
  expect(card.find('.ap-note').exists()).toBe(false)
  await toggle.trigger('click')
  const note = card.get('.ap-note')
  expect(note.text()).toBe(text)
  expect(toggle.attributes('aria-describedby')).toContain(note.attributes('id'))
  await toggle.trigger('click')
  expect(card.find('.ap-note').exists()).toBe(false)
})

it('draws every text field with the shared control', async () => {
  const page = show(Admin, { scope: 'global' })
  await flushPromises()
  const card = show(ProviderCard, {
    namespace: `${NS}.providers.oidc`, label: 'OpenID Connect', engine: 'oidc',
    fields: ['issuer', 'client_id', 'scopes'].map(key => ({ key, value_type: 'string', value: '' })).concat({ key: 'client_secret', value_type: 'secret', value: '' }),
  })
  expect(page.findAllComponents(InputText)).toHaveLength(page.findAll('input:not([role="combobox"])').length)
  expect(card.findAllComponents(InputText)).toHaveLength(4)
})

it('renders save errors for master enabled and boolean group toggles in admin', async () => {
  put.mockImplementation(async (_url: string, body: { key: string }) => {
    if (body.key === 'enabled') return { data: { success: false, error: 'enable rejected' } }
    if (body.key === 'auto_provision') return { data: { success: false, error: 'auto-provision rejected' } }
    return { data: { success: true } }
  })
  const page = show(Admin, { scope: 'global' })
  await flushPromises()
  const switches = page.findAll('button[role="switch"]')
  await switches[0].trigger('click')
  await switches[1].trigger('click')
  await page.findAll('button').find(button => button.text() === 'Save')!.trigger('click')
  await flushPromises()
  const errors = page.findAll('.ap-hint-err').map(node => node.text())
  expect(errors).toEqual(['enable rejected', 'auto-provision rejected'])
})

it('surfaces refetchSettings failures after save without an unhandled rejection', async () => {
  const page = show(Admin, { scope: 'global' })
  await flushPromises()
  get.mockRejectedValueOnce(new Error('settings refresh unavailable'))
  const switches = page.findAll('button[role="switch"]')
  await switches[0].trigger('click')
  await page.findAll('button').find(button => button.text() === 'Save')!.trigger('click')
  await flushPromises()
  expect(page.get('.ap-err').text()).toBe('settings refresh unavailable')
})

it('marks scopes invalid and shows its save error on ProviderCard', async () => {
  put.mockResolvedValueOnce({ data: { success: false, message: 'openid scope is required' } })
  const card = show(ProviderCard, {
    namespace: `${NS}.providers.oidc`, label: 'OpenID Connect', engine: 'oidc',
    fields: [{ key: 'scopes', value_type: 'string', value: 'openid', title: 'Scopes' }],
  })
  const input = card.getComponent(InputText)
  input.vm.$emit('update:modelValue', 'profile')
  await flushPromises()
  await card.findAll('button').find(button => button.text() === 'Save')!.trigger('click')
  await flushPromises()
  expect(input.props('invalid')).toBe(true)
  expect(card.get('p.ap-hint-err').text()).toBe('openid scope is required')
})
