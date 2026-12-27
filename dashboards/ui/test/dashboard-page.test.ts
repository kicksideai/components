// SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
import { readFileSync } from 'node:fs'
import { resolve } from 'node:path'
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import { defineComponent, h, nextTick, onMounted, ref } from 'vue'
import { flushPromises, mount } from '@vue/test-utils'

// The navigation id is the registry entry id. The core component takes the page id without the namespace.
const navItem = (page: string) => ({
  id: `kickside.dashboards.pages:${page}`,
  path: `/dashboards/dash/${page}`,
  provider: 'kickside.dashboards:nav_provider',
  render: 'component',
  component_tag: 'kickside-dashboard-page',
})
const pageItem = navItem('kickside_demo_sales')
const otherItem = navItem('kickside_demo_usage')
const pageId = 'kickside_demo_sales'
const otherId = 'kickside_demo_usage'

const proxy = vi.hoisted(() => ({
  props: null as { value: { path: string; basePath: string; route?: string } } | null,
  unsubscribe: vi.fn(),
  on: vi.fn(),
  navItems: [] as unknown[],
  navGate: null as Promise<void> | null,
  viewGate: null as Promise<void> | null,
  viewError: null as Error | null,
  loaded: [] as string[],
  emit: vi.fn(),
  // The header actions. status 0 stands for a failed request. A body is the JSON answer.
  actions: { status: 404, data: { success: false, error: 'not_found' } } as { status: number; data: unknown },
  share: { status: 200, data: { success: true, component_id: 'comp-1', admin: true, claimed: false } } as { status: number; data: unknown },
  remove: { status: 202, data: { success: true, in_progress: true, job_id: 'job-1' } } as { status: number; data: unknown },
  calls: [] as string[],
  mountShare: vi.fn(),
}))
const answer = (value: { status: number; data: unknown }) => {
  if (value.status === 0) throw new Error('network')
  if (value.status >= 400) throw Object.assign(new Error('request failed'), { response: value })
  return value
}

vi.mock('@wippy-fe/proxy', () => ({
  api: {
    get: vi.fn(async (url: string) => {
      proxy.calls.push(`GET ${url}`)
      if (url.endsWith('/actions')) return answer(proxy.actions)
      if (proxy.navGate) await proxy.navGate
      return { status: 200, data: { success: true, items: proxy.navItems } }
    }),
    post: vi.fn(async (url: string) => { proxy.calls.push(`POST ${url}`); return answer(proxy.share) }),
    delete: vi.fn(async (url: string) => { proxy.calls.push(`DELETE ${url}`); return answer(proxy.remove) }),
  },
  on: (...args: unknown[]) => { proxy.on(...args); return proxy.unsubscribe },
  loadByTagName: vi.fn(async (tag: string) => {
    proxy.loaded.push(tag)
    if (proxy.viewGate) await proxy.viewGate
    if (proxy.viewError) throw proxy.viewError
  }),
}))
vi.mock('@wippy-fe/webcomponent-vue', () => ({
  // The real hook runs the task once on mount, then again when the host reveals the element.
  useHostVisibilityRefresh: (task: () => void) => { onMounted(task) },
  useProps: () => proxy.props,
  useEvents: () => proxy.emit,
}))
vi.mock('@iconify/vue', () => ({
  Icon: defineComponent({ props: { icon: String }, setup: props => () => h('svg', { 'data-icon': props.icon }) }),
}))

vi.mock('../src/share', () => ({ mountShare: (...args: unknown[]) => proxy.mountShare(...args) }))

import DashboardPage from '../src/dashboard-page.vue'
import boardHostCss from '../src/board-host.css?inline'

const mounted: Array<ReturnType<typeof mount>> = []
async function open() {
  const wrapper = mount(DashboardPage, { attachTo: document.body })
  mounted.push(wrapper)
  await flushPromises()
  return wrapper
}
function announce(wrapper: ReturnType<typeof mount>, detail: Record<string, unknown>) {
  const element = wrapper.find('dashboard-page-view').element
  element.dispatchEvent(new CustomEvent('page-state', { detail, bubbles: true }))
  return flushPromises()
}
const ready = { pageId, state: 'ready', title: 'Sales overview', subtitle: 'Revenue by region' }

beforeEach(() => {
  proxy.props = ref({ path: pageItem.path, basePath: '' })
  proxy.unsubscribe = vi.fn()
  proxy.on = vi.fn()
  proxy.navItems = [pageItem, otherItem]
  proxy.navGate = null
  proxy.viewGate = null
  proxy.viewError = null
  proxy.loaded = []
  proxy.emit = vi.fn()
  proxy.actions = { status: 404, data: { success: false, error: 'not_found' } }
  proxy.share = { status: 200, data: { success: true, component_id: 'comp-1', admin: true, claimed: false } }
  proxy.remove = { status: 202, data: { success: true, in_progress: true, job_id: 'job-1' } }
  proxy.calls = []
  proxy.mountShare = vi.fn(async () => document.createElement('div'))
})
afterEach(() => { mounted.splice(0).forEach(wrapper => wrapper.unmount()) })

describe('core page element', () => {
  it('loads the core component and gives it page-id and host-header', async () => {
    const wrapper = await open()
    expect(proxy.loaded).toEqual(['dashboard-page-view'])
    const element = wrapper.find('dashboard-page-view')
    expect(element.attributes('page-id')).toBe(pageId)
    expect(element.attributes()).toHaveProperty('host-header')
    expect(element.attributes('sub-path')).toBe('')
    expect(element.attributes('host-css')).toBe(boardHostCss)
    expect(boardHostCss).toContain('.board .frame.frame__card')
    expect(boardHostCss).toContain('border-radius: 14px')
    expect(boardHostCss).toContain("font-family: var(--kx-font-body, 'Inter', system-ui, sans-serif)")
    expect(wrapper.find('w-artifact').exists()).toBe(false)
    expect(wrapper.find('iframe').exists()).toBe(false)
  })

  it('imports the KickSide token sheet instead of declaring hand-written copies', () => {
    // Vitest does not load this sheet as CSS (see vitest.config.ts), so the test reads the source file.
    const pluginCss = readFileSync(resolve(__dirname, '../src/styles.css'), 'utf8')
    expect(pluginCss).toContain('@import "@kickside/ui-kit/kx-tokens.css"')
    expect(pluginCss).toContain('@import "@kickside/ui-kit/kx-head.css"')
    expect(pluginCss).not.toMatch(/--kx-[a-z0-9-]+\s*:/)
  })
})

describe('page transitions', () => {
  it('updates the inspect sub-path on the same core element', async () => {
    proxy.props!.value = { path: `${pageItem.path}/~inspect-800`, basePath: pageItem.path }
    const wrapper = await open()
    const first = wrapper.get('dashboard-page-view')
    expect(first.attributes('sub-path')).toBe('/~inspect-800')

    proxy.props!.value.path = `${pageItem.path}/~inspect-1024`
    await flushPromises()
    const second = wrapper.get('dashboard-page-view')
    expect(second.element).toBe(first.element)
    expect(second.attributes('sub-path')).toBe('/~inspect-1024')
  })

  it('builds the sub-path from the base-path and route that the KickSide shell sets', async () => {
    proxy.props!.value = { path: '', basePath: pageItem.path, route: '~inspect-800' }
    const wrapper = await open()
    const first = wrapper.get('dashboard-page-view')
    expect(first.attributes('page-id')).toBe(pageId)
    expect(first.attributes('sub-path')).toBe('/~inspect-800')

    proxy.props!.value.route = ''
    await flushPromises()
    const second = wrapper.get('dashboard-page-view')
    expect(second.element).toBe(first.element)
    expect(second.attributes('sub-path')).toBe('')
  })

  it('moves the Kickside URL out of inspect mode when the core leaves it', async () => {
    proxy.props!.value = { path: '', basePath: pageItem.path, route: 'region/east/~inspect-800' }
    const wrapper = await open()
    const element = wrapper.get('dashboard-page-view').element
    expect(element.getAttribute('sub-path')).toBe('/region/east/~inspect-800')
    // The core sets its own sub-path before the event reaches the plugin.
    element.setAttribute('sub-path', '/region/east')
    element.dispatchEvent(new CustomEvent('inspect-exit', { bubbles: true, composed: true, cancelable: true }))
    expect(proxy.emit).toHaveBeenCalledWith('navigate', 'region/east')

    element.setAttribute('sub-path', '')
    element.dispatchEvent(new CustomEvent('inspect-exit', { bubbles: true, composed: true, cancelable: true }))
    expect(proxy.emit).toHaveBeenLastCalledWith('navigate', '')
  })

  it('replaces the core element, resets the header and ignores a late state of the old page', async () => {
    const wrapper = await open()
    const first = wrapper.find('dashboard-page-view').element
    await announce(wrapper, ready)
    expect(wrapper.get('h1').text()).toBe('Sales overview')

    proxy.props!.value = { path: otherItem.path, basePath: '' }
    await flushPromises()
    const second = wrapper.find('dashboard-page-view')
    expect(second.element).not.toBe(first)
    expect(second.attributes('page-id')).toBe(otherId)
    expect(wrapper.get('h1').text()).toBe('Dashboard')
    expect(wrapper.find('.kx-head-sub').exists()).toBe(false)
    expect((wrapper.get('.kx-head-actions button').element as HTMLButtonElement).disabled).toBe(true)

    await announce(wrapper, ready)
    expect(wrapper.get('h1').text()).toBe('Dashboard')
    await announce(wrapper, { ...ready, pageId: otherId, title: 'Usage', subtitle: 'Calls per day' })
    expect(wrapper.get('h1').text()).toBe('Usage')
    expect(wrapper.get('.kx-head-sub').text()).toBe('Calls per day')
  })

  it('subscribes to nav.changed and unsubscribes on unmount', async () => {
    const wrapper = await open()
    expect(proxy.on).toHaveBeenCalledWith('nav.changed', expect.any(Function))
    expect(proxy.unsubscribe).not.toHaveBeenCalled()
    wrapper.unmount()
    expect(proxy.unsubscribe).toHaveBeenCalledTimes(1)
  })
})

describe('Kickside header', () => {
  it('shows the title and subtitle from page-state', async () => {
    const wrapper = await open()
    await announce(wrapper, ready)
    expect(wrapper.get('h1').text()).toBe('Sales overview')
    expect(wrapper.get('.kx-head-sub').text()).toBe('Revenue by region')
    expect(wrapper.get('.kx-head').element.tagName).toBe('HEADER')
  })

  it('shows a subtitle of 120 characters whole, with no More button when it fits', async () => {
    const text = 'Month to date through today. Comparisons use the same days of the last month, so a short month is not unfair at all, it is the same. '.slice(0, 119) + '.'
    expect(text).toHaveLength(120)
    const wrapper = await open()
    await announce(wrapper, { ...ready, subtitle: text })
    expect(wrapper.get('.kx-head-sub').text()).toBe(text)
    expect(wrapper.find('.kx-sub-more').exists()).toBe(false)
    const css = readFileSync(resolve(__dirname, '../src/styles.css'), 'utf8')
    // Only a phone clamps, to 4 lines, and only a collapsed subtitle.
    expect(css).not.toMatch(/line-clamp:\s*2/)
    expect(css).toMatch(/\.kx-head-sub\.collapsed[^}]*line-clamp:\s*4/)
    expect(css.indexOf('line-clamp: 4')).toBeGreaterThan(css.indexOf('@media (max-width: 760px)'))
  })

  it('offers More when a collapsed subtitle is longer than 4 lines, and shows the rest on a click', async () => {
    const heights = vi.spyOn(HTMLElement.prototype, 'scrollHeight', 'get').mockReturnValue(120)
    const client = vi.spyOn(HTMLElement.prototype, 'clientHeight', 'get').mockReturnValue(80)
    try {
      const wrapper = await open()
      await announce(wrapper, { ...ready, subtitle: 'x '.repeat(250).trim() })
      await nextTick()
      const more = wrapper.get('.kx-sub-more')
      expect(more.text()).toBe('More')
      expect(more.attributes('aria-expanded')).toBe('false')
      expect(wrapper.get('.kx-head-sub').classes()).toContain('collapsed')
      await more.trigger('click')
      expect(wrapper.get('.kx-sub-more').text()).toBe('Less')
      expect(wrapper.get('.kx-sub-more').attributes('aria-expanded')).toBe('true')
      expect(wrapper.get('.kx-head-sub').classes()).not.toContain('collapsed')
      await announce(wrapper, { ...ready, subtitle: 'Another text ' + 'y '.repeat(250) })
      await nextTick()
      expect(wrapper.get('.kx-head-sub').classes()).toContain('collapsed')
    } finally {
      heights.mockRestore()
      client.mockRestore()
    }
  })

  it('uses a plain title and no subtitle before the first state', async () => {
    const wrapper = await open()
    expect(wrapper.get('h1').text()).toBe('Dashboard')
    expect(wrapper.find('.kx-head-sub').exists()).toBe(false)
  })

  it('ignores a state that belongs to another page', async () => {
    const wrapper = await open()
    await announce(wrapper, ready)
    await announce(wrapper, { ...ready, pageId: otherId, title: 'Other page', subtitle: '' })
    expect(wrapper.get('h1').text()).toBe('Sales overview')
  })
})

describe('status line of the header', () => {
  const at = '2026-12-15T22:20:41Z'
  const base = new Date(at).getTime()
  // Only the date and the interval are faked. The timers of the promises stay real.
  beforeEach(() => { vi.useFakeTimers({ toFake: ['Date', 'setInterval', 'clearInterval'] }); vi.setSystemTime(base + 5000) })
  afterEach(() => { vi.useRealTimers() })
  const later = (ms: number) => { vi.advanceTimersByTime(ms); return flushPromises() }
  const status = (wrapper: ReturnType<typeof mount>, detail: Record<string, unknown>) => {
    wrapper.get('dashboard-page-view').element.dispatchEvent(new CustomEvent('dashboard-status', { detail, bubbles: true, composed: true }))
    return flushPromises()
  }

  it('shows nothing, and no live region text, while no event came (an older core)', async () => {
    const wrapper = await open()
    await announce(wrapper, ready)
    expect(wrapper.get('.kx-head-status').text()).toBe('')
    expect(wrapper.find('.kx-status-dot').exists()).toBe(false)
    expect(wrapper.get('[role="status"].kx-sr-only').text()).toBe('')
  })

  it('shows a green point and "Live · updated" as a relative time, and the exact local time in the title', async () => {
    const wrapper = await open()
    await announce(wrapper, ready)
    await status(wrapper, { updated_at: at, live: true, failed: 0 })
    const line = wrapper.get('.kx-head-status')
    expect(line.text()).toBe('Live · updated just now')
    expect(wrapper.find('.kx-status-dot').exists()).toBe(true)
    // The title keeps the exact local time with its zone, in 24 hours.
    const title = line.get('[title]').attributes('title')
    expect(title).toBe(new Date(at).toLocaleString('en-GB', { day: 'numeric', month: 'short', year: 'numeric', hour: '2-digit', minute: '2-digit', second: '2-digit', hourCycle: 'h23', timeZoneName: 'shortOffset' }))
    expect(title).toMatch(/^\d{1,2} \w{3} 2026, \d\d:\d\d:\d\d (GMT|UTC)/)
    expect(title).not.toMatch(/[AP]M/i)
    expect(line.text()).not.toMatch(/\d:\d\d|[AP]M/)
    expect(line.classes()).not.toContain('warn')
  })

  it('shows "Updated" and no point when the board is not live', async () => {
    const wrapper = await open()
    await announce(wrapper, ready)
    await status(wrapper, { updated_at: at, live: false, failed: 0 })
    expect(wrapper.get('.kx-head-status').text()).toBe('Updated just now')
    expect(wrapper.find('.kx-status-dot').exists()).toBe(false)
  })

  it('says how many tiles could not be refreshed, in the warning tone', async () => {
    const wrapper = await open()
    await announce(wrapper, ready)
    await status(wrapper, { updated_at: at, live: false, failed: 2 })
    expect(wrapper.get('.kx-head-status').text()).toBe('Updated just now · 2 tiles could not be refreshed')
    expect(wrapper.get('.kx-head-status').classes()).toContain('warn')
    await status(wrapper, { updated_at: at, live: true, failed: 1 })
    expect(wrapper.get('.kx-head-status').text()).toBe('Live · updated just now · 1 tile could not be refreshed')
  })

  it('shows nothing for a detail that is not valid, and keeps the last good line', async () => {
    const wrapper = await open()
    await announce(wrapper, ready)
    await status(wrapper, { updated_at: at, live: true, failed: 0 })
    await status(wrapper, { updated_at: 'not a time', live: true, failed: 0 })
    await status(wrapper, null as unknown as Record<string, unknown>)
    expect(wrapper.get('.kx-head-status').text()).toBe('Live · updated just now')
  })

  it('updates the time with no new announcement, and announces only when live or failed changes', async () => {
    const wrapper = await open()
    await announce(wrapper, ready)
    const region = () => wrapper.get('[role="status"].kx-sr-only').text()
    await status(wrapper, { updated_at: at, live: true, failed: 0 })
    expect(region()).toBe('Live')
    const node = wrapper.get('[role="status"].kx-sr-only').element
    await later(61000)
    await status(wrapper, { updated_at: new Date(Date.now() - 1000).toISOString(), live: true, failed: 0 })
    expect(wrapper.get('.kx-head-status').text()).toBe('Live · updated just now')
    expect(region()).toBe('Live')
    expect(wrapper.get('[role="status"].kx-sr-only').element).toBe(node)
    await status(wrapper, { updated_at: at, live: false, failed: 0 })
    expect(region()).toBe('Not live')
    await status(wrapper, { updated_at: at, live: false, failed: 3 })
    expect(region()).toBe('Not live. 3 tiles could not be refreshed')
    // The visible line is hidden from assistive tools, so the time is not read at each change.
    expect(wrapper.get('.kx-head-status').attributes('aria-hidden')).toBe('true')
  })

  it('counts on by itself every 15 seconds, in minutes and then in hours, and announces nothing for it', async () => {
    const wrapper = await open()
    await announce(wrapper, ready)
    await status(wrapper, { updated_at: at, live: true, failed: 0 })
    const text = () => wrapper.get('.kx-head-status').text()
    const region = () => wrapper.get('[role="status"].kx-sr-only').text()
    await later(45000)
    expect(text()).toBe('Live · updated just now')
    await later(15000)
    expect(text()).toBe('Live · updated 1 min ago')
    await later(2 * 60000)
    expect(text()).toBe('Live · updated 3 min ago')
    await later(57 * 60000)
    expect(text()).toBe('Live · updated 1 h ago')
    await later(60 * 60000)
    expect(text()).toBe('Live · updated 2 h ago')
    expect(region()).toBe('Live')
  })

  it('does not count while the tab is hidden, and counts at once when it shows again', async () => {
    const wrapper = await open()
    await announce(wrapper, ready)
    await status(wrapper, { updated_at: at, live: false, failed: 0 })
    const visibility = vi.spyOn(document, 'visibilityState', 'get')
    visibility.mockReturnValue('hidden')
    document.dispatchEvent(new Event('visibilitychange'))
    vi.advanceTimersByTime(10 * 60000)
    await flushPromises()
    expect(wrapper.get('.kx-head-status').text()).toBe('Updated just now')
    visibility.mockReturnValue('visible')
    document.dispatchEvent(new Event('visibilitychange'))
    await flushPromises()
    expect(wrapper.get('.kx-head-status').text()).toBe('Updated 10 min ago')
    visibility.mockRestore()
  })

  it('forgets the status of a page that the viewer left', async () => {
    const wrapper = await open()
    await announce(wrapper, ready)
    await status(wrapper, { updated_at: at, live: true, failed: 0 })
    proxy.props!.value = { path: otherItem.path, basePath: '' }
    await flushPromises()
    await announce(wrapper, { ...ready, pageId: otherId, title: 'Usage' })
    expect(wrapper.get('.kx-head-status').text()).toBe('')
  })

  it('keeps its line in the header all the time, so the header does not change height when it appears', () => {
    const css = readFileSync(resolve(__dirname, '../src/styles.css'), 'utf8')
    expect(css).toMatch(/\.kx-head-status\s*\{[^}]*min-height:/)
    expect(css).toMatch(/\.kx-head-status[^{]*\{[^}]*font-variant-numeric:\s*tabular-nums/)
  })
})

describe('Refresh', () => {
  it('is a named button that stays off until the page is ready', async () => {
    const wrapper = await open()
    const button = wrapper.get('.kx-head-actions button')
    expect(button.attributes('type')).toBe('button')
    expect(button.text()).toBe('Refresh')
    expect((button.element as HTMLButtonElement).disabled).toBe(true)
    await announce(wrapper, { ...ready, state: 'loading', title: '', subtitle: '' })
    expect((button.element as HTMLButtonElement).disabled).toBe(true)
    await announce(wrapper, ready)
    expect((button.element as HTMLButtonElement).disabled).toBe(false)
  })

  it('dispatches dash-refresh-request on the core element', async () => {
    const wrapper = await open()
    await announce(wrapper, ready)
    const seen: string[] = []
    wrapper.find('dashboard-page-view').element.addEventListener('dash-refresh-request', event => seen.push(event.type))
    await wrapper.get('.kx-head-actions button').trigger('click')
    expect(seen).toEqual(['dash-refresh-request'])
  })
})

describe('states', () => {
  it('shows loading while the page lookup is pending', async () => {
    let release = () => {}
    proxy.navGate = new Promise<void>(resolve => { release = resolve })
    const wrapper = await open()
    expect(wrapper.find('wippy-loading').exists()).toBe(true)
    expect(wrapper.find('header').exists()).toBe(false)
    expect(wrapper.find('dashboard-page-view').exists()).toBe(false)
    release()
    await flushPromises()
    expect(wrapper.find('wippy-loading').exists()).toBe(false)
    expect(wrapper.find('dashboard-page-view').exists()).toBe(true)
  })

  it('shows loading while the core component loads', async () => {
    let release = () => {}
    proxy.viewGate = new Promise<void>(resolve => { release = resolve })
    const wrapper = await open()
    expect(wrapper.find('wippy-loading').exists()).toBe(true)
    expect(wrapper.find('dashboard-page-view').exists()).toBe(false)
    release()
    await flushPromises()
    expect(wrapper.find('dashboard-page-view').exists()).toBe(true)
  })

  it('shows the not-available message and no header for an unknown page', async () => {
    proxy.navItems = []
    const wrapper = await open()
    expect(wrapper.get('[role="status"]').text()).toBe('Page not found or not available.')
    expect(wrapper.find('header').exists()).toBe(false)
    expect(wrapper.find('dashboard-page-view').exists()).toBe(false)
  })

  it('says so when the core component cannot load', async () => {
    proxy.viewError = new Error('did not load')
    const wrapper = await open()
    expect(wrapper.get('[role="alert"]').text()).toBe('The dashboard could not be loaded.')
    expect(wrapper.find('dashboard-page-view').exists()).toBe(false)
  })
})

// What the plugin says the caller may do. The header shows Share and Delete from this answer alone.
const owner = { success: true, can_share: true, can_delete: true, claim: false, deleting: false, delete_failed: false }
const reader = { ...owner, can_share: false, can_delete: false }
const offer = (data: Record<string, unknown>) => { proxy.actions = { status: 200, data } }
const buttons = (wrapper: ReturnType<typeof mount>) => wrapper.findAll('.kx-head-actions button').map(button => button.text())
const action = (wrapper: ReturnType<typeof mount>, name: string) => wrapper.get(`[data-action="${name}"]`)
const actionCalls = () => proxy.calls.filter(call => call.endsWith('/actions')).length

describe('Share and Delete in the header', () => {
  it('asks the plugin for the actions of the page without its namespace', async () => {
    offer(owner)
    await open()
    expect(proxy.calls).toContain(`GET /api/v1/kickside-dashboards/pages/${pageId}/actions`)
  })

  it('shows Share and Delete to the owner, after Refresh', async () => {
    offer(owner)
    const wrapper = await open()
    expect(buttons(wrapper)).toEqual(['Refresh', 'Share', ''])
  })

  it('names every header button for assistive tools and keeps Delete to an icon', async () => {
    offer(owner)
    const wrapper = await open()
    const all = wrapper.findAll('.kx-head-actions button')
    expect(all.map(button => button.attributes('aria-label'))).toEqual(['Refresh', 'Share', 'Delete dashboard'])
    expect(all.map(button => button.attributes('title'))).toEqual(['Refresh', 'Share', 'Delete dashboard'])
    expect(action(wrapper, 'delete').text()).toBe('')
    expect(action(wrapper, 'delete').find('.kx-btn-label').exists()).toBe(false)
    expect(action(wrapper, 'share').get('.kx-btn-label').text()).toBe('Share')
    expect(all[0].get('.kx-btn-label').text()).toBe('Refresh')
    expect(all.every(button => button.find('svg, [icon]').exists() || button.html().includes('icon'))).toBe(true)
  })

  it('shows neither to a reader', async () => {
    offer(reader)
    const wrapper = await open()
    expect(buttons(wrapper)).toEqual(['Refresh'])
  })

  it('shows Share and no Delete to a creator whose record is missing', async () => {
    offer({ ...owner, can_delete: false })
    const wrapper = await open()
    expect(buttons(wrapper)).toEqual(['Refresh', 'Share'])
  })

  it('keeps Refresh alone and says nothing when the actions fail to load', async () => {
    for (const status of [0, 500, 404]) {
      proxy.actions = { status, data: { success: false } }
      const wrapper = await open()
      expect(buttons(wrapper)).toEqual(['Refresh'])
      expect(wrapper.find('[role="alert"]').exists()).toBe(false)
      expect(wrapper.find('dashboard-page-view').exists()).toBe(true)
    }
  })

  it('loads the actions again for another page and drops the old buttons', async () => {
    offer(owner)
    const wrapper = await open()
    expect(buttons(wrapper)).toContain('Share')
    proxy.actions = { status: 404, data: { success: false } }
    proxy.props!.value = { path: otherItem.path, basePath: '' }
    await flushPromises()
    expect(proxy.calls).toContain(`GET /api/v1/kickside-dashboards/pages/${otherId}/actions`)
    expect(buttons(wrapper)).toEqual(['Refresh'])
  })

  it('asks for the share target and mounts the Kickside Share dialog for the component id', async () => {
    offer(owner)
    const wrapper = await open()
    await announce(wrapper, ready)
    await action(wrapper, 'share').trigger('click')
    await flushPromises()
    expect(proxy.calls).toContain(`POST /api/v1/kickside-dashboards/pages/${pageId}/share`)
    expect(proxy.mountShare).toHaveBeenCalledTimes(1)
    const [host, componentId, title] = proxy.mountShare.mock.calls[0]
    expect(componentId).toBe('comp-1')
    expect(title).toBe('Sales overview')
    expect((host as HTMLElement).classList.contains('share-host')).toBe(true)
  })

  it('loads the actions again when the dialog closes', async () => {
    offer(owner)
    const wrapper = await open()
    await action(wrapper, 'share').trigger('click')
    await flushPromises()
    const before = actionCalls()
    ;(proxy.mountShare.mock.calls[0][3] as () => void)()
    await flushPromises()
    expect(actionCalls()).toBe(before + 1)
    expect((action(wrapper, 'share').element as HTMLButtonElement).disabled).toBe(false)
  })

  it('says so when the share target cannot be loaded', async () => {
    offer(owner)
    proxy.share = { status: 500, data: { success: false, error: 'unavailable' } }
    const wrapper = await open()
    await action(wrapper, 'share').trigger('click')
    await flushPromises()
    expect(wrapper.get('[role="alert"]').text()).toBe('Sharing could not start. Try again.')
    expect(proxy.mountShare).not.toHaveBeenCalled()
    expect((action(wrapper, 'share').element as HTMLButtonElement).disabled).toBe(false)
  })

  it('asks before it claims a page made before sharing existed, then shares', async () => {
    offer({ ...owner, can_delete: false, claim: true })
    const wrapper = await open()
    await action(wrapper, 'share').trigger('click')
    await flushPromises()
    expect(proxy.calls.some(call => call.startsWith('POST'))).toBe(false)
    expect(wrapper.get('[role="alertdialog"]').text()).toContain('you become its owner')
    await action(wrapper, 'confirm-claim').trigger('click')
    await flushPromises()
    expect(proxy.calls).toContain(`POST /api/v1/kickside-dashboards/pages/${pageId}/share`)
    expect(proxy.mountShare).toHaveBeenCalledTimes(1)
  })

  it('does not delete before the owner confirms, and Cancel and Escape close the panel', async () => {
    offer(owner)
    const wrapper = await open()
    await action(wrapper, 'delete').trigger('click')
    await flushPromises()
    expect(wrapper.get('[role="alertdialog"]').text()).toContain('Delete this dashboard?')
    expect(proxy.calls.some(call => call.startsWith('DELETE'))).toBe(false)
    expect(document.activeElement).toBe(action(wrapper, 'cancel').element)
    await action(wrapper, 'cancel').trigger('click')
    expect(wrapper.find('[role="alertdialog"]').exists()).toBe(false)
    await action(wrapper, 'delete').trigger('click')
    await flushPromises()
    await wrapper.get('[role="alertdialog"]').trigger('keydown', { key: 'Escape' })
    expect(wrapper.find('[role="alertdialog"]').exists()).toBe(false)
    expect(proxy.calls.some(call => call.startsWith('DELETE'))).toBe(false)
  })

  it('starts the deletion on confirm and shows the deleting state without the two buttons', async () => {
    offer(owner)
    const wrapper = await open()
    await action(wrapper, 'delete').trigger('click')
    await flushPromises()
    await action(wrapper, 'confirm-delete').trigger('click')
    await flushPromises()
    expect(proxy.calls).toContain(`DELETE /api/v1/kickside-dashboards/pages/${pageId}`)
    expect(wrapper.find('[role="alertdialog"]').exists()).toBe(false)
    expect(buttons(wrapper)).toEqual(['Refresh'])
    expect(wrapper.get('.deleting').text()).toBe('Deleting…')
  })

  it('shows the deleted message when the page is gone after the deletion', async () => {
    vi.useFakeTimers()
    try {
      offer(owner)
      const wrapper = await open()
      await action(wrapper, 'delete').trigger('click')
      await flushPromises()
      await action(wrapper, 'confirm-delete').trigger('click')
      await flushPromises()
      proxy.actions = { status: 404, data: { success: false, error: 'not_found' } }
      await vi.advanceTimersByTimeAsync(2100)
      await flushPromises()
      expect(wrapper.get('.deleting').text()).toBe('Deleting…')
      await vi.advanceTimersByTimeAsync(2100)
      await flushPromises()
      expect(wrapper.get('[role="status"]').text()).toBe('This dashboard was deleted.')
      expect(wrapper.find('dashboard-page-view').exists()).toBe(false)
    } finally {
      vi.useRealTimers()
    }
  })

  it('offers a retry when the deletion failed', async () => {
    offer({ ...owner, deleting: true, delete_failed: true })
    const wrapper = await open()
    expect(wrapper.get('.deleting').text()).toBe('Deletion failed.')
    await action(wrapper, 'retry').trigger('click')
    await flushPromises()
    expect(proxy.calls).toContain(`DELETE /api/v1/kickside-dashboards/pages/${pageId}`)
  })

  it('shows Retry deletion only to a caller who may delete', async () => {
    offer({ ...owner, can_delete: false, deleting: true, delete_failed: true })
    const reader = await open()
    expect(reader.get('.deleting').text()).toBe('Deletion failed.')
    expect(reader.find('[data-action="retry"]').exists()).toBe(false)
    offer({ ...owner, deleting: true, delete_failed: true })
    const deleter = await open()
    expect(deleter.find('[data-action="retry"]').exists()).toBe(true)
  })

  it('releases the Share button and says so when the Share widget cannot load', async () => {
    offer(owner)
    proxy.mountShare = vi.fn(async () => null)
    const wrapper = await open()
    await action(wrapper, 'share').trigger('click')
    await flushPromises()
    expect(proxy.mountShare).toHaveBeenCalledTimes(1)
    expect(wrapper.get('[role="alert"]').text()).toBe('The Share dialog could not load. Try again.')
    expect((action(wrapper, 'share').element as HTMLButtonElement).disabled).toBe(false)
    proxy.mountShare = vi.fn(async () => { throw new Error('mount failed') })
    await action(wrapper, 'share').trigger('click')
    await flushPromises()
    expect((action(wrapper, 'share').element as HTMLButtonElement).disabled).toBe(false)
  })

  it('keeps the deleting state and keeps polling after a transient error, and ends on two 404 answers in a row', async () => {
    vi.useFakeTimers()
    try {
      offer(owner)
      const wrapper = await open()
      await action(wrapper, 'delete').trigger('click')
      await flushPromises()
      await action(wrapper, 'confirm-delete').trigger('click')
      await flushPromises()
      expect(wrapper.get('.deleting').text()).toBe('Deleting…')
      const polls = () => proxy.calls.filter(call => call.endsWith('/actions')).length
      for (const status of [500, 0]) {
        proxy.actions = { status, data: { success: false } }
        const before = polls()
        await vi.advanceTimersByTimeAsync(2100)
        await flushPromises()
        expect(polls()).toBe(before + 1)
        expect(wrapper.get('.deleting').text()).toBe('Deleting…')
        expect(wrapper.find('[role="alert"]').exists()).toBe(false)
      }
      // One 404 can be a transient lookup failure. The deletion goes on, and a 200 resets the count.
      proxy.actions = { status: 404, data: { success: false, error: 'not_found' } }
      await vi.advanceTimersByTimeAsync(2100)
      await flushPromises()
      expect(wrapper.get('.deleting').text()).toBe('Deleting…')
      proxy.actions = { status: 200, data: { ...owner, deleting: true } }
      await vi.advanceTimersByTimeAsync(2100)
      await flushPromises()
      proxy.actions = { status: 404, data: { success: false, error: 'not_found' } }
      await vi.advanceTimersByTimeAsync(2100)
      await flushPromises()
      expect(wrapper.get('.deleting').text()).toBe('Deleting…')
      await vi.advanceTimersByTimeAsync(2100)
      await flushPromises()
      expect(wrapper.get('[role="status"]').text()).toBe('This dashboard was deleted.')
      const after = polls()
      await vi.advanceTimersByTimeAsync(6000)
      expect(polls()).toBe(after)
    } finally {
      vi.useRealTimers()
    }
  })

  it('says so when the caller may not delete', async () => {
    offer(owner)
    proxy.remove = { status: 403, data: { success: false, error: 'denied' } }
    const wrapper = await open()
    await action(wrapper, 'delete').trigger('click')
    await flushPromises()
    await action(wrapper, 'confirm-delete').trigger('click')
    await flushPromises()
    expect(wrapper.get('[role="alert"]').text()).toBe('You may not delete this dashboard.')
  })

  it('keeps the panel open and says so when the deletion request fails', async () => {
    offer(owner)
    proxy.remove = { status: 500, data: { success: false, error: 'unavailable' } }
    const wrapper = await open()
    await action(wrapper, 'delete').trigger('click')
    await flushPromises()
    await action(wrapper, 'confirm-delete').trigger('click')
    await flushPromises()
    expect(wrapper.get('[role="alert"]').text()).toBe('The dashboard could not be deleted. Try again.')
    expect(wrapper.find('[role="alertdialog"]').exists()).toBe(true)
  })

  it('resets sharing and ignores stale share responses when switching pages while Share is in flight', async () => {
    offer(owner)
    let resolveShare!: (value: { status: number; data: unknown }) => void
    const api = (await import('@wippy-fe/proxy')).api
    vi.mocked(api.post).mockImplementationOnce(() => new Promise(resolve => { resolveShare = resolve }) as never)

    const wrapper = await open()
    await announce(wrapper, ready)
    await action(wrapper, 'share').trigger('click')
    expect((action(wrapper, 'share').element as HTMLButtonElement).disabled).toBe(true)

    // Navigate to another dashboard while POST /share is still pending.
    proxy.props!.value = { path: otherItem.path, basePath: '' }
    await flushPromises()
    expect((action(wrapper, 'share').element as HTMLButtonElement).disabled).toBe(false)

    // The stale share response resolves after navigation and must not mount a dialog on the new page.
    resolveShare({ status: 200, data: { success: true, component_id: 'comp-stale', admin: true, claimed: false } })
    await flushPromises()
    expect(proxy.mountShare).not.toHaveBeenCalled()
    expect((action(wrapper, 'share').element as HTMLButtonElement).disabled).toBe(false)
  })

  it('cleans up a late-mounted share widget if the page changed while mountShare was resolving', async () => {
    offer(owner)
    const staleEl = document.createElement('div')
    let finishMount!: (el: HTMLElement | null) => void
    proxy.mountShare = vi.fn((host: HTMLElement) => new Promise<HTMLElement | null>(resolve => {
      finishMount = (el) => {
        if (el) host.appendChild(el)
        resolve(el)
      }
    }))

    const wrapper = await open()
    await action(wrapper, 'share').trigger('click')
    await flushPromises()
    expect(proxy.mountShare).toHaveBeenCalledTimes(1)

    proxy.props!.value = { path: otherItem.path, basePath: '' }
    await flushPromises()
    finishMount(staleEl)
    await flushPromises()

    expect(wrapper.get('.share-host').element.innerHTML).toBe('')
    expect((action(wrapper, 'share').element as HTMLButtonElement).disabled).toBe(false)
  })

  it('does not mount a share dialog after unmount while POST /share was in flight', async () => {
    offer(owner)
    let resolveShare!: (value: { status: number; data: unknown }) => void
    const api = (await import('@wippy-fe/proxy')).api
    vi.mocked(api.post).mockImplementationOnce(() => new Promise(resolve => { resolveShare = resolve }) as never)

    const wrapper = await open()
    await action(wrapper, 'share').trigger('click')
    wrapper.unmount()
    resolveShare({ status: 200, data: { success: true, component_id: 'comp-unmounted', admin: true, claimed: false } })
    await flushPromises()
    expect(proxy.mountShare).not.toHaveBeenCalled()
  })
})
