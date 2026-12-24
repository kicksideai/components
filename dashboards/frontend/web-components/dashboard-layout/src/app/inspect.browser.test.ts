// SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
import { createRequire } from 'node:module'
import { resolve } from 'node:path'
import vue from '@vitejs/plugin-vue'
import { build } from 'vite'
import type { Plugin } from 'vite'
import { afterAll, beforeAll, describe, expect, it } from 'vitest'

// Chromium checks of inspect mode (Wave 1, task T019). The test bundles the real board (board-shell.vue,
// dashboard-board.vue, tile-frame.vue), the real layout package and the real CSS with the harness in
// inspect.harness.ts, and loads the bundle into a page. Only the Host packages are replaced (inspect.stubs.ts).
// The checks need Chromium, so they run when DASHBOARDS_PLAYWRIGHT_PACKAGE is set, like the other browser tests.

const PLAYWRIGHT = process.env.DASHBOARDS_PLAYWRIGHT_PACKAGE
const WIDTHS = [1440, 1366, 1280, 1160, 768, 390]
const HOST = { width: 900, height: 700 }
const STUBS = resolve('src/app/inspect.stubs.ts')
const COUNTING = resolve('src/app/inspect.counting.ts')

/** Turns the layout package's `import './style.css'` into an empty module, as vite.config.ts does. */
function layoutCssToShadowRoot(): Plugin {
  const empty = '\0inspect-test:empty-css'
  return {
    name: 'inspect-test:layout-css',
    enforce: 'pre',
    resolveId(source, importer) {
      return source === './style.css' && importer?.replace(/\\/g, '/').includes('/vendor/layout/index.js') ? empty : null
    },
    load(id) {
      return id === empty ? 'export default ""' : null
    },
  }
}

async function bundle(): Promise<string> {
  const result = await build({
    configFile: false,
    logLevel: 'silent',
    root: process.cwd(),
    plugins: [layoutCssToShadowRoot(), vue()],
    resolve: {
      alias: [
        { find: '@wippy-fe/proxy', replacement: STUBS },
        { find: '@wippy-fe/webcomponent-vue', replacement: STUBS },
        // The board imports the inspect helpers by this path. The counting module re-exports them (see its header).
        { find: /^\.\.\/lib\/inspect$/, replacement: COUNTING },
      ],
    },
    define: { 'process.env.NODE_ENV': '"production"' },
    build: {
      write: false,
      minify: false,
      target: 'esnext',
      lib: { entry: resolve('src/app/inspect.harness.ts'), formats: ['iife'], name: 'InspectHarness', fileName: () => 'harness.js' },
    },
  })
  const output = (Array.isArray(result) ? result[0] : result as { output: Array<{ type: string, code?: string }> }).output
  const chunk = output.find(item => item.type === 'chunk') as { code: string } | undefined
  if (!chunk)
    throw new Error('The harness bundle has no chunk')
  return chunk.code
}

const tile = (kind: string, extra: Record<string, unknown> = {}, sizeClasses?: Record<string, number>) => ({
  tag: 'test-tile',
  tile: 'test.tile',
  tile_major: 1,
  options: { kind, ...extra },
  data: {},
  ...(sizeClasses ? { size_classes: sizeClasses } : {}),
})

// A page that is taller than the host, with a different tree at each board width: one column (default), a row
// of two and a row of one (md, from 640), three columns (lg, from 1024), and three columns of other sizes (xl, from 1440).
const LAYOUT = {
  row_height: 'fixed',
  layouts: {
    default: { direction: 'vertical', children: [{ panel: 'a', size: '400px' }, { panel: 'b', size: '400px' }, { panel: 'c', size: '400px' }] },
    md: {
      direction: 'vertical',
      children: [
        { direction: 'horizontal', size: '500px', children: [{ panel: 'a', size: '50%' }, { panel: 'b', size: '50%' }] },
        { panel: 'c', size: '500px' },
      ],
    },
    lg: { direction: 'vertical', children: [{ direction: 'horizontal', size: '1000px', children: [{ panel: 'a', size: '30%' }, { panel: 'b', size: '40%' }, { panel: 'c', size: '30%' }] }] },
    xl: { direction: 'vertical', children: [{ direction: 'horizontal', size: '1000px', children: [{ panel: 'a', size: '25%' }, { panel: 'b', size: '50%' }, { panel: 'c', size: '25%' }] }] },
  },
}

const TILES = {
  a: tile('plain', {}, { medium: 300, expanded: 340 }),
  b: tile('plain', {}, { medium: 300 }),
  c: tile('plain'),
}

function attributes(extra: Record<string, string> = {}): Record<string, string> {
  return {
    'page-id': 'demo_page',
    'page-name': 'demo-page',
    'page-url': '/api/v1/dashboards/pages/demo_page',
    'page-revision': '7',
    'layout': JSON.stringify(LAYOUT),
    'tiles': JSON.stringify(TILES),
    'params': '{}',
    'frame': JSON.stringify({ x: 44, y: 68, padding: 10 }),
    'widths': JSON.stringify({ default: 0, md: 640, lg: 1024, xl: 1440 }),
    ...extra,
  }
}

// Expected classes where the arithmetic is easy to check by hand. A at 390: the one column is 390 px, so the tile is
// 390 - 44 = 346 px wide (class A: medium from 300, expanded from 340). At 1440 the columns are 25%, 50% and 25%.
const SIZE_CLASSES: Record<number, Record<string, string>> = {
  390: { a: 'expanded', b: 'medium', c: 'compact' },
  1440: { a: 'medium', b: 'medium', c: 'compact' },
}

interface Measured {
  breakpoint: string | null
  canvasWidth: number
  frames: Array<{ id: string, x: number, y: number, w: number, h: number, size: string | null, tileSize: string | null }>
}

describe.skipIf(!PLAYWRIGHT)('inspect mode of the board in Chromium', () => {
  let code = ''
  let browser: any
  let page: any

  beforeAll(async () => {
    code = await bundle()
    const require = createRequire(PLAYWRIGHT || import.meta.url)
    const { chromium } = require('@playwright/test')
    // Show the scrollbars, as a real desktop browser does: the board then reserves room for a scrollbar gutter.
    browser = await chromium.launch({ headless: true, ignoreDefaultArgs: ['--hide-scrollbars'] })
    // As wide as the host: a board that escapes its host makes the document scroll sideways, and the test sees it.
    page = await browser.newPage({ viewport: { width: HOST.width, height: 1000 } })
  }, 180_000)

  afterAll(async () => {
    await browser?.close()
  })

  /** Load the bundle into a clean page and add one board in a host of the given size. */
  async function mount(attrs: Record<string, string>, host: { width: number, height: number | 'auto', className?: string } = HOST) {
    // A new window each time: the custom element registry and the counters of the harness start empty.
    await page.goto('about:blank')
    await page.setContent(`<!doctype html><html><head><style>html,body{margin:0}</style></head><body><script>${code.replace(/<\/script/g, '<\\/script')}</script></body></html>`)
    await page.evaluate(({ attrs, host }: { attrs: Record<string, string>, host: { width: number, height: number | 'auto', className?: string } }) => {
      const wrap = document.createElement('div')
      wrap.id = 'host-wrap'
      wrap.style.cssText = `width:${host.width}px;height:${host.height === 'auto' ? 'auto' : `${host.height}px`}`
      if (host.className)
        wrap.className = host.className
      const board = document.createElement('test-board')
      board.style.cssText = 'display:block;width:100%;height:100%'
      for (const [name, value] of Object.entries(attrs))
        board.setAttribute(name, value)
      board.setAttribute('classic-scrollbars', '')
      wrap.append(board)
      document.body.append(wrap)
    }, { attrs, host })
    await page.waitForFunction((count: number) => {
      const frames = document.querySelector('test-board')?.shadowRoot?.querySelectorAll('.frame[data-tile-id]')
      return frames !== undefined && frames.length === count && [...frames].every(frame => !['loading', 'loading-component'].includes(frame.getAttribute('data-frame-status') ?? 'loading'))
    }, 3, { timeout: 15_000 })
    await settled()
  }

  const measure = (): Promise<Measured> => page.evaluate(() => {
    const root = document.querySelector('test-board')!.shadowRoot!
    const canvas = root.querySelector('[data-board-canvas]') as HTMLElement
    const base = canvas.getBoundingClientRect()
    return {
      breakpoint: canvas.getAttribute('data-breakpoint'),
      canvasWidth: base.width,
      frames: [...root.querySelectorAll<HTMLElement>('.frame[data-tile-id]')].map((frame) => {
        const r = frame.getBoundingClientRect()
        return {
          id: frame.dataset.tileId!,
          x: r.x - base.x,
          y: r.y - base.y,
          w: r.width,
          h: r.height,
          size: frame.getAttribute('data-size-class'),
          tileSize: frame.querySelector('test-tile')?.getAttribute('size-class') ?? null,
        }
      }),
    }
  })

  /** Wait until two measures 120 ms apart agree: the layout engine has chosen its tree and the sizes are final. */
  async function settled(): Promise<Measured> {
    let last = JSON.stringify(await measure())
    for (let i = 0; i < 30; i++) {
      await page.waitForTimeout(120)
      const next = JSON.stringify(await measure())
      if (next === last)
        return JSON.parse(next)
      last = next
    }
    throw new Error('The board did not settle')
  }

  const gutter = (): Promise<number> => page.evaluate(() => {
    const probe = document.createElement('div')
    probe.style.cssText = 'position:absolute;width:100px;height:100px;overflow-y:auto;scrollbar-gutter:stable'
    const style = document.createElement('style')
    style.textContent = '.probe::-webkit-scrollbar{width:15px;height:15px}'
    probe.className = 'probe'
    document.body.append(style, probe)
    const room = probe.offsetWidth - probe.clientWidth
    probe.remove()
    style.remove()
    return room
  })

  const inRoot = <T>(fn: (root: ShadowRoot) => T): Promise<T> => page.evaluate(`(${fn.toString()})(document.querySelector('test-board').shadowRoot)`)

  it.each(WIDTHS)('draws the tree, the tile boxes and the size classes of a real board of %i px', async (width) => {
    await mount(attributes({ 'inspect-width': String(width) }))
    const room = await gutter()
    expect(room, 'the browser shows a scrollbar, so the test is not empty').toBeGreaterThan(0)
    const inspected = await measure()
    const probe = await page.evaluate(() => {
      const root = document.querySelector('test-board')!.shadowRoot!
      const host = document.querySelector('test-board')!.getBoundingClientRect()
      const wrapper = root.querySelector<HTMLElement>('.board-inspect')!
      const board = root.querySelector<HTMLElement>('.board')!
      return {
        host: { w: host.width, h: host.height },
        wrapper: { client: wrapper.clientWidth, scroll: wrapper.scrollWidth, height: wrapper.clientHeight, overflowX: getComputedStyle(wrapper).overflowX },
        board: { w: board.getBoundingClientRect().width, h: board.getBoundingClientRect().height, attr: board.getAttribute('data-inspect-width') },
        inspectBarHeight: wrapper.querySelector('[data-inspect-bar]')!.getBoundingClientRect().height,
        page: { scroll: document.documentElement.scrollWidth, client: document.documentElement.clientWidth },
      }
    })

    // A real board whose host is as wide as the request plus the room of its scrollbar.
    await mount(attributes(), { width: width + room, height: HOST.height })
    const real = await measure()
    expect(inspected.canvasWidth).toBeCloseTo(width, 0)
    expect(real.canvasWidth).toBeCloseTo(width, 0)
    expect(inspected.breakpoint).toBe(real.breakpoint)
    expect(inspected.frames.map(frame => frame.id)).toEqual(real.frames.map(frame => frame.id))
    for (const [index, frame] of inspected.frames.entries()) {
      const other = real.frames[index]
      for (const key of ['x', 'y', 'w', 'h'] as const)
        expect(Math.abs(frame[key] - other[key]), `${frame.id} ${key} at ${width}`).toBeLessThanOrEqual(1)
      expect(frame.size).toBe(other.size)
      expect(frame.tileSize).toBe(other.tileSize)
      // Both are real classes: a null on both sides must not pass.
      expect(['compact', 'medium', 'expanded']).toContain(frame.size)
      expect(frame.tileSize).toBe(frame.size)
    }

    // Tile content widths: the frame, its margin of 12 px and its padding of 10 px on each side leave 44 px less.
    if (SIZE_CLASSES[width])
      expect(Object.fromEntries(inspected.frames.map(frame => [frame.id, frame.size]))).toEqual(SIZE_CLASSES[width])

    // The host, the page and the wrapper.
    expect(probe.host).toEqual({ w: HOST.width, h: HOST.height })
    expect(probe.page.scroll, 'the document does not scroll sideways').toBeLessThanOrEqual(probe.page.client)
    expect(probe.wrapper.overflowX).toBe('auto')
    expect(probe.wrapper.client).toBe(HOST.width)
    expect(probe.board.w).toBeCloseTo(width + room, 0)
    expect(probe.board.attr).toBe(String(width))
    // The board scrolls vertically in the space below the inspect bar.
    expect(probe.inspectBarHeight).toBeGreaterThan(0)
    expect(probe.board.h + probe.inspectBarHeight).toBeCloseTo(probe.wrapper.height, 0)
    if (width + room > HOST.width)
      expect(probe.wrapper.scroll).toBeGreaterThan(probe.wrapper.client)
    else
      expect(probe.wrapper.scroll).toBeLessThanOrEqual(probe.wrapper.client)
  }, 60_000)

  // The capture tool (frontend/applications/dashboard-page/src/capture.ts) draws the wrapper of a board that sits in a
  // container with no height. The wrapper must then be as tall as the inspect bar and the whole board, or the image
  // shows the bar only. This test measures the box that the tool hands to the renderer.
  it.each([1440, 390])('makes the wrapper as tall as the bar and the whole board in a host with no height at %i px', async (width) => {
    await mount(attributes({ 'inspect-width': String(width) }), { width: width + 40, height: 'auto' })
    const size = await page.evaluate(() => {
      const root = document.querySelector('test-board')!.shadowRoot!
      const wrapper = root.querySelector<HTMLElement>('[data-inspect-shell]')!
      const board = root.querySelector<HTMLElement>('.board')!
      const bar = root.querySelector<HTMLElement>('[data-inspect-bar]')!
      const canvas = root.querySelector<HTMLElement>('[data-board-canvas]')!
      return {
        wrapper: wrapper.getBoundingClientRect().height,
        board: board.getBoundingClientRect().height,
        boardContent: board.scrollHeight,
        bar: bar.getBoundingClientRect().height,
        canvas: canvas.getBoundingClientRect().height,
        frames: root.querySelectorAll('.frame[data-tile-id]').length,
      }
    })
    expect(size.frames).toBe(3)
    expect(size.canvas, 'the board has tall tiles').toBeGreaterThan(600)
    // The board shows its whole content: no scrolling inside it, and it is at least as tall as its canvas.
    expect(size.board).toBeGreaterThanOrEqual(size.canvas)
    expect(size.board).toBeGreaterThanOrEqual(size.boardContent - 1)
    expect(size.wrapper).toBeGreaterThanOrEqual(size.bar + size.canvas)
    expect(size.wrapper).toBeCloseTo(size.bar + size.board, 0)
  }, 60_000)

  it('uses the whole height of the host when the host has one', async () => {
    await mount(attributes({ 'inspect-width': '1440' }), { width: 1480, height: 500 })
    const size = await page.evaluate(() => {
      const root = document.querySelector('test-board')!.shadowRoot!
      return { wrapper: root.querySelector<HTMLElement>('[data-inspect-shell]')!.getBoundingClientRect().height, board: root.querySelector<HTMLElement>('.board')!.getBoundingClientRect().height, bar: root.querySelector<HTMLElement>('[data-inspect-bar]')!.getBoundingClientRect().height }
    })
    expect(size.wrapper).toBe(500)
    expect(size.board + size.bar).toBeCloseTo(500, 0)
  }, 60_000)

  it('uses the other trees at the widths that the layout names', async () => {
    const seen: Record<number, string | null> = {}
    for (const width of [1440, 1280, 768, 390]) {
      await mount(attributes({ 'inspect-width': String(width) }))
      seen[width] = (await measure()).breakpoint
    }
    expect(seen).toEqual({ 1440: 'xl', 1280: 'lg', 768: 'md', 390: 'default' })
  }, 60_000)

  it('adds no room for a scrollbar when the browser shows none', async () => {
    // Overlay scrollbars, and headless Chromium with its default flags, take no room: the board is as wide as the request.
    const { chromium } = createRequire(PLAYWRIGHT || import.meta.url)('@playwright/test')
    const quiet = await chromium.launch({ headless: true })
    try {
      const overlay = await quiet.newPage({ viewport: { width: 1700, height: 1000 } })
      await overlay.setContent(`<!doctype html><html><body style="margin:0"><script>${code.replace(/<\/script/g, '<\\/script')}</script></body></html>`)
      await overlay.evaluate((attrs: Record<string, string>) => {
        const board = document.createElement('test-board')
        board.style.cssText = 'display:block;width:900px;height:700px'
        for (const [name, value] of Object.entries(attrs))
          board.setAttribute(name, value)
        document.body.append(board)
      }, attributes({ 'inspect-width': '1440' }))
      await overlay.waitForFunction(() => document.querySelector('test-board')?.shadowRoot?.querySelectorAll('.frame[data-tile-id]').length === 3)
      await overlay.waitForTimeout(600)
      expect(await overlay.evaluate(() => {
        const root = document.querySelector('test-board')!.shadowRoot!
        const canvas = root.querySelector('[data-board-canvas]')!
        return { canvas: canvas.getBoundingClientRect().width, board: root.querySelector('.board')!.getBoundingClientRect().width, breakpoint: canvas.getAttribute('data-breakpoint') }
      })).toEqual({ canvas: 1440, board: 1440, breakpoint: 'xl' })
    }
    finally {
      await quiet.close()
    }
  }, 60_000)

  it('opens the pop-up of a tile at its tile in a wrapper that is scrolled sideways', async () => {
    await mount(attributes({ 'inspect-width': '1440', 'footer': 'quiet' }))
    await page.evaluate(() => {
      document.querySelector('test-board')!.shadowRoot!.querySelector<HTMLElement>('.board-inspect')!.scrollLeft = 400
    })
    expect(await inRoot(root => root.querySelector<HTMLElement>('.board-inspect')!.scrollLeft)).toBe(400)
    const popup = await page.evaluate(async () => {
      const root = document.querySelector('test-board')!.shadowRoot!
      const frame = root.querySelector<HTMLElement>('.frame[data-tile-id="b"]')!
      const button = frame.querySelector<HTMLElement>('[data-tile-refresh]')!
      button.focus()
      await new Promise(done => setTimeout(done, 300))
      // Every tile with a quiet footer has its own tooltip in the layer: take the one that the button describes.
      const tip = root.getElementById(button.getAttribute('aria-describedby')!)!
      const t = tip.getBoundingClientRect()
      const b = button.getBoundingClientRect()
      const wrapper = root.querySelector<HTMLElement>('.board-inspect')!.getBoundingClientRect()
      return { open: tip.matches(':popover-open'), right: t.right - b.right, bottom: t.bottom - (b.top - 4), insideWrapper: t.left >= wrapper.left && t.right <= wrapper.right, buttonInside: b.left >= wrapper.left && b.right <= wrapper.right }
    })
    expect(popup.buttonInside, 'the tile that the test uses is in view').toBe(true)
    expect(popup.open).toBe(true)
    expect(Math.abs(popup.right)).toBeLessThanOrEqual(2)
    expect(Math.abs(popup.bottom)).toBeLessThanOrEqual(2)
    expect(popup.insideWrapper).toBe(true)
  }, 60_000)

  it('keeps the markup of today without the attribute, and with a width outside 364 to 3840', async () => {
    const outer = () => inRoot(root => root.querySelector('.board')!.outerHTML.replace(/request-id="[^"]*"/g, '').replace(/\sid="[^"]*"/g, ''))
    await mount(attributes())
    const today = await outer()
    const shape = await inRoot(root => ({
      shell: root.querySelector('.board-inspect') !== null,
      rootChild: root.querySelector('style + div')!.firstElementChild!.className,
      attrs: ['data-inspect-width', 'data-cut-tiles', 'data-page-revision'].filter(name => root.querySelector('.board')!.hasAttribute(name)),
      bar: root.querySelector('[data-inspect-bar]') !== null,
      style: root.querySelector('.board')!.getAttribute('style'),
      canvasParent: root.querySelector('[data-board-canvas]')!.parentElement!.className,
    }))
    expect(shape).toEqual({ shell: false, rootChild: 'board', attrs: [], bar: false, style: shape.style, canvasParent: 'board' })
    expect(shape.style).not.toMatch(/width/)
    for (const value of ['363', '3841', '0', '-768', '768.5', '768px', '1e3', 'abc', '', ' ', '99999']) {
      await mount(attributes({ 'inspect-width': value }))
      expect(await outer(), `inspect-width="${value}"`).toBe(today)
      expect(await inRoot(root => root.querySelector('.board-inspect') === null), `inspect-width="${value}"`).toBe(true)
    }
    // The limits themselves are accepted.
    for (const value of ['364', '3840']) {
      await mount(attributes({ 'inspect-width': value }))
      expect(await inRoot(root => root.querySelector('.board-inspect') !== null), `inspect-width="${value}"`).toBe(true)
    }
  }, 120_000)

  it('keeps the selections at the top of the board while the board scrolls up and down and the wrapper scrolls sideways', async () => {
    const params = { region: { type: 'select', label: 'Region', default: null, from_path: 0 } }
    await mount(attributes({ 'inspect-width': '1440', 'params': JSON.stringify(params), 'sub-path': '/emea' }))
    const state = await page.evaluate(async () => {
      const root = document.querySelector('test-board')!.shadowRoot!
      const wrapper = root.querySelector<HTMLElement>('.board-inspect')!
      const board = root.querySelector<HTMLElement>('.board')!
      const bar = root.querySelector<HTMLElement>('.selections')!
      const canvas = root.querySelector<HTMLElement>('[data-board-canvas]')!
      const before = { bar: bar.getBoundingClientRect().top - board.getBoundingClientRect().top, canvas: canvas.getBoundingClientRect().top }
      board.scrollTop = 250
      wrapper.scrollLeft = 300
      await new Promise(done => setTimeout(done, 200))
      return {
        found: bar !== null,
        scrolls: { boardTop: board.scrollTop, wrapperTop: wrapper.scrollTop, wrapperLeft: wrapper.scrollLeft },
        barOffset: bar.getBoundingClientRect().top - board.getBoundingClientRect().top,
        barLeft: bar.getBoundingClientRect().left - board.getBoundingClientRect().left,
        canvasMoved: before.canvas - canvas.getBoundingClientRect().top,
        before: before.bar,
        sticky: getComputedStyle(bar).position,
        chip: bar.textContent,
      }
    })
    expect(state.sticky).toBe('sticky')
    expect(state.chip).toContain('emea')
    expect(state.scrolls).toEqual({ boardTop: 250, wrapperTop: 0, wrapperLeft: 300 })
    // The selections start below the header and stick to the top of the board after scrolling.
    expect(state.before).toBeGreaterThan(0)
    expect(Math.abs(state.barOffset)).toBeLessThanOrEqual(1)
    expect(Math.abs(state.barLeft)).toBeLessThanOrEqual(1)
    expect(state.canvasMoved).toBeGreaterThanOrEqual(249)
  }, 60_000)

  describe('the inspect bar', () => {
    const bar = () => inRoot(root => ({
      text: root.querySelector('[data-inspect-text]')?.textContent?.trim() ?? null,
      cut: root.querySelector('[data-inspect-cut]')?.textContent?.trim() ?? null,
      board: Object.fromEntries(['data-inspect-width', 'data-page-revision', 'data-cut-tiles'].map(name => [name, root.querySelector('.board')!.getAttribute(name)])),
    }))

    it('names the page, the revision, the width and the theme, and carries them as attributes', async () => {
      await page.emulateMedia({ colorScheme: 'light' })
      await mount(attributes({ 'inspect-width': '768' }))
      expect(await bar()).toEqual({ text: 'Inspect: demo_page, revision 7, 768 px, light', cut: null, board: { 'data-inspect-width': '768', 'data-page-revision': '7', 'data-cut-tiles': '' } })
      await page.emulateMedia({ colorScheme: 'dark' })
      await mount(attributes({ 'inspect-width': '768' }))
      expect((await bar()).text).toBe('Inspect: demo_page, revision 7, 768 px, dark')
      // A theme that the host forces wins over the colour scheme of the system.
      await page.emulateMedia({ colorScheme: 'light' })
      await mount(attributes({ 'inspect-width': '390' }), { ...HOST, className: 'w-theme-dark' })
      expect((await bar()).text).toBe('Inspect: demo_page, revision 7, 390 px, dark')
      await mount(attributes({ 'inspect-width': '390', 'page-revision': '' }))
      expect((await bar()).text).toBe('Inspect: demo_page, revision unknown, 390 px, light')
    }, 60_000)

    it('lists a tile with cut text in the bar and in data-cut-tiles, and does not list a chart that scrolls sideways by design', async () => {
      const tiles = { a: tile('plain'), b: tile('cut', { cut: 34 }), c: tile('scroll') }
      await mount(attributes({ 'inspect-width': '768', 'tiles': JSON.stringify(tiles) }))
      await page.waitForFunction(() => document.querySelector('test-board')!.shadowRoot!.querySelector('.board')!.getAttribute('data-cut-tiles') === 'b', undefined, { timeout: 8000 })
      expect((await bar()).cut).toBe('cut text: b (34 px)')
      // The sideways chart is cut by design: its viewport holds more than it shows, and it is not listed.
      expect(await page.evaluate(() => {
        const viewport = document.querySelector('test-board')!.shadowRoot!.querySelector('[data-tile-id="c"] test-tile')!.shadowRoot!.querySelector<HTMLElement>('.dash-chart__viewport--scrolls')!
        return viewport.scrollWidth - viewport.clientWidth
      })).toBeGreaterThan(1000)
      // A tile that the frame cuts below its own content is found too, and so is a second tile.
      const more = { a: tile('cut', { cut: 20 }), b: tile('cut', { cut: 71 }), c: tile('plain') }
      await mount(attributes({ 'inspect-width': '768', 'tiles': JSON.stringify(more) }))
      await page.waitForFunction(() => document.querySelector('test-board')!.shadowRoot!.querySelector('.board')!.getAttribute('data-cut-tiles') === 'a b', undefined, { timeout: 8000 })
      expect((await bar()).cut).toBe('cut text: a (20 px), b (71 px)')
    }, 60_000)

    it('measures focal values and full-width single rows on desktop', async () => {
      const panel = (id: string, size = '300px') => ({ panel: id, size })
      const stack = { direction: 'vertical', children: [panel('a'), panel('b'), panel('c')] }
      const rail = {
        direction: 'vertical',
        children: [{
          direction: 'horizontal', size: '600px', children: [
            { direction: 'vertical', size: '292px', children: [panel('a'), panel('b')] },
            panel('c', '1fr'),
          ],
        }],
      }
      const kpi = (focal: number) => ({ ...tile('kpi', { focal }), tile: 'kpi' })
      const table = { ...tile('plain'), tile: 'table' }
      const time = { ...tile('time'), tile: 'chart.echarts', fields: { x: 'bucket' } }
      const stats = { ...tile('plain'), tile: 'stats' }
      const cases = [
        { tree: stack, tiles: { a: kpi(30), b: kpi(30), c: kpi(30) }, focal: 30, singles: 3 },
        { tree: rail, tiles: { a: kpi(112), b: tile('plain'), c: time }, focal: 112, singles: 0 },
        { tree: stack, tiles: { a: table, b: time, c: stats }, focal: 0, singles: 0 },
      ]
      for (const { tree, tiles, focal, singles } of cases) {
        await mount(attributes({
          'inspect-width': '1440', 'tiles': JSON.stringify(tiles), 'layout': JSON.stringify({ row_height: 'fixed', layouts: { default: tree } }),
        }))
        await page.waitForFunction(({ focal, singles }: { focal: number, singles: number }) => {
          const board = document.querySelector('test-board')!.shadowRoot!.querySelector('.board')!
          return board.getAttribute('data-focal-px') === String(focal)
            && board.getAttribute('data-single-rows') === String(singles)
        }, { focal, singles }, { timeout: 8000 })
        if (focal)
          expect(await inRoot(root => root.querySelector('.board')!.getAttribute('data-focal-tile'))).toBe('a')
      }
    }, 60_000)

    it('measures repeated figures and the board height on desktop', async () => {
      const panel = (id: string) => ({ panel: id, size: '300px' })
      const kpi = { ...tile('kpi', { focal: 30 }), tile: 'kpi' }
      await mount(attributes({
        'inspect-width': '1440',
        'tiles': JSON.stringify({ a: kpi, b: tile('plain'), c: kpi }),
        'layout': JSON.stringify({ row_height: 'fixed', layouts: { default: { direction: 'vertical', children: [panel('a'), panel('b'), panel('c')] } } }),
      }))
      await page.waitForFunction(() => {
        const board = document.querySelector('test-board')!.shadowRoot!.querySelector('.board')!
        return board.getAttribute('data-repeated-figures')?.includes('38%')
      }, undefined, { timeout: 8000 })
      const read = await inRoot(root => ({
        figures: root.querySelector('.board')!.getAttribute('data-repeated-figures'),
        height: Number(root.querySelector('.board')!.getAttribute('data-board-px')),
      }))
      expect(JSON.parse(read.figures ?? '[]')).toEqual([{ figure: '38%', tile: 'a', other_tile: 'c' }])
      expect(read.height).toBeGreaterThanOrEqual(900)
      expect(read.height).toBeLessThan(1000)
    }, 60_000)

    it('reports content and frame heights for a KPI, cut text and a chart', async () => {
      const tiles = {
        a: { ...tile('plain'), tile: 'kpi' },
        b: { ...tile('cut', { cut: 144 }), tile: 'text' },
        c: { ...tile('plain'), tile: 'chart.echarts' },
      }
      const layout = { row_height: 'fixed', layouts: { default: { direction: 'vertical', children: [{ panel: 'a', size: '700px' }, { panel: 'b', size: '140px' }, { panel: 'c', size: '400px' }] } } }
      await mount(attributes({ 'inspect-width': '768', 'tiles': JSON.stringify(tiles), 'layout': JSON.stringify(layout) }))
      await page.waitForFunction(() => {
        const board = document.querySelector('test-board')!.shadowRoot!.querySelector('.board')!
        return JSON.parse(board.getAttribute('data-panel-measurements') ?? '[]').length === 3
      }, undefined, { timeout: 8000 })
      const state = await inRoot((root) => {
        const board = root.querySelector('.board')!
        return {
          sizes: JSON.parse(board.getAttribute('data-panel-measurements')!),
          frames: [...board.querySelectorAll('.frame[data-tile-id]')].map(frame => Math.round(frame.getBoundingClientRect().height)),
        }
      })
      expect(state.sizes).toMatchObject([
        { tile: 'a', content_px: 40, frame_px: state.frames[0] },
        { tile: 'b', content_px: 204, frame_px: state.frames[1] },
        { tile: 'c', content_px: null, frame_px: state.frames[2] },
      ])
      expect(state.frames[1]).toBeLessThan(204)
    }, 60_000)

    it('reports measured empty space in the inspect bar and on the board', async () => {
      const tiles = { a: tile('plain'), b: { ...tile('plain'), tile: 'chart.echarts' }, c: tile('full') }
      const layout = { row_height: 'fixed', layouts: { default: { direction: 'vertical', children: [{ panel: 'a', size: '700px' }, { panel: 'b', size: '700px' }, { panel: 'c', size: '700px' }] } } }
      await mount(attributes({ 'inspect-width': '768', 'tiles': JSON.stringify(tiles), 'layout': JSON.stringify(layout) }))
      await page.waitForFunction(() => {
        const board = document.querySelector('test-board')!.shadowRoot!.querySelector('.board')!
        return JSON.parse(board.getAttribute('data-empty-tiles') ?? '[]').some((item: { tile: string }) => item.tile === 'a')
      }, undefined, { timeout: 8000 })
      const state = await inRoot((root) => {
        const board = root.querySelector('.board')!
        const frame = board.querySelector('[data-tile-id="a"]')!
        const height = frame.getBoundingClientRect().height
        const body = frame.querySelector('.frame__tile')!.getBoundingClientRect().height
        return {
          body,
          findings: JSON.parse(board.getAttribute('data-empty-tiles')!),
          text: root.querySelector('[data-inspect-empty]')?.textContent?.trim(),
          height,
        }
      })
      const empty = state.body - 40
      expect(state.findings).toEqual([{ tile: 'a', empty_px: Math.round(empty), empty_share: empty / state.height }])
      expect(state.text).toBe(`Empty: a ${Math.round(empty)} px`)
    }, 60_000)

    it('reports CSS-hidden tiles and header controls in the board data and inspect bar', async () => {
      const layout = { row_height: 'fixed', layouts: { default: { direction: 'vertical', children: [{ panel: 'a', size: '300px' }, { panel: 'b', size: '300px' }] } } }
      await mount(attributes({
        'inspect-width': '768',
        'layout': JSON.stringify(layout),
        'header': JSON.stringify({ controls: ['c'] }),
        'page-css': '.board [data-tile-id="c"] { opacity: 0.04 } .board [data-tile-id="a"] { transform: translateX(-2000px) }',
      }), { ...HOST, height: 1000 })
      const expected = [
        { tile: 'c', target: 'control', reason: 'transparent' },
        { tile: 'a', target: 'tile', reason: 'outside_board' },
      ]
      await page.waitForFunction(
        (value: string) => document.querySelector('test-board')!.shadowRoot!.querySelector('.board')!.getAttribute('data-hidden-tiles') === value,
        JSON.stringify(expected),
        { timeout: 8000 },
      )
      expect(await inRoot(root => root.querySelector('[data-inspect-hidden]')?.textContent?.trim()))
        .toBe('Hidden: c (control, transparent), a (tile, outside_board)')
    }, 60_000)

    it('reports only the first column when the board moves left of the host', async () => {
      const layout = {
        row_height: 'fixed',
        layouts: {
          default: {
            direction: 'vertical',
            children: [
              { direction: 'horizontal', size: '300px', children: [{ panel: 'a', size: '50%' }, { panel: 'b', size: '50%' }] },
              { panel: 'c', size: '200px' },
            ],
          },
        },
      }
      await mount(attributes({
        'inspect-width': '768',
        'layout': JSON.stringify(layout),
        'page-css': '.board[data-page-name] { left: -400px }',
      }))
      await page.waitForFunction(
        (value: string) => document.querySelector('test-board')!.shadowRoot!.querySelector('.board')!.getAttribute('data-hidden-tiles') === value,
        JSON.stringify([{ tile: 'a', target: 'tile', reason: 'outside_board' }]),
        { timeout: 8000 },
      )
    }, 60_000)

    it.each([
      ['.board[data-page-name] { left: -10000px }', ['a', 'b', 'c'], 'outside_board'],
      ['.board [data-tile-id="a"] { clip-path: inset(50%) }', ['a'], 'zero_size'],
      ['.board [data-wippy-panel-mount]:has(.frame[data-tile-id="a"]) { min-width: 0; max-width: 0; overflow: clip }', ['a'], 'zero_size'],
    ] as const)('reports unreachable tiles under %s and respects restored control visibility', async (css, tiles, reason) => {
      const layout = { row_height: 'fixed', layouts: { default: { direction: 'vertical', children: [{ panel: 'a', size: '300px' }, { panel: 'b', size: '300px' }] } } }
      await mount(attributes({
        'inspect-width': '768',
        'layout': JSON.stringify(layout),
        'header': JSON.stringify({ controls: ['c'] }),
        'page-css': `${css} .board [data-header-controls] { visibility: hidden } .board [data-tile-id="c"] { visibility: visible }`,
      }), { ...HOST, height: 1000 })
      const expected = [...tiles].sort()
      await page.waitForFunction(({ expected, reason }: { expected: string[], reason: string }) => {
        const board = document.querySelector('test-board')?.shadowRoot?.querySelector('.board')
        const findings = JSON.parse(board?.getAttribute('data-hidden-tiles') ?? '[]') as { tile: string, reason: string }[]
        return findings.every(finding => finding.reason === reason)
          && JSON.stringify(findings.map(finding => finding.tile).sort()) === JSON.stringify(expected)
      }, { expected, reason }, { timeout: 8000 })
    }, 60_000)

    it.each([1440, 390])('measures all 20 table rows, reports three hidden rows and finds sparse KPI bands at %d px', async (width) => {
      const layout = {
        row_height: 'fixed',
        layouts: {
          default: {
            direction: 'vertical',
            children: [{ panel: 'a', size: '500px' }, { panel: 'b', size: '250px' }, { panel: 'c', size: '250px' }],
          },
          xl: {
            direction: 'vertical',
            children: [
              { panel: 'a', size: '500px' },
              { direction: 'horizontal', size: '250px', children: [{ panel: 'b', size: '50%' }, { panel: 'c', size: '50%' }] },
            ],
          },
        },
      }
      await mount(attributes({
        'layout': JSON.stringify(layout),
        'inspect-width': String(width),
        'tiles': JSON.stringify({
          a: { ...tile('table'), tile: 'table' },
          b: { ...tile('bare-kpi'), tile: 'kpi' },
          c: { ...tile('bare-kpi'), tile: 'kpi' },
        }),
      }))
      const expected = [{ tile: 'a', target: 'table_rows', reason: 'inner_scroll', count: 3 }]
      await page.waitForFunction(
        (value: string) => document.querySelector('test-board')!.shadowRoot!.querySelector('.board')!.getAttribute('data-hidden-tiles') === value,
        JSON.stringify(expected),
        { timeout: 8000 },
      )
      expect(await inRoot(root => root.querySelector('[data-inspect-hidden]')?.textContent?.trim()))
        .toBe('Hidden: a (3 rows require scrolling)')
      const table = await inRoot((root) => {
        const board = root.querySelector('.board')
        const scroller = board?.querySelector('[data-tile-id="a"] test-tile')?.shadowRoot?.querySelector('.dash-table')
        const measurements = board?.getAttribute('data-panel-measurements')
        if (!scroller || !measurements)
          throw new Error('Missing table scroller or panel measurements')
        const panels = JSON.parse(measurements)
        return { full: scroller.scrollHeight, visible: scroller.clientHeight, measurement: panels.find((panel: { tile: string }) => panel.tile === 'a') }
      })
      expect(table.full).toBeGreaterThan(table.visible)
      expect(table.measurement).toMatchObject({ content_px: table.full, visible_rows_px: 340 })
      const bands = await inRoot(root => JSON.parse(root.querySelector('.board')!.getAttribute('data-band-findings')!))
      expect(bands).toContainEqual({ tile: 'a', rule: 'constant_column', column: 2 })
      expect(bands).toContainEqual({ tile: 'b', rule: 'lone_numbers', percent: expect.any(Number), tiles: width === 1440 ? ['b', 'c'] : ['b'] })
    }, 60_000)

    it.each([1440, 390])('reports horizontal chart scrolling only at desktop widths (%d px)', async (width) => {
      await mount(attributes({
        'inspect-width': String(width),
        'tiles': JSON.stringify({ a: { ...tile('scroll'), tile: 'chart.echarts' }, b: tile('plain'), c: tile('plain') }),
      }))
      await page.waitForFunction((desktop: boolean) => {
        const board = document.querySelector('test-board')?.shadowRoot?.querySelector('.board')
        const viewport = board?.querySelector('[data-tile-id="a"] test-tile')?.shadowRoot?.querySelector('.dash-chart__viewport')
        return !!viewport && viewport.scrollWidth > viewport.clientWidth + 2
          && Number(board?.getAttribute('data-board-px')) > 0
          && (!desktop || !!board?.getAttribute('data-band-findings')?.includes('chart_scroll_desktop'))
      }, width >= 1000, { timeout: 8000 })
      const state = await inRoot(root => ({
        findings: JSON.parse(root.querySelector('.board')?.getAttribute('data-band-findings') ?? '[]'),
        message: root.querySelector('[data-inspect-chart-scroll]')?.textContent,
      }))
      const findings = state.findings.filter((finding: { rule: string }) => finding.rule === 'chart_scroll_desktop')
      expect(findings).toEqual(width === 1440 ? [{ tile: 'a', rule: 'chart_scroll_desktop' }] : [])
      expect(state.message).toBe(width === 1440 ? 'Chart a needs horizontal scrolling at 1440 px' : undefined)
    }, 60_000)

    it.each([112, 64])('measures a seven-digit KPI value in 248 px at %d px', async (size) => {
      const expected = size === 112 ? [{ tile: 'a', rule: 'wrapped_figure', value: '1240000', narrower: true }] : []
      await mount(attributes({
        'inspect-width': '1440',
        'tiles': JSON.stringify({ a: { ...tile('large-kpi', { focal: size }), tile: 'kpi' }, b: tile('plain'), c: tile('plain') }),
      }))
      await page.waitForFunction((focal: number) => {
        const board = document.querySelector('test-board')?.shadowRoot?.querySelector('.board')
        return board?.getAttribute('data-focal-px') === String(focal)
      }, size, { timeout: 8000 })
      const state = await inRoot((root) => {
        const board = root.querySelector('.board')
        const value = board?.querySelector('[data-tile-id="a"] test-tile')?.shadowRoot?.querySelector('.dash-kpi__value')
        return {
          width: value?.getBoundingClientRect().width,
          bands: JSON.parse(board?.getAttribute('data-band-findings') ?? '[]'),
          message: root.querySelector('[data-inspect-wrapped-figure]')?.textContent,
        }
      })
      expect(state.width).toBe(248)
      expect(state.bands).toEqual(expected)
      expect(state.message).toBe(size === 112 ? 'Wrapped figure in a at 1440 px: 1240000' : undefined)
    }, 60_000)

    it('counts clipping by the frame, a line that ends in an ellipsis, and vertical clipping in a chart that scrolls sideways', async () => {
      const waitFor = (ids: string) => page.waitForFunction((expected: string) => document.querySelector('test-board')!.shadowRoot!.querySelector('.board')!.getAttribute('data-cut-tiles') === expected, ids, { timeout: 8000 })
      // A tile that reports an error with a message longer than its frame: the state panel is clipped by the frame, not by the tile.
      await mount(attributes({ 'inspect-width': '768', 'tiles': JSON.stringify({ a: tile('plain'), b: tile('error'), c: tile('plain') }) }))
      await waitFor('b')
      expect((await bar()).cut).toMatch(/^cut text: b \(\d+ px\)$/)
      // The tile element itself holds no cut content here: the cut lies between the frame and the tile.
      expect(await page.evaluate(() => {
        const tileBox = document.querySelector('test-board')!.shadowRoot!.querySelector<HTMLElement>('[data-tile-id="b"] .frame__tile')!
        return tileBox.scrollHeight - tileBox.clientHeight
      })).toBeLessThanOrEqual(1)

      await mount(attributes({ 'inspect-width': '768', 'tiles': JSON.stringify({ a: tile('plain'), b: tile('ellipsis'), c: tile('plain') }) }))
      await waitFor('b')
      expect((await bar()).cut).toMatch(/^cut text: b \(\d+ px, ellipsis\)$/)

      // The viewport scrolls sideways by design, but its content is 40 px too tall: the vertical cut counts.
      await mount(attributes({ 'inspect-width': '768', 'tiles': JSON.stringify({ a: tile('plain'), b: tile('scroll-tall'), c: tile('scroll') }) }))
      await waitFor('b')
      expect((await bar()).cut).toBe('cut text: b (40 px)')
    }, 60_000)

    it('does not count text that is hidden for the eye, or content that a viewer can scroll to, and counts the tile\'s own scroll box', async () => {
      const waitFor = (ids: string) => page.waitForFunction((expected: string) => document.querySelector('test-board')!.shadowRoot!.querySelector('.board')!.getAttribute('data-cut-tiles') === expected, ids, { timeout: 8000 })
      // Text for screen readers (a 1 px box with overflow hidden) and a scroll box inside the tile's own scroll box.
      const quiet = { a: tile('sr-only'), b: tile('nested-scroll'), c: tile('plain') }
      await mount(attributes({ 'inspect-width': '768', 'tiles': JSON.stringify(quiet) }))
      // The scan runs every 500 ms: wait for several rounds, then look.
      await page.waitForTimeout(1600)
      expect((await bar()).board['data-cut-tiles']).toBe('')
      expect((await bar()).cut).toBeNull()
      // The test is not empty: both tiles do hold content past their boxes.
      expect(await page.evaluate(() => {
        const read = (id: string) => {
          const tileRoot = document.querySelector('test-board')!.shadowRoot!.querySelector(`[data-tile-id="${id}"] test-tile`)!.shadowRoot!
          return [...tileRoot.querySelectorAll<HTMLElement>('*')].map(el => el.scrollHeight - el.clientHeight).filter(extra => extra > 2).length
        }
        return { a: read('a'), b: read('b') }
      })).toEqual({ a: 1, b: 1 })
      // The tile's own scroll box, with content that is 34 px too tall: its scrollbar is not in a screenshot.
      await mount(attributes({ 'inspect-width': '768', 'tiles': JSON.stringify({ a: tile('plain'), b: tile('root-scroll'), c: tile('plain') }) }))
      await waitFor('b')
      expect((await bar()).cut).toBe('cut text: b (34 px)')
    }, 60_000)

    it('measures nothing while inspect mode is off, and stops when the viewer leaves the mode', async () => {
      const tiles = { a: tile('plain'), b: tile('cut', { cut: 34 }), c: tile('plain') }
      const calls = () => page.evaluate(() => ({ ...(window as unknown as { __inspectCalls: Record<string, number> }).__inspectCalls }))
      await mount(attributes({ tiles: JSON.stringify(tiles) }))
      await page.waitForTimeout(1500)
      // The counting module is loaded and sees no call: a scan that ran now would show here.
      expect(await calls()).toEqual({ measure: 0, theme: 0 })
      expect((await bar()).board).toEqual({ 'data-inspect-width': null, 'data-page-revision': null, 'data-cut-tiles': null })

      // With the mode on the counter rises, so the spy works. After the mode ends it stands still.
      await mount(attributes({ 'inspect-width': '768', tiles: JSON.stringify(tiles) }))
      await page.waitForTimeout(1200)
            expect((await calls()).measure).toBeGreaterThan(1)
      await page.evaluate(() => document.querySelector('test-board')!.removeAttribute('inspect-width'))
      await page.waitForFunction(() => document.querySelector('test-board')!.shadowRoot!.querySelector('.board-inspect') === null)
      const after = await calls()
      await page.waitForTimeout(1300)
      expect(await calls()).toEqual(after)
    }, 60_000)

    it('says that the page could not be read again, and then names no revision', async () => {
      await mount(attributes({ 'inspect-width': '768', 'inspect-error': 'The page could not be loaded again. The board may show an old revision.' }))
      expect((await bar()).text).toBe('Inspect: demo_page, revision unknown, 768 px, light')
      expect(await inRoot(root => root.querySelector('[data-inspect-error]')?.textContent)).toMatch(/could not be loaded again/)
      expect((await bar()).board['data-page-revision']).toBe('unknown')
    }, 60_000)

    it('leaves the mode with the control: the event goes to the page, and without a handler the board ends the mode itself', async () => {
      await mount(attributes({ 'inspect-width': '768' }))
      await page.evaluate(() => {
        (window as any).exits = 0
        document.querySelector('test-board')!.addEventListener('inspect-exit', (event) => {
          (window as any).exits++
          event.preventDefault()
        })
      })
      await page.evaluate(() => document.querySelector('test-board')!.shadowRoot!.querySelector<HTMLElement>('[data-inspect-leave]')!.click())
      expect(await page.evaluate(() => (window as any).exits)).toBe(1)
      // The page app owns the route, so a handled event leaves the attribute to it.
      expect(await page.evaluate(() => document.querySelector('test-board')!.getAttribute('inspect-width'))).toBe('768')
      await mount(attributes({ 'inspect-width': '768' }))
      await page.evaluate(() => document.querySelector('test-board')!.shadowRoot!.querySelector<HTMLElement>('[data-inspect-leave]')!.click())
      await page.waitForFunction(() => document.querySelector('test-board')!.shadowRoot!.querySelector('.board-inspect') === null)
      expect(await page.evaluate(() => document.querySelector('test-board')!.hasAttribute('inspect-width'))).toBe(false)
      expect(await inRoot(root => root.querySelector('.board')!.hasAttribute('data-inspect-width'))).toBe(false)
    }, 60_000)
  })
})
