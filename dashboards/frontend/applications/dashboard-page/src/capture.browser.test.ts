// SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
import { mkdirSync, writeFileSync } from 'node:fs'
import { createRequire } from 'node:module'
import { join, resolve } from 'node:path'
import { build } from 'vite'
import { afterAll, beforeAll, describe, expect, it } from 'vitest'

// Chromium check of the page capture (task T285). A board with no ground of its own sits on a page background, and
// the capture must paint the JPEG with the background that the viewer sees, not with black. The test bundles the real
// capture.ts and the real modern-screenshot library, and replaces only the Host proxy package. The checks need
// Chromium, so they run when DASHBOARDS_PLAYWRIGHT_PACKAGE is set, like the other browser tests.
// DASHBOARDS_CAPTURE_IMAGES=<folder> also saves each image there, and DASHBOARDS_CAPTURE_IMAGE_PREFIX names its set.

const PLAYWRIGHT = process.env.DASHBOARDS_PLAYWRIGHT_PACKAGE
const IMAGES = process.env.DASHBOARDS_CAPTURE_IMAGES
const PREFIX = process.env.DASHBOARDS_CAPTURE_IMAGE_PREFIX || 'image'

// Theme surface colours below the theme class, as the Host theme sets --p-content-background.
const SURFACE = { light: [238, 242, 247], dark: [27, 34, 48] } as const

async function bundle(): Promise<string> {
  const result = await build({
    configFile: false,
    logLevel: 'silent',
    root: process.cwd(),
    resolve: { alias: [{ find: '@wippy-fe/proxy', replacement: resolve('src/capture.stubs.ts') }] },
    define: { 'process.env.NODE_ENV': '"production"' },
    build: {
      write: false,
      minify: false,
      target: 'esnext',
      lib: { entry: resolve('src/capture.harness.ts'), formats: ['iife'], name: 'CaptureHarnessBundle', fileName: () => 'harness.js' },
      rollupOptions: { output: { inlineDynamicImports: true } },
    },
  })
  const output = (Array.isArray(result) ? result[0] : result as { output: Array<{ type: string, code?: string }> }).output
  const chunk = output.find(item => item.type === 'chunk') as { code: string } | undefined
  if (!chunk)
    throw new Error('The harness bundle has no chunk')
  return chunk.code
}

interface Scenario {
  name: string
  /** The page theme: the class of the board when the capture starts. */
  page: 'light' | 'dark'
  /** The theme that the capture asks for. */
  theme: 'light' | 'dark'
  /** The background of the page behind the board (any CSS colour), or none (a transparent document, as in an iframe). */
  ground?: string
  /** A background on the element that holds the board, between the board and the page. */
  wrap?: string
  /** Puts the holder in the slot of an element that has an opaque shadow wrapper. */
  slotted?: boolean
  /** The browser prefers the dark theme. */
  darkBrowser?: boolean
  /** The board is in the shadow root of an element that shows this theme, inside a page of the other theme. */
  forced?: 'light' | 'dark'
  /** The host sets no theme variables, so the sheets inside the shadow roots give them. */
  plainHost?: boolean
  /** The value of --p-content-background in the theme of the capture, any CSS colour. */
  surface?: string
  /** The pixel that the capture must show: levels, or colours that the browser paints one over the other, bottom first. */
  expected: readonly number[] | readonly string[]
}

const SCENARIOS: Scenario[] = [
  { name: 'light', page: 'light', theme: 'light', ground: 'rgb(243, 239, 230)', expected: [243, 239, 230] },
  { name: 'dark', page: 'dark', theme: 'dark', ground: 'rgb(31, 42, 68)', expected: [31, 42, 68] },
  { name: 'light-transparent-page', page: 'light', theme: 'light', expected: SURFACE.light },
  { name: 'dark-transparent-page', page: 'dark', theme: 'dark', expected: SURFACE.dark },
  // The page is light and the capture is dark: the light page ground must not show in the dark picture.
  { name: 'dark-capture-on-light-page', page: 'light', theme: 'dark', ground: 'rgb(243, 239, 230)', expected: SURFACE.dark },
  // A translucent layer in a colour form that a parser may not know, over an opaque page: both must count.
  { name: 'oklch-layer-over-opaque-page', page: 'light', theme: 'light', ground: '#eeeeee', wrap: 'oklch(0.7 0.1 40 / 0.4)', expected: ['#eeeeee', 'oklch(0.7 0.1 40 / 0.4)'] },
  { name: 'hsl-page', page: 'light', theme: 'light', ground: 'hsl(210 40% 90%)', expected: ['hsl(210 40% 90%)'] },
  // A named surface colour under a translucent layer, and a surface with percent channels.
  { name: 'named-surface', page: 'light', theme: 'light', surface: 'white', wrap: 'rgb(0% 0% 0% / 50%)', expected: [128, 128, 128] },
  { name: 'percent-surface', page: 'light', theme: 'light', surface: 'rgb(20% 40% 60%)', expected: [51, 102, 153] },
  // The holder is in a slot, inside an opaque wrapper of a shadow root: the walk must go through the slot.
  // The browser prefers dark and the capture is light: the theme sheet inside the shadow root must follow the capture.
  { name: 'light-capture-in-a-dark-browser', page: 'light', theme: 'light', darkBrowser: true, expected: [250, 248, 240] },
  { name: 'slotted-in-opaque-wrapper', page: 'light', theme: 'light', ground: 'rgb(243, 239, 230)', slotted: true, expected: [10, 80, 60] },
]

describe.skipIf(!PLAYWRIGHT)('the page capture in Chromium', () => {
  let code = ''
  let browser: any
  let page: any

  beforeAll(async () => {
    code = await bundle()
    const require = createRequire(PLAYWRIGHT || import.meta.url)
    const { chromium } = require('@playwright/test')
    browser = await chromium.launch({ headless: true, ignoreDefaultArgs: ['--hide-scrollbars'] })
    page = await browser.newPage({ viewport: { width: 1000, height: 700 } })
  }, 180_000)

  afterAll(async () => {
    await browser?.close()
  })

  /** Loads the harness, shows a board with no ground of its own, sends one capture request and returns the answer. */
  async function capture(scenario: Scenario): Promise<{ data: Record<string, unknown>, pixels: number[][], expected: number[] }> {
    await page.goto('about:blank')
    await page.emulateMedia({ colorScheme: scenario.darkBrowser ? 'dark' : 'light' })
    const ground = scenario.ground ?? 'transparent'
    const surface = scenario.surface ?? `rgb(${SURFACE[scenario.theme].join(',')})`
    const html = `<!doctype html><html><head><style>
      html, body { margin: 0; background: ${ground}; }
      ${scenario.plainHost ? '</style><style media="not all">' : ''}
      :root { --p-content-background: rgb(${SURFACE.light.join(',')}); }
      :root, .w-theme-light { --badge-fill: rgb(34, 197, 94); --tile-ground: #fff; }
      .w-theme-dark { --p-content-background: rgb(${SURFACE.dark.join(',')}); --badge-fill: rgb(167, 232, 191); --tile-ground: #111; }
      .w-theme-${scenario.theme}:not(body) { --p-content-background: ${surface}; }
    </style></head><body class="w-theme-${scenario.page}"><script>${code.replace(/<\/script/g, '<\\/script')}</script></body></html>`
    await page.setContent(html)
    return page.evaluate(async ({ theme, pageTheme, wrap, slotted, darkBrowser, forced, plainHost, reference }: { theme: string, pageTheme: string, wrap?: string, slotted?: boolean, darkBrowser?: boolean, forced?: string, plainHost?: boolean, reference?: string[] }) => {
      class TestBoard extends HTMLElement {
        constructor() {
          super()
          const root = this.attachShadow({ mode: 'open' })
          // The board has no ground. The shell has padding and a gap, so its corner and the gap show what is behind it.
          root.innerHTML = `<style>
            :host { display: block; width: 768px }
            [data-inspect-shell] { background: transparent; padding: 16px; font: 14px sans-serif }
            .board { display: grid; grid-template-columns: 1fr 1fr; gap: 24px; background: transparent }
            .tile { height: 120px; border-radius: 12px; background: #5b6ee1 }
            .w-theme-light, .w-theme-dark { --badge-fill: #000 }
            :where([data-wippy-theme-root]).w-theme-light, :where([data-wippy-theme-root]).w-theme-dark { --badge-fill: inherit }
            ${darkBrowser ? '@media (prefers-color-scheme: dark) { :host { --sheet: rgb(20, 24, 40) } } .w-theme-light { --sheet: rgb(250, 248, 240) } .w-theme-dark { --sheet: rgb(20, 24, 40) } [data-inspect-shell] .board { background: var(--sheet) }' : ''}
            ${plainHost ? '.w-theme-light { --sheet: rgb(250, 248, 240) } .w-theme-dark { --sheet: rgb(20, 24, 40) } :where([data-wippy-theme-root]).w-theme-light, :where([data-wippy-theme-root]).w-theme-dark { --sheet: inherit } [data-inspect-shell] .board { background: var(--sheet) }' : ''}
          </style>
          <div data-inspect-shell>
            <div data-inspect-text></div>
            <div class="board" data-page-revision="3"><div class="tile frame" data-tile-id="sales"><b part="delta" style="color: #fff; background: var(--badge-fill); transition: all 0.2s">+39.1%</b></div><div class="tile frame" data-tile-id="orders"></div></div>
          </div>`
          root.querySelector('[data-tile-id="orders"]')!.append(document.createElement('test-tile'))
          const label = () => {
            const dark = this.classList.contains('w-theme-dark')
            root.querySelector('[data-inspect-text]')!.textContent = `Inspect: demo, revision 3, 768 px, ${dark ? 'dark' : 'light'}`
          }
          label()
          new MutationObserver(label).observe(this, { attributes: true, attributeFilter: ['class'] })
        }
      }
      // A tile has its own colours for dark, as the change badge of a KPI has.
      class TestTile extends HTMLElement {
        constructor() {
          super()
          this.attachShadow({ mode: 'open' }).innerHTML = '<style>b { color: #14532d; background: var(--tile-ground) } :host(.w-theme-dark) b { color: #bbf7d0 }</style><b part="delta">+2%</b>'
        }
      }
      customElements.define('test-tile', TestTile)
      customElements.define('test-board', TestBoard)
      class TestSlotHost extends HTMLElement {
        constructor() {
          super()
          this.attachShadow({ mode: 'open' }).innerHTML = '<div style="background: rgb(10, 80, 60)"><slot></slot></div>'
        }
      }
      customElements.define('test-slot-host', TestSlotHost)
      const { listenForCapture } = (window as any).CaptureHarness
      listenForCapture('demo', async () => {
        const board = document.createElement('test-board')
        board.classList.add(`w-theme-${pageTheme}`)
        return { board, parent: holder }
      })
      // The holder of the board. The capture puts its off-screen container inside it.
      const holder = document.createElement('div')
      if (wrap)
        holder.style.background = wrap
      if (forced) {
        const outer = document.createElement('div')
        outer.style.cssText = forced === 'light' ? '--badge-fill: rgb(34, 197, 94); --tile-ground: #fff' : '--badge-fill: rgb(167, 232, 191); --tile-ground: #111'
        outer.attachShadow({ mode: 'open' }).innerHTML = '<style>:where([data-wippy-theme-root]).w-theme-light, :where([data-wippy-theme-root]).w-theme-dark { --badge-fill: inherit; --tile-ground: inherit }</style>'
        outer.shadowRoot!.append(holder)
        document.body.append(outer)
      }
      else if (slotted) {
        const outer = document.createElement('test-slot-host')
        outer.append(holder)
        document.body.append(outer)
      }
      else {
        document.body.append(holder)
      }
      const state = (window as any).__capture
      state.handler({ data: { request_id: 'r1', page_id: 'demo', width: 768, revision: 3, theme } })
      for (let waited = 0; waited < 15_000 && !state.posted.length; waited += 100)
        await new Promise(resolve => setTimeout(resolve, 100))
      // The expected pixel, painted by the browser from the given colours when the scenario names colours.
      let expected: number[] = []
      if (reference) {
        const context = document.createElement('canvas').getContext('2d')!
        for (const color of reference) {
          context.fillStyle = color
          context.fillRect(0, 0, 1, 1)
        }
        expected = Array.from(context.getImageData(0, 0, 1, 1).data).slice(0, 3)
      }
      const data = state.posted[0] as Record<string, unknown> | undefined
      if (!data?.image_base64)
        return { data: data ?? {}, pixels: [], expected }
      const image = new Image()
      image.src = `data:image/jpeg;base64,${data.image_base64}`
      await image.decode()
      const canvas = document.createElement('canvas')
      canvas.width = image.width
      canvas.height = image.height
      const context = canvas.getContext('2d')!
      context.drawImage(image, 0, 0)
      // The corner of the shell, the middle of the gap between the tiles, and the bottom right corner.
      const spots: Array<[number, number]> = [[4, 4], [image.width / 2, 16 + 60], [image.width - 5, image.height - 5]]
      const pixels = spots.map(([x, y]) => Array.from(context.getImageData(Math.floor(x), Math.floor(y), 1, 1).data).slice(0, 3))
      return { data: { ...data, image_base64: undefined, image_width: image.width, image_height: image.height }, pixels, expected }
    }, { theme: scenario.theme, pageTheme: scenario.page, wrap: scenario.wrap, slotted: scenario.slotted, darkBrowser: scenario.darkBrowser, forced: scenario.forced, plainHost: scenario.plainHost, reference: typeof scenario.expected[0] === 'string' ? [...scenario.expected] as string[] : undefined })
  }

  async function save(scenario: Scenario): Promise<void> {
    if (!IMAGES)
      return
    // The image is read again from the answer of the last capture, so the saved file is the one that was checked.
    const jpeg: string | undefined = await page.evaluate(() => (window as any).__capture.posted[0]?.image_base64)
    if (!jpeg)
      return
    mkdirSync(IMAGES, { recursive: true })
    writeFileSync(join(IMAGES, `${PREFIX}-${scenario.name}.jpg`), Buffer.from(jpeg, 'base64'))
  }

  it.each([['light', 2.28], ['dark', 1.41]] as const)('measures the contrast of the text in the theme of the capture, not of the page: %s', async (theme, ratio) => {
    const page = theme === 'dark' ? 'light' : 'dark'
    const { data } = await capture({ name: `contrast-${theme}`, page, theme, expected: SURFACE[theme] })
    expect(data.error, JSON.stringify(data)).toBeUndefined()
    expect(data.contrast_findings).toEqual([expect.objectContaining({ tile: 'sales', part: 'delta', text: '+39.1%', ratio, limit: 4.5 })])
  }, 60_000)

  it('shows the theme of the capture when the element around the board forces the other one', async () => {
    const { data } = await capture({ name: 'forced', page: 'dark', forced: 'light', theme: 'dark', expected: SURFACE.dark })
    expect(data.contrast_findings).toEqual([expect.objectContaining({ part: 'delta', text: '+39.1%', ratio: 1.41 })])
  }, 60_000)

  it('keeps the theme sheet inside the shadow root when the host sets no variables', async () => {
    const { pixels } = await capture({ name: 'plain-host', page: 'light', theme: 'dark', plainHost: true, expected: [20, 24, 40] })
    // The middle of the gap between the tiles shows the board.
    expect(pixels[1]!.every((level, i) => Math.abs(level - [20, 24, 40][i]!) <= 3), String(pixels[1])).toBe(true)
  }, 60_000)

  it.each(SCENARIOS)('fills the transparent area with the background behind the board: $name', async (scenario) => {
    const { data, pixels, expected: painted } = await capture(scenario)
    const expected = painted.length ? painted : scenario.expected as readonly number[]
    await save(scenario)
    expect(data.error, JSON.stringify(data)).toBeUndefined()
    expect(data.image_width).toBe(768)
    expect(data.mime_type).toBe('image/jpeg')
    expect(pixels).toHaveLength(3)
    // The sheet of the dark browser case paints the board only, so the gap between the tiles shows it.
    for (const pixel of scenario.darkBrowser ? [pixels[1]!] : pixels) {
      // The corners and the gap show the background. A JPEG changes a colour by a few levels.
      expected.forEach((channel, index) => expect(Math.abs(pixel[index] - channel), `pixel ${pixel} expected ${expected}`).toBeLessThanOrEqual(8))
      // Not black, and a dark picture stays dark.
      expect(Math.max(...pixel)).toBeGreaterThan(20)
      if (scenario.theme === 'dark')
        expect(Math.max(...pixel)).toBeLessThan(110)
    }
  }, 60_000)
})
