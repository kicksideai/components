// SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'

const mocks = vi.hoisted(() => ({
  get: vi.fn(),
  post: vi.fn(),
  listener: vi.fn(),
  on: vi.fn(),
  replace: vi.fn(),
  jpeg: vi.fn(),
  contrast: vi.fn(),
  watchPolish: vi.fn(() => () => undefined),
}))
vi.mock('@wippy-fe/proxy', () => ({
  api: { get: mocks.get, request: mocks.post, post: mocks.listener },
  config: { context: { resourceId: 'kickside.dashboards.pages:demo' } },
  loadByTagName: vi.fn(),
  on: mocks.on,
}))
vi.mock('@wippy-fe/router', () => ({
  createAppRouter: () => ({ afterEach: vi.fn(), replace: mocks.replace }),
}))
vi.mock('modern-screenshot', () => ({ domToJpeg: mocks.jpeg }))
// The measurement needs a browser (contrast.browser.test.ts).
vi.mock('./contrast', () => ({ measureContrast: mocks.contrast }))
// The overlay of a polish run has its own tests (polishRun.browser.test.ts).
vi.mock('./polishRun', () => ({ watchPolish: mocks.watchPolish }))

function element() {
  const attributes = new Map<string, string>()
  const classes = new Set<string>()
  return {
    attributes,
    dataset: {},
    classList: Object.assign(classes, { remove: (name: string) => classes.delete(name) }),
    style: {},
    append: vi.fn(),
    remove: vi.fn(),
    querySelectorAll: vi.fn((): unknown[] => []),
    replaceChildren: vi.fn(),
    addEventListener: vi.fn(),
    dispatchEvent: vi.fn(),
    setAttribute: (name: string, value: string) => { attributes.set(name, value) },
    getAttribute: (name: string) => attributes.get(name) ?? null,
  }
}

const props = {
  status: 200,
  data: { id: 'demo', revision: 3, 'page-url': '/demo', layout: {}, tiles: {}, params: {} },
}
const empty = [{ tile: 'b', empty_px: 580, empty_share: 580 / 700 }]
const hidden = [{ tile: 'a', target: 'tile', reason: 'transparent' }]
const pale = [{ tile: 'a', part: 'delta', text: '+39.1%', ratio: 2.28, limit: 4.5, color: 'rgb(255, 255, 255)', background: 'rgb(34, 197, 94)' }]
const bands = [{ tile: 'a', rule: 'constant_column', column: 2 }]
const panels = [{ tile: 'b', content_px: 120, frame_px: 700 }, { tile: 'chart', content_px: null, frame_px: 400 }]
const image = 'data:image/jpeg;base64,/9j/AA=='
const oversizedImage = `data:image/jpeg;base64,/9j/${'A'.repeat(900 * 1024 * 4 / 3)}`

function shadowRoot(descendants: unknown[] = [], board?: unknown) {
  return {
    appendChild: vi.fn(),
    children: [] as unknown[],
    querySelector: (selector: string) => selector === '.board' ? board : null,
    querySelectorAll: () => descendants,
  }
}

let root: ReturnType<typeof element>
let body: ReturnType<typeof element>
let visible: ReturnType<typeof element>
let host: ReturnType<typeof element>
let container: ReturnType<typeof element>
let offscreen: ReturnType<typeof element>
let inspectShell: ReturnType<typeof element>
let nested: ReturnType<typeof element>
let rendered: ReturnType<typeof element> & { closest: () => unknown }

// The colour of the theme surface variable below the board, and the computed backgrounds of the elements behind it.
const SURFACE = '#f4f1ea'
const SURFACE_RGB = 'rgb(244, 241, 234)'
let surface: string
let computed: Map<unknown, string>

type Pixel = [number, number, number, number]

/** The colour forms that the fake canvas below reads. The real browser reads every CSS colour (capture.browser.test.ts). */
function readColor(text: string): Pixel | undefined {
  const value = text.trim().toLowerCase()
  if (value === 'white')
    return [255, 255, 255, 1]
  if (value === 'black')
    return [0, 0, 0, 1]
  const hex = /^#([\da-f]{6})$/.exec(value)?.[1]
  if (hex)
    return [0, 2, 4].map(at => Number.parseInt(hex.slice(at, at + 2), 16)).concat(1) as Pixel
  const rgb = /^rgba?\((\d+), (\d+), (\d+)(?:, ([\d.]+))?\)$/.exec(value)
  return rgb ? [Number(rgb[1]), Number(rgb[2]), Number(rgb[3]), rgb[4] === undefined ? 1 : Number(rgb[4])] : undefined
}

/** A 1x1 canvas that blends source-over, and ignores a colour that it cannot read, as the browser does. */
function fakeCanvas() {
  let style: Pixel = [0, 0, 0, 1]
  let pixel: Pixel = [0, 0, 0, 0]
  const context = {
    get fillStyle() { return style.join(',') },
    set fillStyle(value: string) {
      style = readColor(value) ?? style
    },
    fillRect() {
      const [r, g, b, a] = style
      const alpha = a + pixel[3] * (1 - a)
      const mix = (up: number, down: number) => (up * a + down * pixel[3] * (1 - a)) / alpha
      pixel = alpha === 0 ? [0, 0, 0, 0] : [mix(r, pixel[0]), mix(g, pixel[1]), mix(b, pixel[2]), alpha]
    },
    getImageData: () => ({ data: [pixel[0], pixel[1], pixel[2], pixel[3] * 255].map(Math.round) }),
  }
  return { getContext: () => context }
}

let boardRoot: ReturnType<typeof shadowRoot>
let tileRoot: ReturnType<typeof shadowRoot>
let nestedRoot: ReturnType<typeof shadowRoot>
let visibleRoot: ReturnType<typeof shadowRoot>
function send(pageId = 'demo', theme?: 'light' | 'dark', requestId = 'first') {
  expect(mocks.on).toHaveBeenCalledWith('dash:capture', expect.any(Function))
  const receive = mocks.on.mock.calls[0][1]
  receive({ data: { request_id: requestId, page_id: pageId, width: 768, revision: 3, theme } })
}

async function finishDrawing(ms = 650) {
  await vi.advanceTimersByTimeAsync(ms)
  await vi.dynamicImportSettled()
  await vi.advanceTimersByTimeAsync(0)
}

const onVisibility = new Set<() => void>()

beforeEach(() => {
  vi.resetModules()
  vi.resetAllMocks()
  vi.useFakeTimers({ toFake: ['setTimeout', 'clearTimeout', 'performance'] })
  mocks.on.mockReturnValue(() => undefined)
  mocks.listener.mockResolvedValue(undefined)
  mocks.get.mockResolvedValue(props)
  mocks.jpeg.mockResolvedValue(image)
  mocks.contrast.mockReturnValue(pale)
  root = element()
  body = element()
  visible = element()
  host = element()
  container = element()
  offscreen = element()
  offscreen.setAttribute('data-cut-tiles', 'a  b')
  offscreen.classList.add('w-theme-light')
  visible.classList.add('w-theme-light')
  inspectShell = element()
  const renderedBoard = Object.assign(element(), { closest: () => inspectShell })
  rendered = renderedBoard
  renderedBoard.setAttribute('data-page-revision', '3')
  renderedBoard.setAttribute('data-hidden-tiles', JSON.stringify(hidden))
  renderedBoard.setAttribute('data-band-findings', JSON.stringify(bands))
  renderedBoard.setAttribute('data-empty-tiles', JSON.stringify(empty))
  renderedBoard.setAttribute('data-panel-measurements', JSON.stringify(panels))
  renderedBoard.setAttribute('data-focal-px', '112')
  renderedBoard.setAttribute('data-focal-tile', 'hero')
  renderedBoard.setAttribute('data-single-rows', '1')
  renderedBoard.setAttribute('data-board-px', '1200')
  renderedBoard.setAttribute('data-repeated-figures', JSON.stringify([{ figure: '+38%', tile: 'hero', other_tile: 'story' }]))
  Object.assign(inspectShell, {
    querySelector: (selector: string) => {
      if (selector === '[data-inspect-text]') {
        const theme = offscreen.classList.has('w-theme-dark') ? 'dark' : 'light'
        return { textContent: `Inspect: demo, revision 3, 768 px, ${theme}` }
      }
      return selector === '[data-page-revision]' ? renderedBoard : null
    },
  })
  nested = element()
  nested.classList.add('w-theme-light')
  nestedRoot = shadowRoot([nested])
  tileRoot = shadowRoot([Object.assign(element(), { shadowRoot: nestedRoot })])
  boardRoot = shadowRoot([Object.assign(element(), { shadowRoot: tileRoot })], renderedBoard)
  visibleRoot = shadowRoot()
  Object.assign(offscreen, { shadowRoot: boardRoot })
  Object.assign(visible, { shadowRoot: visibleRoot })
  Object.assign(visible, { parentNode: host, ownerDocument: { createElement: () => offscreen } })
  Object.assign(offscreen, { ownerDocument: { createElement: () => container } })
  container.querySelectorAll.mockReturnValue([offscreen])
  const boards = [visible]
  const divs = [element(), host]
  vi.stubGlobal('window', { innerHeight: 900 })
  surface = SURFACE
  computed = new Map()
  vi.stubGlobal('getComputedStyle', (node: unknown) => ({
    backgroundColor: computed.get(node) ?? 'rgba(0, 0, 0, 0)',
    getPropertyValue: (name: string) => name === '--p-content-background' ? surface : '',
  }))
  onVisibility.clear()
  vi.stubGlobal('document', {
    visibilityState: 'visible',
    addEventListener: (type: string, handler: () => void) => { if (type === 'visibilitychange') onVisibility.add(handler) },
    removeEventListener: (_: string, handler: () => void) => { onVisibility.delete(handler) },
    body,
    getElementById: () => root,
    createElement: (tag: string) => {
      if (tag === 'dashboard-layout')
        return boards.shift()
      if (tag === 'canvas')
        return fakeCanvas()
      return tag === 'div' ? divs.shift() : element()
    },
  })
})

afterEach(() => {
  const scope = globalThis.document as (Document & { [key: symbol]: Map<string, { stop: () => void }> }) | undefined
  const listeners = scope?.[Symbol.for('kickside.dashboards.captureListeners')]
  if (listeners) {
    for (const listener of listeners.values())
      listener.stop()
    listeners.clear()
  }
  vi.clearAllTimers()
  vi.useRealTimers()
  vi.unstubAllGlobals()
})

describe('dashboard capture', () => {
  it('sets the asked theme inside each shadow root too, also where no element names a theme', async () => {
    const top = element()
    Object.assign(boardRoot, { children: [top, { ...element(), localName: 'style' }] })
    await import('./app')
    send('demo', 'dark')
    await finishDrawing()
    await finishDrawing()
    expect(top.classList.has('w-theme-dark')).toBe(true)
  })

  it('posts queue_full for the ninth outstanding request immediately', async () => {
    await import('./app')
    for (let i = 1; i <= 8; i++)
      send('demo', undefined, String(i))
    expect(mocks.post).not.toHaveBeenCalled()

    send('demo', undefined, '9')
    expect(mocks.post).toHaveBeenCalledExactlyOnceWith(expect.objectContaining({
      url: '/api/v1/dashboards/capture/9',
      data: { error: 'capture_dropped', reason: 'queue_full', width: 768, revision: 3 },
    }))
  })

  it('tells the server at once that it has a request, and that the drawing starts', async () => {
    mocks.jpeg.mockReturnValue(new Promise(() => undefined))
    await import('./app')
    await vi.advanceTimersByTimeAsync(0)
    mocks.listener.mockClear()
    const stages = () => mocks.listener.mock.calls.map(([url, data]) => `${url.split('/').at(-1)} ${data.stage}`)
    for (const id of ['one', 'two'])
      send('demo', undefined, id)
    expect(stages()).toEqual(['one accepted', 'one started', 'two accepted'])
    expect(mocks.listener.mock.calls[0][1]).toEqual({ stage: 'accepted', width: 768, revision: 3 })
    await vi.advanceTimersByTimeAsync(25_000)
    expect(stages().at(-1)).toBe('two started')
  })

  it.each([404, 409])('does not draw a request that the server has closed with %i, and goes on with the next one', async (status) => {
    mocks.listener.mockImplementation(async (url: string, data?: { stage: string }) =>
      ({ status: url.endsWith('/one') && data?.stage === 'started' ? status : 200 }))
    await import('./app')
    for (const id of ['one', 'two'])
      send('demo', undefined, id)
    await finishDrawing()
    expect(mocks.post).toHaveBeenCalledExactlyOnceWith(expect.objectContaining({ url: '/api/v1/dashboards/capture/two' }))
  })

  it('ends a drawing and forgets a waiting request when the server ends them, and goes on with the next one', async () => {
    await import('./app')
    for (const id of ['drawn', 'waiting', 'next'])
      send('demo', undefined, id)
    await vi.advanceTimersByTimeAsync(100)
    const cancel = (id: string) => mocks.on.mock.calls[0][1]({ data: { request_id: id, page_id: 'demo', cancelled: true } })
    cancel('waiting')
    cancel('drawn')
    await finishDrawing()
    await finishDrawing()
    expect(mocks.post.mock.calls.map(([call]) => call.url.split('/').at(-1))).toEqual(['next'])
    expect(mocks.listener.mock.calls.filter(([url]) => url.endsWith('/waiting')).map(([, data]) => data.stage)).toEqual(['accepted'])
  })

  it('goes on with the next request when an ended one waits for its answer without end', async () => {
    mocks.post.mockImplementationOnce(() => new Promise(() => undefined))
    await import('./app')
    for (const id of ['stuck', 'next'])
      send('demo', undefined, id)
    await finishDrawing()
    expect(mocks.post).toHaveBeenCalledTimes(1)
    mocks.on.mock.calls[0][1]({ data: { request_id: 'stuck', page_id: 'demo', cancelled: true } })
    await finishDrawing()
    expect(mocks.post.mock.calls.at(-1)?.[0].url).toBe('/api/v1/dashboards/capture/next')
  })

  it('draws an image at the board width of the open window', async () => {
    await import('./app')
    mocks.on.mock.calls[0][1]({ data: { request_id: 'own', page_id: 'demo', width: 1183, revision: 3 } })
    await finishDrawing()
    expect(mocks.post.mock.calls[0][0].data).toMatchObject({ width: 1183, mime_type: 'image/jpeg' })
  })

  it('asks for a waiting run again when the person comes back to the tab', async () => {
    await import('./app')
    expect(mocks.listener).toHaveBeenCalledTimes(1)
    const tab = globalThis.document as unknown as { visibilityState: string }
    tab.visibilityState = 'hidden'
    onVisibility.forEach(handler => handler())
    expect(mocks.listener).toHaveBeenCalledTimes(1)
    tab.visibilityState = 'visible'
    onVisibility.forEach(handler => handler())
    expect(mocks.listener).toHaveBeenCalledTimes(2)
  })

  it('ignores a request for another page', async () => {
    await import('./app')
    expect(mocks.listener).toHaveBeenCalledExactlyOnceWith('/api/v1/dashboards/pages/demo/capture-listener')
    expect(mocks.on.mock.invocationCallOrder[0]).toBeLessThan(mocks.listener.mock.invocationCallOrder[0])
    send('other')
    await finishDrawing()
    expect(body.append).not.toHaveBeenCalled()
    expect(mocks.post).not.toHaveBeenCalled()
  })

  it('measures a width without an image and tells the board width of the open window', async () => {
    Object.assign(visible, { shadowRoot: { ...visibleRoot, querySelector: (selector: string) =>
      selector === '[data-board-canvas]' ? { getBoundingClientRect: () => ({ width: 1159.6 }) } : null } })
    await import('./app')
    const receive = mocks.on.mock.calls[0][1]
    receive({ data: { request_id: 'image', page_id: 'demo', width: 1024.5, revision: 3 } })
    receive({ data: { request_id: 'sizes', page_id: 'demo', width: 1024, revision: 3, measure: true } })
    await finishDrawing()
    expect(mocks.jpeg).not.toHaveBeenCalled()
    expect(mocks.post).toHaveBeenCalledOnce()
    const { url, data } = mocks.post.mock.calls[0][0]
    expect(url).toBe('/api/v1/dashboards/capture/sizes')
    expect(data).toMatchObject({ measured: true, width: 1024, revision: 3, theme: 'light', open_board_px: 1160, panel_measurements: panels, empty_tiles: empty, contrast_findings: pale })
    expect(data).not.toHaveProperty('image_base64')
  })

  it('measures the contrast on the ground of the image, before the image changes the styles', async () => {
    await import('./app')
    send()
    await finishDrawing()
    expect(mocks.contrast).toHaveBeenCalledExactlyOnceWith(inspectShell, SURFACE_RGB)
    expect(mocks.contrast.mock.invocationCallOrder[0]).toBeLessThan(boardRoot.appendChild.mock.invocationCallOrder[0])
  })

  it('posts the image without the contrast when it cannot be measured', async () => {
    const warn = vi.spyOn(console, 'warn').mockImplementation(() => undefined)
    mocks.contrast.mockImplementation(() => { throw new Error('no canvas') })
    await import('./app')
    send()
    await finishDrawing()
    const { data } = mocks.post.mock.calls[0][0]
    expect(data.image_base64).toBe('/9j/AA==')
    expect(data).not.toHaveProperty('contrast_findings')
    expect(warn).toHaveBeenCalledOnce()
    warn.mockRestore()
  })

  it('draws the inspect shell and keeps the visible board and host in place', async () => {
    await import('./app')
    const visibleAttributes = new Map(visible.attributes)
    send()
    await finishDrawing()
    expect(offscreen.attributes.get('inspect-width')).toBe('768')
    expect(mocks.jpeg).toHaveBeenCalledExactlyOnceWith(inspectShell, { width: 768, scale: 1, quality: 0.85, backgroundColor: SURFACE_RGB })
    expect(mocks.post).toHaveBeenCalledExactlyOnceWith(expect.objectContaining({
      method: 'POST',
      url: '/api/v1/dashboards/capture/first',
      data: { image_base64: '/9j/AA==', mime_type: 'image/jpeg', width: 768, revision: 3, theme: 'light', cut_tiles: ['a', 'b'], hidden_tiles: hidden, empty_tiles: empty, band_findings: bands, contrast_findings: pale, panel_measurements: panels, focal_px: 112, focal_tile: 'hero', single_rows: 1, board_px: 1200, viewport_px: 900, open_board_px: 0, repeated_figures: [{ figure: '+38%', tile: 'hero', other_tile: 'story' }] },
    }))
    for (const shadow of [boardRoot, tileRoot, nestedRoot]) {
      expect(shadow.appendChild).toHaveBeenCalledTimes(1)
      const [style] = shadow.appendChild.mock.calls[0]
      expect(style.textContent).toContain('scrollbar-width: none')
      expect(style.textContent).toContain('::-webkit-scrollbar { display: none')
      expect(style.textContent).toContain('*, *::before, *::after { backdrop-filter: none !important; -webkit-backdrop-filter: none !important; }')
      expect(shadow.appendChild.mock.invocationCallOrder[0]).toBeLessThan(mocks.jpeg.mock.invocationCallOrder[0])
    }
    const scoped = container.append.mock.calls.map(([node]) => node.textContent).find(text => text?.includes('[data-capture-board] *::before'))
    expect(scoped).toContain('[data-capture-board] *, [data-capture-board] *::before, [data-capture-board] *::after { backdrop-filter: none !important; -webkit-backdrop-filter: none !important; }')
    expect(visibleRoot.appendChild).not.toHaveBeenCalled()
    expect(visible.append).not.toHaveBeenCalled()
    expect(container.remove).toHaveBeenCalledTimes(1)
    expect(visible.attributes).toEqual(visibleAttributes)
    expect(host.append.mock.calls).toEqual([[visible], [container]])
    expect(root.replaceChildren).toHaveBeenCalledTimes(2)
    expect(root.replaceChildren).toHaveBeenLastCalledWith(host)
  })

  describe('background of the image', () => {
    const transparent = 'rgba(0, 0, 0, 0)'
    /** A chain of elements behind the capture target, nearest first. The last one is the document element. */
    function chain(...colors: string[]) {
      const nodes: Array<{ parentElement: unknown }> = colors.map(() => ({ parentElement: null }))
      nodes.forEach((node, index) => {
        node.parentElement = nodes[index + 1] ?? null
        computed.set(node, colors[index])
      })
      Object.assign(inspectShell, { parentElement: nodes[0] })
    }
    async function backgroundOf(theme?: 'light' | 'dark') {
      await import('./app')
      send('demo', theme)
      // A request with a theme waits for the board twice: before and after the switch.
      if (theme)
        await vi.advanceTimersByTimeAsync(650)
      await finishDrawing()
      expect(mocks.jpeg).toHaveBeenCalledTimes(1)
      return mocks.jpeg.mock.calls[0][1].backgroundColor
    }

    it('takes the first opaque background above the board', async () => {
      chain(transparent, 'rgb(30, 60, 90)', 'rgb(1, 2, 3)')
      expect(await backgroundOf()).toBe('rgb(30, 60, 90)')
    })

    it('falls back to the document background when every element above the board is transparent', async () => {
      chain(transparent, transparent, 'rgb(40, 50, 60)')
      expect(await backgroundOf()).toBe('rgb(40, 50, 60)')
    })

    it('falls back to the theme surface when the whole chain is transparent', async () => {
      chain(transparent, transparent)
      expect(await backgroundOf()).toBe(SURFACE_RGB)
    })

    it('keeps a dark theme dark when the chain is transparent', async () => {
      surface = '#14161b'
      chain(transparent)
      expect(await backgroundOf('dark')).toBe('rgb(20, 22, 27)')
    })

    it('does not use the page behind the board when the capture shows another theme', async () => {
      surface = '#14161b'
      // The page is light and the capture is dark: the walk stops at the board and the dark surface applies.
      Object.assign(inspectShell, { getRootNode: () => ({ host: offscreen }) })
      const page = { parentElement: null }
      computed.set(page, 'rgb(250, 250, 250)')
      Object.assign(offscreen, { parentElement: page })
      expect(await backgroundOf('dark')).toBe('rgb(20, 22, 27)')
    })

    it('uses the page behind the board when the capture shows the theme of the page', async () => {
      Object.assign(inspectShell, { getRootNode: () => ({ host: offscreen }) })
      const page = { parentElement: null }
      computed.set(page, 'rgb(250, 250, 250)')
      Object.assign(offscreen, { parentElement: page })
      expect(await backgroundOf('light')).toBe('rgb(250, 250, 250)')
    })

    it('follows the slot that the board is assigned to before the parent element', async () => {
      const wrapper = { parentElement: null }
      computed.set(wrapper, 'rgb(10, 80, 60)')
      const slot = { parentElement: wrapper }
      const light = { parentElement: null, assignedSlot: slot }
      Object.assign(inspectShell, { parentElement: light })
      expect(await backgroundOf()).toBe('rgb(10, 80, 60)')
    })

    it('sends no background when no colour is known', async () => {
      surface = ''
      chain(transparent)
      expect(await backgroundOf()).toBeUndefined()
    })
  })

  describe('pickBackground', () => {
    it('takes the first opaque layer', async () => {
      const { pickBackground } = await import('./capture')
      expect(pickBackground(['rgba(0, 0, 0, 0)', 'rgb(1, 2, 3)', 'rgb(9, 9, 9)'], '#ffffff')).toBe('rgb(1, 2, 3)')
    })

    it('blends a translucent layer over the first opaque one', async () => {
      const { pickBackground } = await import('./capture')
      expect(pickBackground(['rgba(100, 100, 100, 0.5)', 'rgb(0, 0, 0)'])).toBe('rgb(50, 50, 50)')
      expect(pickBackground(['rgba(100, 100, 100, 0.5)'], '#000000')).toBe('rgb(50, 50, 50)')
    })

    it('blends every translucent layer, nearest last, and not only the nearest', async () => {
      const { pickBackground } = await import('./capture')
      expect(pickBackground(['rgba(0, 0, 0, 0.5)', 'rgba(0, 0, 0, 0.5)', 'rgb(200, 200, 200)'])).toBe('rgb(50, 50, 50)')
    })

    it('uses a surface that has a colour name', async () => {
      const { pickBackground } = await import('./capture')
      expect(pickBackground(['rgba(0, 0, 0, 0.5)'], 'white')).toBe('rgb(128, 128, 128)')
    })

    it('skips a colour that the browser cannot read, and keeps the layers around it', async () => {
      const { pickBackground } = await import('./capture')
      expect(pickBackground(['not-a-colour', 'rgba(0, 0, 0, 0.5)', 'rgb(200, 200, 200)'])).toBe('rgb(100, 100, 100)')
      expect(pickBackground([], 'not-a-colour')).toBeUndefined()
    })

    it('gives nothing when the paint is not opaque', async () => {
      const { pickBackground } = await import('./capture')
      expect(pickBackground(['rgba(0, 0, 0, 0)'], '')).toBeUndefined()
      expect(pickBackground(['rgba(0, 0, 0, 0.5)'])).toBeUndefined()
    })
  })

  describe('page outline', () => {
    const text = 'page 768 light rev 3\ntile hero kpi [data-tile-name="hero"] dash-kpi\n  ::part(value) fs=32/600'
    const outline = { version: 1, width: 768, theme: 'light', revision: 3, truncated: false, text }
    /** The board answers the request of the capture by writing its attribute, as dashboard-board.vue does. */
    const boardWrites = (value: unknown) => rendered.dispatchEvent.mockImplementation(() => {
      rendered.setAttribute('data-page-outline', typeof value === 'string' ? value : JSON.stringify(value))
    })

    it('asks the board once, reads the outline before hideEffects and posts it', async () => {
      boardWrites(outline)
      const read = vi.spyOn(rendered, 'getAttribute')
      await import('./app')
      send()
      await finishDrawing()
      expect(rendered.dispatchEvent).toHaveBeenCalledTimes(1)
      expect(rendered.dispatchEvent.mock.calls[0][0]).toMatchObject({ type: 'dash-outline-request' })
      const asked = rendered.dispatchEvent.mock.invocationCallOrder[0]
      const order = read.mock.invocationCallOrder[read.mock.calls.findIndex(([name]) => name === 'data-page-outline')]
      expect(asked).toBeLessThan(order)
      expect(order).toBeLessThan(boardRoot.appendChild.mock.invocationCallOrder[0])
      // The last append to the copy is the style element of hideEffects.
      expect(order).toBeLessThan(Math.max(...container.append.mock.invocationCallOrder))
      expect(mocks.post).toHaveBeenCalledExactlyOnceWith(expect.objectContaining({
        data: expect.objectContaining({ outline, image_base64: '/9j/AA==' }),
      }))
    })

    it('posts no outline when the board wrote none', async () => {
      await import('./app')
      send()
      await finishDrawing()
      expect(mocks.post.mock.calls[0][0].data).not.toHaveProperty('outline')
      expect(mocks.post.mock.calls[0][0].data.image_base64).toBe('/9j/AA==')
    })

    it.each([
      ['another revision', { ...outline, revision: 2 }],
      ['another width', { ...outline, width: 1440 }],
      ['another theme', { ...outline, theme: 'dark' }],
      ['another version', { ...outline, version: 2 }],
      ['no text', { ...outline, text: undefined }],
      ['no truncated flag', { ...outline, truncated: undefined }],
    ])('leaves out an outline with %s and keeps the image', async (_name, stale) => {
      boardWrites(stale)
      await import('./app')
      send()
      await finishDrawing()
      expect(mocks.post.mock.calls[0][0].data).not.toHaveProperty('outline')
      expect(mocks.post.mock.calls[0][0].data.image_base64).toBe('/9j/AA==')
    })

    it('leaves out an outline that is not JSON', async () => {
      boardWrites('{"version":')
      await import('./app')
      send()
      await finishDrawing()
      expect(mocks.post.mock.calls[0][0].data).not.toHaveProperty('outline')
      expect(mocks.post.mock.calls[0][0].data.image_base64).toBe('/9j/AA==')
    })
    // A server of version 0.0.8 refuses a body of more than its own limit with 413. The tab keeps the image.
    it('sends the image again without the outline when the server answers 413, and tells the tool nothing more', async () => {
      boardWrites(outline)
      mocks.post.mockResolvedValueOnce({ status: 413 }).mockResolvedValueOnce({ status: 200 })
      await import('./app')
      send()
      await finishDrawing()
      expect(mocks.post).toHaveBeenCalledTimes(2)
      const [first, second] = mocks.post.mock.calls.map(([call]) => call.data)
      expect(first.outline).toEqual(outline)
      const { outline: _outline, ...rest } = first
      expect(second).toEqual(rest)
      expect(second.image_base64).toBe('/9j/AA==')
      expect(second.cut_tiles).toEqual(['a', 'b'])
    })

    it('keeps the image for a payload between the old and the new body limit', async () => {
      const big = { ...outline, text: `page 768 light rev 3\n${'x'.repeat(12 * 1024 - 100)}` }
      boardWrites(big)
      // The payload without the outline, and an old server whose limit sits just above it: the new payload is over it.
      const plain = { image_base64: '/9j/AA==', mime_type: 'image/jpeg', width: 768, revision: 3, theme: 'light', cut_tiles: ['a', 'b'], hidden_tiles: hidden, empty_tiles: empty, band_findings: bands, contrast_findings: pale, panel_measurements: panels, focal_px: 112, focal_tile: 'hero', single_rows: 1, board_px: 1200, viewport_px: 900, open_board_px: 0, repeated_figures: [{ figure: '+38%', tile: 'hero', other_tile: 'story' }] }
      const oldLimit = JSON.stringify(plain).length + 100
      mocks.post.mockImplementation(async ({ data }: { data: unknown }) => ({ status: JSON.stringify(data).length > oldLimit ? 413 : 200 }))
      await import('./app')
      send()
      await finishDrawing()
      expect(mocks.post).toHaveBeenCalledTimes(2)
      const [first, second] = mocks.post.mock.calls.map(([call]) => call.data)
      expect(JSON.stringify(first).length).toBeGreaterThan(oldLimit)
      expect(JSON.stringify(first).length).toBeLessThanOrEqual(oldLimit + 12 * 1024 + 200)
      expect(second).toEqual(plain)
    })

    it('reports a refusal once when the answer without the outline is refused too', async () => {
      boardWrites(outline)
      mocks.post.mockResolvedValue({ status: 413 })
      await import('./app')
      send()
      await finishDrawing()
      expect(mocks.post).toHaveBeenCalledTimes(3)
      expect(mocks.post.mock.calls[2][0].data).toMatchObject({ error: 'capture_failed', message: 'The answer was refused with status 413.' })
    })

    it('does not send a second time when no outline was posted', async () => {
      mocks.post.mockResolvedValue({ status: 413 })
      await import('./app')
      send()
      await finishDrawing()
      expect(mocks.post).toHaveBeenCalledTimes(2)
      expect(mocks.post.mock.calls[1][0].data).toMatchObject({ error: 'capture_failed' })
    })

  })

  it('switches the copy and its nested shadow elements before drawing and leaves the visible board alone', async () => {
    await import('./app')
    send('demo', 'dark')
    await vi.advanceTimersByTimeAsync(650)
    expect(mocks.jpeg).not.toHaveBeenCalled()
    await finishDrawing()
    expect([...offscreen.classList]).toEqual(['w-theme-dark'])
    expect([...nested.classList]).toEqual(['w-theme-dark'])
    expect([...visible.classList]).toEqual(['w-theme-light'])
    expect(mocks.post).toHaveBeenCalledExactlyOnceWith(expect.objectContaining({
      data: expect.objectContaining({ theme: 'dark', image_base64: '/9j/AA==' }),
    }))
  })

  it('gives the capture copy the page CSS of the visible board', async () => {
    const css = '.board [data-tile-name="x"] { outline: 3px solid red }'
    mocks.get.mockResolvedValue({ status: 200, data: { ...props.data, pageCss: css } })
    await import('./app')
    expect(visible.attributes.get('page-css')).toBe(css)
    send()
    await finishDrawing()
    expect(offscreen.attributes.get('page-css')).toBe(css)
    expect(mocks.post).toHaveBeenCalledExactlyOnceWith(expect.objectContaining({ data: expect.objectContaining({ revision: 3 }) }))
  })

  it('gives the capture copy the page CSS of the requested revision when the visible board shows another', async () => {
    const older = '.board { color: red }'
    const requested = '.board { color: blue }'
    mocks.get
      .mockResolvedValueOnce({ status: 200, data: { ...props.data, revision: 2, pageCss: older } })
      .mockResolvedValueOnce({ status: 200, data: { ...props.data, revision: 3, pageCss: requested } })
    await import('./app')
    expect(visible.attributes.get('page-css')).toBe(older)
    send()
    await finishDrawing()
    expect(offscreen.attributes.get('page-css')).toBe(requested)
    expect(visible.attributes.get('page-css')).toBe(older)
  })

  it('gives the capture copy no page CSS for a page without style', async () => {
    await import('./app')
    send()
    await finishDrawing()
    expect(visible.attributes.has('page-css')).toBe(false)
    expect(offscreen.attributes.has('page-css')).toBe(false)
  })

  it('waits for the page to load before capturing', async () => {
    let resolve!: (value: typeof props) => void
    mocks.get.mockReturnValue(new Promise<typeof props>(done => { resolve = done }))
    await import('./app')
    send()
    await finishDrawing()
    expect(body.append).not.toHaveBeenCalled()
    resolve(props)
    await finishDrawing()
    expect(mocks.post).toHaveBeenCalledTimes(1)
  })

  it('accepts a JPEG of exactly 900 KiB on the first attempt', async () => {
    mocks.jpeg.mockResolvedValueOnce(oversizedImage.slice(0, -4))
    await import('./app')
    send()
    await finishDrawing()
    expect(mocks.jpeg).toHaveBeenCalledTimes(1)
    expect(mocks.post).toHaveBeenCalledExactlyOnceWith(expect.objectContaining({
      data: expect.objectContaining({ mime_type: 'image/jpeg' }),
    }))
  })

  it('lowers JPEG quality before reducing scale', async () => {
    mocks.jpeg.mockResolvedValueOnce(oversizedImage)
    await import('./app')
    send()
    await finishDrawing()
    expect(mocks.jpeg).toHaveBeenCalledTimes(2)
    expect(mocks.jpeg).toHaveBeenNthCalledWith(2, inspectShell, { width: 768, scale: 1, quality: 0.7, backgroundColor: SURFACE_RGB })
    expect(mocks.post).toHaveBeenCalledTimes(1)
  })

  it('posts capture_failed when the renderer returns a JPEG URL with the wrong prefix', async () => {
    mocks.jpeg.mockResolvedValueOnce('data:image/jpeg;base64,AAAA')
    await import('./app')
    send()
    await finishDrawing()
    expect(mocks.jpeg).toHaveBeenCalledTimes(1)
    expect(mocks.post).toHaveBeenCalledExactlyOnceWith(expect.objectContaining({
      data: expect.objectContaining({ error: 'capture_failed', message: 'The screenshot renderer did not return a JPEG.' }),
    }))
  })

  it('posts image_too_large when every attempt stays above the cap', async () => {
    mocks.jpeg.mockResolvedValue(oversizedImage)
    await import('./app')
    send()
    await finishDrawing()
    expect(mocks.jpeg).toHaveBeenCalledTimes(3)
    expect(mocks.jpeg).toHaveBeenNthCalledWith(3, inspectShell, { width: 768, scale: 0.75, quality: 0.7, backgroundColor: SURFACE_RGB })
    expect(mocks.post).toHaveBeenCalledExactlyOnceWith(expect.objectContaining({
      data: { error: 'image_too_large', width: 768, revision: 3 },
    }))
  })

  it('posts capture_failed when the drawing hangs for 25 seconds', async () => {
    mocks.jpeg.mockReturnValue(new Promise(() => undefined))
    await import('./app')
    send()
    await finishDrawing()
    expect(mocks.post).not.toHaveBeenCalled()
    await vi.advanceTimersByTimeAsync(25_000)
    expect(mocks.post).toHaveBeenCalledExactlyOnceWith(expect.objectContaining({
      data: expect.objectContaining({ error: 'capture_failed', width: 768, revision: 3 }),
    }))
    expect(container.remove).toHaveBeenCalledTimes(1)
  })

  it('posts too_old as soon as the stale request reaches the front', async () => {
    mocks.jpeg.mockReturnValue(new Promise(() => undefined))
    await import('./app')
    await vi.advanceTimersByTimeAsync(0)
    // Every request after the first gets a board of its own.
    ;(globalThis.document as unknown as { createElement: (tag: string) => unknown }).createElement = (tag: string) => {
      if (tag === 'canvas')
        return fakeCanvas()
      if (tag !== 'dashboard-layout')
        return element()
      const shell = Object.assign(element(), { querySelector: () => null })
      const board = Object.assign(element(), { closest: () => shell })
      board.setAttribute('data-page-revision', '3')
      Object.assign(shell, { querySelector: (selector: string) => selector === '[data-inspect-text]' ? { textContent: 'Inspect: demo, revision 3, 768 px, light' } : board })
      return Object.assign(element(), { shadowRoot: { querySelector: (selector: string) => selector === '.board' ? board : null } })
    }
    const receive = mocks.on.mock.calls[0][1]
    for (const id of ['one', 'two', 'three', 'four', 'five', 'six'])
      receive({ data: { request_id: id, page_id: 'demo', width: 768, revision: 3 } })
    await vi.advanceTimersByTimeAsync(124_900)
    expect(mocks.post).toHaveBeenCalledTimes(4)
    await vi.advanceTimersByTimeAsync(200)
    expect(mocks.post).toHaveBeenCalledTimes(6)
    expect(mocks.post).toHaveBeenLastCalledWith(expect.objectContaining({
      url: '/api/v1/dashboards/capture/six',
      data: { error: 'capture_dropped', reason: 'too_old', width: 768, revision: 3 },
    }))
  })

  it('tells the tool once when the answer is refused with an unexpected status', async () => {
    mocks.post.mockResolvedValue({ status: 400 })
    await import('./app')
    send()
    await finishDrawing()
    expect(mocks.post).toHaveBeenCalledTimes(2)
    expect(mocks.post.mock.calls[1][0].data).toEqual(expect.objectContaining({ error: 'capture_failed', width: 768, revision: 3 }))
  })

  it.each([200, 404, 409])('does not answer again after status %i', async (status) => {
    mocks.post.mockResolvedValue({ status })
    await import('./app')
    send()
    await finishDrawing()
    expect(mocks.post).toHaveBeenCalledTimes(1)
  })

  it('removes the off-screen board and posts a drawing error', async () => {
    mocks.jpeg.mockRejectedValue(new Error('JPEG rendering failed'))
    await import('./app')
    send()
    await finishDrawing()
    expect(container.remove).toHaveBeenCalledTimes(1)
    expect(mocks.post).toHaveBeenCalledExactlyOnceWith(expect.objectContaining({
      data: { error: 'capture_failed', width: 768, revision: 3, message: 'JPEG rendering failed' },
    }))
  })
})
