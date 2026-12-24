// SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
// @vitest-environment happy-dom
import { createRequire } from 'node:module'
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import type { PageStateDetail } from './pageMount'

const mocks = vi.hoisted(() => ({
  get: vi.fn(),
  post: vi.fn().mockResolvedValue(undefined),
  request: vi.fn().mockResolvedValue({ status: 200 }),
  loadByTagName: vi.fn().mockResolvedValue(undefined),
  jpeg: vi.fn().mockResolvedValue('data:image/jpeg;base64,/9j/AA=='),
  on: vi.fn(),
  stopPolish: vi.fn(),
  config: { context: {} as { route?: string } },
  watchPolish: vi.fn(),
}))
vi.mock('@wippy-fe/proxy', () => ({
  config: mocks.config,
  api: { get: mocks.get, post: mocks.post, request: mocks.request },
  loadByTagName: mocks.loadByTagName,
  on: mocks.on,
  define: vi.fn(),
}))
vi.mock('modern-screenshot', () => ({ domToJpeg: mocks.jpeg }))
// The measurement needs a browser (contrast.browser.test.ts).
vi.mock('./contrast', () => ({ measureContrast: () => [] }))
// The overlay of a polish run has its own tests (polishRun.browser.test.ts).
vi.mock('./polishRun', () => ({ watchPolish: mocks.watchPolish }))

const { webComponent } = await import('./pageComponent')
customElements.define('dashboard-page-view', await webComponent())

const listeners = new Set<(message: unknown) => void>()
const unsubscribe = vi.fn()
const compiled = {
  id: 'demo',
  name: 'demo-page',
  revision: 3,
  title: 'Usage',
  header: { subtitle: 'By region' },
  footer: 'quiet',
  compositionPattern: 'story_rail',
  'page-url': '/pages/demo',
  layout: { rows: [] },
  tiles: {},
  params: {},
  frame: { x: 44 },
  widths: { md: 640 },
  pageCss: '.board { gap: 1rem }',
}

function mount(id: string | null = 'demo', subPath = '', hostHeader = false, hostCss = '', parent: ParentNode = document.body) {
  const component = document.createElement('dashboard-page-view')
  if (id !== null)
    component.setAttribute('page-id', id)
  component.setAttribute('sub-path', subPath)
  if (hostHeader)
    component.setAttribute('host-header', '')
  component.setAttribute('host-css', hostCss)
  const states: PageStateDetail[] = []
  component.addEventListener('page-state', (event) => {
    expect(event.bubbles && event.composed).toBe(true)
    states.push((event as CustomEvent<PageStateDetail>).detail)
  })
  parent.append(component)
  return { component, states }
}

beforeEach(() => {
  vi.clearAllMocks()
  mocks.get.mockReset().mockResolvedValue({ status: 200, data: compiled })
  mocks.watchPolish.mockReturnValue(mocks.stopPolish)
  mocks.on.mockImplementation((_name: string, handler: (message: unknown) => void) => {
    listeners.add(handler)
    return () => {
      unsubscribe()
      listeners.delete(handler)
    }
  })
})

afterEach(() => {
  document.body.replaceChildren()
  vi.useRealTimers()
})

describe('dashboard-page-view', () => {
  it.each([null, ''])('waits for a page id when connected with %s', async (id) => {
    const { component, states } = mount(id)
    await new Promise(resolve => setTimeout(resolve, 0))
    expect(states).toEqual([])
    expect(mocks.get).not.toHaveBeenCalled()

    component.setAttribute('page-id', 'demo')
    await vi.waitFor(() => expect(states.at(-1)?.state).toBe('ready'))
    expect(states.map(item => item.state)).toEqual(['loading', 'ready'])
    expect(mocks.get).toHaveBeenCalledTimes(1)
  })

  it('watches the polish run of the page, and never on a page with a lease', async () => {
    const own = mount('demo', '/emea')
    await vi.waitFor(() => expect(own.states.at(-1)?.state).toBe('ready'))
    expect(mocks.watchPolish).toHaveBeenCalledExactlyOnceWith('demo', expect.objectContaining({ board: own.component.querySelector('.dashboard-page__host') }))
    expect(mocks.post).toHaveBeenCalledExactlyOnceWith('/api/v1/dashboards/pages/demo/capture-listener')
    own.component.remove()
    expect(mocks.stopPolish).toHaveBeenCalledTimes(1)

    const leased = mount('demo', '/emea?lease=11111111-2222-4333-8444-555555555555&tab=2')
    await vi.waitFor(() => expect(leased.states.at(-1)?.state).toBe('ready'))
    expect(leased.component.querySelector('dashboard-layout')?.getAttribute('sub-path')).toBe('/emea')
    // A later route without the lease does not make it a page of the person.
    leased.component.setAttribute('sub-path', '/apac')
    expect(mocks.watchPolish).toHaveBeenCalledTimes(1)
    expect(mocks.post).toHaveBeenCalledTimes(1)
  })

  it('ends the watch of a page that the host replaces as soon as it is ready', async () => {
    const component = document.createElement('dashboard-page-view')
    component.setAttribute('page-id', 'demo')
    component.addEventListener('page-state', (event) => {
      if ((event as CustomEvent<PageStateDetail>).detail.state === 'ready')
        component.remove()
    })
    document.body.append(component)
    await vi.waitFor(() => expect(component.isConnected).toBe(false))
    await new Promise(resolve => setTimeout(resolve, 0))
    expect(mocks.stopPolish).toHaveBeenCalledTimes(mocks.watchPolish.mock.calls.length)
  })

  it('knows its lease from the route of the Host when the sub-path has none', async () => {
    mocks.config.context.route = '/dashboards/dash/demo?lease=11111111-2222-4333-8444-555555555555'
    try {
      const leased = mount('demo', '/emea')
      await vi.waitFor(() => expect(leased.states.at(-1)?.state).toBe('ready'))
      expect(mocks.watchPolish).not.toHaveBeenCalled()
      expect(mocks.post).not.toHaveBeenCalled()
    }
    finally {
      delete mocks.config.context.route
    }
  })

  it('answers only the pictures of its own target', async () => {
    const lease = '11111111-2222-4333-8444-555555555555'
    const asks = (target?: string) => {
      mocks.post.mockClear()
      for (const listener of listeners)
        listener({ data: { request_id: 'r1', page_id: 'demo', width: 768, revision: 3, target } })
      return mocks.post.mock.calls.map(call => call[1])
    }
    const own = mount('demo')
    await vi.waitFor(() => expect(own.states.at(-1)?.state).toBe('ready'))
    expect(asks(lease)).toEqual([])
    expect(asks()[0]).toEqual({ stage: 'accepted', width: 768, revision: 3 })
    own.component.remove()

    const leased = mount('demo', `?lease=${lease}`)
    await vi.waitFor(() => expect(leased.states.at(-1)?.state).toBe('ready'))
    for (const other of [undefined, 'user', '99999999-2222-4333-8444-555555555555'])
      expect(asks(other)).toEqual([])
    expect(asks(lease)[0]).toEqual({ stage: 'accepted', width: 768, revision: 3, target: lease })
  })

  it('loads the page and forwards the compiled board attributes and host-header', async () => {
    const { component, states } = mount('demo', '/emea?tab=2', true)
    await vi.waitFor(() => expect(states.at(-1)?.state).toBe('ready'))
    expect(mocks.get).toHaveBeenCalledWith('/api/v1/dashboards/pages/demo/props', expect.anything())
    const board = component.querySelector('dashboard-layout')
    if (!board)
      throw new Error('The board did not mount.')
    expect(Object.fromEntries(Array.from(board.attributes, attr => [attr.name, attr.value]))).toEqual({
      'page-id': 'demo',
      'page-name': 'demo-page',
      'page-revision': '3',
      'page-title': 'Usage',
      'page-url': '/pages/demo',
      'sub-path': '/emea',
      'host-header': 'true',
      'page-css': compiled.pageCss,
      'composition-pattern': 'story_rail',
      header: JSON.stringify(compiled.header),
      footer: compiled.footer,
      layout: JSON.stringify(compiled.layout),
      params: '{}',
      tiles: '{}',
      frame: JSON.stringify(compiled.frame),
      widths: JSON.stringify(compiled.widths),
    })
    expect(states).toEqual([
      { pageId: 'demo', state: 'loading', title: '', subtitle: '' },
      { pageId: 'demo', state: 'ready', title: 'Usage', subtitle: 'By region' },
    ])
    component.setAttribute('host-header', 'false')
    expect(board.hasAttribute('host-header')).toBe(false)
    const refresh = vi.fn()
    board.addEventListener('dash-refresh-request', refresh)
    component.dispatchEvent(new Event('dash-refresh-request', { bubbles: true }))
    expect(refresh).toHaveBeenCalledTimes(1)
  })

  it('updates host CSS before the page CSS on the same board', async () => {
    const hostCss = '.board { gap: 2rem }'
    const { component } = mount('demo', '', false, hostCss)
    await vi.waitFor(() => expect(component.querySelector('dashboard-layout')).toBeTruthy())
    const board = component.querySelector('dashboard-layout')
    expect(board?.getAttribute('page-css')).toBe(`${hostCss}\n${compiled.pageCss}`)
    component.setAttribute('host-css', '.board { gap: 3rem }')
    expect(board?.getAttribute('page-css')).toBe(`.board { gap: 3rem }\n${compiled.pageCss}`)
    component.removeAttribute('host-css')
    expect(board?.getAttribute('page-css')).toBe(compiled.pageCss)
    expect(component.querySelector('dashboard-layout')).toBe(board)
    expect(mocks.get).toHaveBeenCalledTimes(1)
  })

  it('passes host CSS when the page has no CSS', async () => {
    mocks.get.mockResolvedValue({ status: 200, data: { ...compiled, pageCss: '' } })
    const hostCss = '.board { gap: 2rem }'
    const { component } = mount('demo', '', false, hostCss)
    await vi.waitFor(() => expect(component.querySelector('dashboard-layout')?.getAttribute('page-css')).toBe(hostCss))
  })

  it.each([
    [200, { state: 'pending', reason: 'Route is taken.' }, 'pending'],
    [403, { title: 'Private' }, 'unavailable'],
    [404, null, 'unavailable'],
    [500, null, 'error'],
    [500, { error: { code: 'page_broken', missing: 'point \'orders\' (app.data:dataset)' } }, 'broken'],
    [null, null, 'error'],
  ])('renders the state and emits it for a props response of %s', async (status, data, state) => {
    if (status === null)
      mocks.get.mockRejectedValue(new Error('Network failed'))
    else
      mocks.get.mockResolvedValue({ status, data })
    const { component, states } = mount()
    await vi.waitFor(() => expect(component.querySelector(`[data-page-state="${state}"]`)).toBeTruthy())
    expect(states.map(item => item.state)).toEqual(['loading', state])
    expect(states.at(-1)).toEqual({ pageId: 'demo', state, title: '', subtitle: '' })
    if (state === 'pending')
      expect(component.textContent).toContain('Route is taken.')
    if (state === 'broken') {
      expect(component.textContent).toContain('Missing: point \'orders\' (app.data:dataset).')
      expect(component.textContent).not.toContain('Try again')
    }
  })

  it('disposes the old mount and ignores its late props', async () => {
    let finish!: (value: unknown) => void
    mocks.get.mockReturnValueOnce(new Promise(resolve => { finish = resolve }))
    const { component, states } = mount('old')
    await vi.waitFor(() => expect(mocks.get).toHaveBeenCalledTimes(1))
    mocks.get.mockResolvedValue({ status: 200, data: { ...compiled, id: 'new' } })
    component.setAttribute('page-id', 'new')
    await vi.waitFor(() => expect(states.at(-1)).toMatchObject({ pageId: 'new', state: 'ready' }))
    finish({ status: 200, data: { ...compiled, id: 'old', title: 'Old' } })
    await new Promise(resolve => setTimeout(resolve, 0))
    expect(unsubscribe).toHaveBeenCalledTimes(1)
    expect(listeners.size).toBe(1)
    expect(states.filter(item => item.state === 'ready').map(item => item.pageId)).toEqual(['new'])
    expect(component.querySelector('dashboard-layout')?.getAttribute('page-id')).toBe('new')
  })

  it('updates and exits inspect mode from the component path', async () => {
    const { component } = mount('demo', '/emea/~inspect-768')
    await vi.waitFor(() => expect(component.querySelector('dashboard-layout')).toBeTruthy())
    const board = component.querySelector('dashboard-layout')
    if (!board)
      throw new Error('The board did not mount.')
    expect(board.getAttribute('sub-path')).toBe('/emea')
    expect(board.getAttribute('inspect-width')).toBe('768')
    mocks.get.mockResolvedValue({ status: 200, data: { ...compiled, revision: 4 } })
    component.setAttribute('sub-path', '/apac?inspect_width=390')
    await vi.waitFor(() => expect(board.getAttribute('inspect-width')).toBe('390'))
    expect(board.getAttribute('page-revision')).toBe('4')
    const exit = new Event('inspect-exit', { bubbles: true, cancelable: true })
    board.dispatchEvent(exit)
    expect(exit.defaultPrevented).toBe(true)
    expect(component.getAttribute('sub-path')).toBe('/apac')
    expect(board.hasAttribute('inspect-width')).toBe(false)
  })

  const copies: Array<{ element: HTMLElement, parent: HTMLElement | null }> = []

  function registerCaptureBoard() {
    if (customElements.get('dashboard-layout'))
      return
    class CaptureBoard extends HTMLElement {
      connectedCallback() {
        const shadow = this.attachShadow({ mode: 'open' })
        shadow.innerHTML = '<div class="board" data-page-revision="3"><span data-inspect-text>Demo, light</span></div>'
        if (this.closest('[data-capture-board]'))
          copies.push({ element: this, parent: this.parentElement?.parentElement ?? null })
        shadow.firstElementChild!.dispatchEvent(new CustomEvent('dashboard-status', { bubbles: true, composed: true }))
      }
    }
    customElements.define('dashboard-layout', CaptureBoard)
  }

  function deliver(id: string) {
    const message = { data: { request_id: id, page_id: 'demo', width: 390, revision: 3 } }
    for (const listener of listeners)
      listener(message)
  }

  it('uses the latest mount for capture and falls back when it unmounts', async () => {
    registerCaptureBoard()
    copies.length = 0
    // The board of a capture is a copy. Its status is not the status of the page.
    const status = vi.fn()
    document.addEventListener('dashboard-status', status)
    const older = mount('demo', '/older')
    const wrapper = document.createElement('section')
    wrapper.style.setProperty('--dash-frame-radius', '21px')
    document.body.append(wrapper)
    const newer = mount('demo', '/newer', true, '', wrapper)
    await vi.waitFor(() => {
      expect(older.states.at(-1)?.state).toBe('ready')
      expect(newer.states.at(-1)?.state).toBe('ready')
    })
    expect(mocks.post).toHaveBeenCalledExactlyOnceWith('/api/v1/dashboards/pages/demo/capture-listener')
    expect(listeners.size).toBe(1)

    const hostCss = '.board { gap: 2rem }'
    newer.component.setAttribute('host-css', hostCss)
    deliver('capture-1')
    await vi.waitFor(() => expect(mocks.request).toHaveBeenCalledExactlyOnceWith(expect.objectContaining({
      url: '/api/v1/dashboards/capture/capture-1',
      data: expect.objectContaining({ image_base64: '/9j/AA==', width: 390, revision: 3, theme: 'light' }),
    })), { timeout: 3000 })
    document.removeEventListener('dashboard-status', status)
    expect(status).toHaveBeenCalledTimes(2)
    expect(copies).toHaveLength(1)
    const visibleBoard = newer.component.querySelector('dashboard-layout')!
    expect(copies[0].parent).toBe(visibleBoard.parentElement)
    expect(copies[0].element.getAttribute('sub-path')).toBe('/newer')
    expect(copies[0].element.getAttribute('host-header')).toBe('true')
    expect(copies[0].element.getAttribute('page-css')).toBe(`${hostCss}\n${compiled.pageCss}`)

    newer.component.remove()
    expect(listeners.size).toBe(1)
    expect(unsubscribe).not.toHaveBeenCalled()
    deliver('capture-2')
    await vi.waitFor(() => expect(mocks.request).toHaveBeenCalledTimes(2), { timeout: 3000 })
    expect(mocks.request).toHaveBeenLastCalledWith(expect.objectContaining({
      url: '/api/v1/dashboards/capture/capture-2',
      data: expect.objectContaining({ image_base64: '/9j/AA==' }),
    }))
    expect(copies).toHaveLength(2)
    expect(copies[1].element.getAttribute('sub-path')).toBe('/older')
    expect(copies[1].element.hasAttribute('host-header')).toBe(false)

    older.component.remove()
    expect(listeners.size).toBe(0)
    expect(unsubscribe).toHaveBeenCalledTimes(1)
  })

  it.skipIf(!process.env.DASHBOARDS_PLAYWRIGHT_PACKAGE)('inherits the wrapper radius on the visible and capture boards in Chromium', async () => {
    registerCaptureBoard()
    const wrapper = document.createElement('section')
    wrapper.style.setProperty('--dash-frame-radius', '21px')
    document.body.append(wrapper)
    const { states } = mount('demo', '', false, '', wrapper)
    await vi.waitFor(() => expect(states.at(-1)?.state).toBe('ready'))

    let markup = ''
    mocks.jpeg.mockImplementationOnce(() => {
      markup = document.body.innerHTML
      return Promise.resolve('data:image/jpeg;base64,/9j/AA==')
    })
    deliver('capture-radius')
    await vi.waitFor(() => expect(markup).toContain('data-capture-board'), { timeout: 3000 })

    const require = createRequire(process.env.DASHBOARDS_PLAYWRIGHT_PACKAGE || import.meta.url)
    const { chromium } = require('@playwright/test')
    const browser = await chromium.launch({ headless: true })
    try {
      const page = await browser.newPage()
      await page.setContent(markup)
      const radii = await page.evaluate(() => [
        '.dashboard-page__host > dashboard-layout',
        '[data-capture-board] > dashboard-layout',
      ].map(selector => getComputedStyle(document.querySelector(selector)!).getPropertyValue('--dash-frame-radius').trim()))
      expect(radii).toEqual(['21px', '21px'])
    }
    finally {
      await browser.close()
    }
  }, 30_000)
})
