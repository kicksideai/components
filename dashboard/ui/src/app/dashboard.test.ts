// SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
// @vitest-environment happy-dom
import { flushPromises, mount } from '@vue/test-utils'
import { beforeEach, describe, expect, it, vi } from 'vitest'
import Dashboard from './dashboard.vue'

const { get, emit } = vi.hoisted(() => ({ get: vi.fn(), emit: vi.fn() }))

vi.mock('@wippy-fe/proxy', () => ({ api: { get } }))
vi.mock('@iconify/vue', () => ({ Icon: { render: () => null } }))
vi.mock('../constants.ts', () => ({ useComponentEvents: () => emit }))
vi.mock('@wippy-fe/webcomponent-vue', async () => {
  const { onMounted } = await import('vue')
  return { useHostVisibilityRefresh: onMounted }
})

const system = { id: 'app.ui:system', label: 'System', icon: 'tabler:settings', path: '/system', route_name: 'system', render: 'surface', surface: 'system' }
const inbox = { id: 'kickside.inbox:nav', label: 'Inbox', icon: 'tabler:inbox', path: '/inbox', route_name: 'inbox', render: 'component', component_tag: 'kickside-inbox', category: 'work' }
const research = { id: 'provider:research', label: 'Research library', path: '/research/workspace', route_name: 'research-library', render: 'component', component_tag: 'kickside-research', category: 'work' }

function effective(items: object[], categories: object[] = []) {
  return { data: { success: true, items, categories } }
}

function overview(surfaces: object[]) {
  return { data: { success: true, surfaces, count: surfaces.length } }
}

function serve(responses: Record<string, () => Promise<unknown>>) {
  get.mockImplementation((url: string) => responses[url]?.() ?? Promise.reject(new Error(`unexpected ${url}`)))
}

async function render() {
  const view = mount(Dashboard)
  await flushPromises()
  return view
}

beforeEach(() => {
  get.mockReset()
  emit.mockReset()
  serve({ '/api/v1/dashboard/overview': async () => overview([]) })
})

describe('Dashboard links', () => {
  it('only shows the member’s effective navigation', async () => {
    get.mockResolvedValueOnce(effective([inbox]))
    const view = await render()

    expect(get.mock.calls).toEqual([['/api/v1/nav/list'], ['/api/v1/dashboard/overview']])
    expect(view.get('button[aria-label="Open Inbox"]').text()).toBe('Inbox')
    expect(view.find('button[aria-label="Open System"]').exists()).toBe(false)
    view.unmount()
  })

  it('opens System if the effective navigation admits it', async () => {
    get.mockResolvedValueOnce(effective([{ ...system, label: 'Administration' }, inbox]))
    const view = await render()

    await view.get('button[aria-label="Open Administration"]').trigger('click')
    expect(emit).toHaveBeenCalledWith('navigate', expect.objectContaining({ id: system.id, path: '/system' }))
    view.unmount()
  })

  it('includes categorized and contributed entries once and opens their exact effective path', async () => {
    const items = [inbox, research]
    get.mockResolvedValueOnce(effective(items, [{ key: 'work', label: 'Work', collapsed: true, items }]))
    const view = await render()

    expect(view.findAll('button').map(button => button.attributes('aria-label'))).toEqual(['Open Inbox', 'Open Research library'])
    await view.get('button[aria-label="Open Research library"]').trigger('click')
    expect(emit).toHaveBeenCalledWith('navigate', {
      id: research.id, path: research.path, route_name: research.route_name, component_tag: research.component_tag,
    })
    view.unmount()
  })

  it('omits hidden, dashboard, and non-actionable entries', async () => {
    get.mockResolvedValueOnce(effective([
      inbox,
      { ...system, hidden: true },
      { ...inbox, id: 'home', label: 'Dashboard', path: '/', component_tag: 'kickside-dashboard' },
      { ...research, id: 'unknown', path: '/unknown', render: 'surface' },
      { ...research, id: 'invalid-tag', component_tag: 'badTag' },
      { ...research, id: 'external', path: '//example.org' },
    ]))
    const view = await render()

    expect(view.findAll('button').map(button => button.attributes('aria-label'))).toEqual(['Open Inbox'])
    view.unmount()
  })

  it('shows only a recoverable error on a failed read and reloads on Retry', async () => {
    get.mockResolvedValueOnce({ data: { success: false, error: 'internal provider failure', items: [system] } })
      .mockResolvedValueOnce(effective([inbox]))
    const view = await render()

    expect(view.get('[role="alert"]').text()).toBe('Could not load workspace navigation.')
    expect(view.text()).not.toMatch(/internal provider|No features available|ready to use/)
    expect(view.find('button[aria-label="Open System"]').exists()).toBe(false)
    expect(get.mock.calls).toEqual([['/api/v1/nav/list']])

    await view.get('button').trigger('click')
    await flushPromises()
    expect(view.find('[role="alert"]').exists()).toBe(false)
    expect(view.find('button[aria-label="Open Inbox"]').exists()).toBe(true)
    view.unmount()
  })

  it('shows an empty account state only on a successful empty response', async () => {
    get.mockResolvedValueOnce({ data: { success: true, items: {}, count: 0 } })
    const view = await render()

    expect(view.text()).toContain('No features available to this account')
    expect(view.find('[role="alert"]').exists()).toBe(false)
    expect(get).toHaveBeenCalledTimes(1)
    view.unmount()
  })

  it('distinguishes a rejected request and malformed successful response from empty navigation', async () => {
    get.mockRejectedValueOnce(new Error('network failure')).mockResolvedValueOnce({ data: { success: true } })
    const view = await render()

    expect(view.get('[role="alert"]').text()).toBe('Could not load workspace navigation.')
    await view.get('button').trigger('click')
    await flushPromises()
    expect(view.get('[role="alert"]').text()).toBe('Could not load workspace navigation.')
    expect(view.text()).not.toContain('No features available')
    view.unmount()
  })
})

describe('Dashboard card descriptions', () => {
  const descriptions = [
    { id: inbox.id, label: 'Inbox (registry)', description: 'Messages and tasks that need your attention.', icon: 'tabler:mail' },
    { id: system.id, label: 'System', description: 'Administer this workspace.' },
    { id: research.id, label: 'Research library', description: '' },
  ]

  it('shows the description of the overview entry with the same id under the card name', async () => {
    serve({
      '/api/v1/nav/list': async () => effective([inbox, research]),
      '/api/v1/dashboard/overview': async () => overview(descriptions),
    })
    const view = await render()

    const card = view.get('button[aria-label="Open Inbox"]')
    expect(card.get('.kx-card-name').text()).toBe('Inbox')
    expect(card.get('.kx-card-desc').text()).toBe('Messages and tasks that need your attention.')
    expect(view.find('[role="status"]').exists()).toBe(false)
    view.unmount()
  })

  it('shows the description a navigation provider supplies when the overview has none for the card', async () => {
    const setup = { ...research, id: 'provider:setup', label: 'Finish setup', description: 'Name your workspace, add a model, modules or an external agent.' }
    serve({
      '/api/v1/nav/list': async () => effective([inbox, setup]),
      '/api/v1/dashboard/overview': async () => overview(descriptions),
    })
    const view = await render()

    expect(view.get('button[aria-label="Open Finish setup"] .kx-card-desc').text()).toBe('Name your workspace, add a model, modules or an external agent.')
    expect(view.get('button[aria-label="Open Inbox"] .kx-card-desc').text()).toBe('Messages and tasks that need your attention.')
    view.unmount()
  })

  it('prefers the registry description over the one the navigation item carries', async () => {
    serve({
      '/api/v1/nav/list': async () => effective([{ ...inbox, description: 'From navigation.' }]),
      '/api/v1/dashboard/overview': async () => overview(descriptions),
    })
    const view = await render()

    expect(view.get('.kx-card-desc').text()).toBe('Messages and tasks that need your attention.')
    view.unmount()
  })

  it('renders no description line for an item without a matching or non-empty description', async () => {
    const tasks = { ...inbox, id: 'kickside.tasks:nav', label: 'Tasks', path: '/tasks', route_name: 'tasks' }
    serve({
      '/api/v1/nav/list': async () => effective([research, tasks]),
      '/api/v1/dashboard/overview': async () => overview(descriptions),
    })
    const view = await render()

    expect(view.findAll('button').map(button => button.attributes('aria-label'))).toEqual(['Open Research library', 'Open Tasks'])
    expect(view.find('.kx-card-desc').exists()).toBe(false)
    view.unmount()
  })

  it('keeps hidden navigation items out even when the overview describes them', async () => {
    serve({
      '/api/v1/nav/list': async () => effective([inbox, { ...system, hidden: true }]),
      '/api/v1/dashboard/overview': async () => overview(descriptions),
    })
    const view = await render()

    expect(view.findAll('button').map(button => button.attributes('aria-label'))).toEqual(['Open Inbox'])
    expect(view.text()).not.toContain('Administer this workspace.')
    view.unmount()
  })

  it.each([
    ['rejected', () => Promise.reject(new Error('network failure'))],
    ['unsuccessful', async () => ({ data: { success: false, error: 'internal provider failure' } })],
    ['malformed', async () => ({ data: { success: true } })],
  ])('keeps the cards and reports unavailable descriptions on a %s overview read', async (_, failure) => {
    serve({ '/api/v1/nav/list': async () => effective([inbox, research]), '/api/v1/dashboard/overview': failure })
    const view = await render()

    expect(view.findAll('button.kx-card').map(button => button.attributes('aria-label'))).toEqual(['Open Inbox', 'Open Research library'])
    expect(view.find('.kx-card-desc').exists()).toBe(false)
    expect(view.find('[role="alert"]').exists()).toBe(false)
    expect(view.get('[role="status"]').text()).toBe('Feature descriptions are unavailable.')
    expect(view.text()).not.toContain('internal provider failure')
    view.unmount()
  })

  it('reloads only the descriptions on Retry after a failed overview read', async () => {
    let fail = true
    serve({
      '/api/v1/nav/list': async () => effective([inbox]),
      '/api/v1/dashboard/overview': async () => {
        if (fail) throw new Error('network failure')
        return overview(descriptions)
      },
    })
    const view = await render()
    fail = false

    await view.get('button.kx-retry').trigger('click')
    await flushPromises()
    expect(get.mock.calls).toEqual([['/api/v1/nav/list'], ['/api/v1/dashboard/overview'], ['/api/v1/dashboard/overview']])
    expect(view.find('[role="status"]').exists()).toBe(false)
    expect(view.get('.kx-card-desc').text()).toBe('Messages and tasks that need your attention.')
    view.unmount()
  })

  it('accepts an empty overview encoded as an object', async () => {
    serve({
      '/api/v1/nav/list': async () => effective([inbox]),
      '/api/v1/dashboard/overview': async () => ({ data: { success: true, surfaces: {}, count: 0 } }),
    })
    const view = await render()

    expect(view.find('[role="status"]').exists()).toBe(false)
    expect(view.find('.kx-card-desc').exists()).toBe(false)
    view.unmount()
  })
})
