// SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
import { readFileSync } from 'node:fs'
import { createRequire } from 'node:module'
import { resolve } from 'node:path'
import vue from '@vitejs/plugin-vue'
import { build } from 'vite'
import type { Plugin } from 'vite'
import { afterAll, beforeAll, describe, expect, it } from 'vitest'

// Chromium checks of the table that scrolls inside its tile with no cue (T287): a viewer saw five of eight rows
// and no hint. The test bundles the real board, the real table and KPI tiles and the real CSS
// (scroll-cue.harness.ts), and loads the bundle into a page at the width of a desktop (1440 px) and of a phone (390 px).
// Only the Host packages are replaced (inspect.stubs.ts).
// The checks need Chromium, so they run when DASHBOARDS_PLAYWRIGHT_PACKAGE is set, like the other browser tests.

const PLAYWRIGHT = process.env.DASHBOARDS_PLAYWRIGHT_PACKAGE
const STUBS = resolve('src/app/inspect.stubs.ts')
const TILE_CSS = readFileSync('../dash-tiles/src/styles.css', 'utf8').replace(/^@import[^\n]+\n/gm, '')
const SOURCE = 'Usage by model'

const TOKENS = `
:root, .w-theme-light { --p-content-background: rgb(255, 255, 255); --p-content-border-color: rgb(214, 214, 224); --p-text-color: rgb(24, 24, 36);
  --p-text-muted-color: rgb(96, 96, 112); --p-focus-ring-width: 2px; --p-focus-ring-style: solid; --p-focus-ring-color: rgb(80, 60, 200); }
.w-theme-dark { --p-content-background: rgb(24, 24, 36); --p-content-border-color: rgb(58, 58, 78); --p-text-color: rgb(236, 236, 246);
  --p-text-muted-color: rgb(160, 160, 178); }
body { margin: 0; background: var(--p-content-background); color: var(--p-text-color); font: 14px/1.4 Arial, sans-serif; }`

function layoutCssToShadowRoot(): Plugin {
  const empty = '\0scroll-cue-test:empty-css'
  return {
    name: 'scroll-cue-test:layout-css',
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
      dedupe: ['vue'],
      alias: [
        { find: '@wippy-fe/proxy', replacement: STUBS },
        { find: '@wippy-fe/webcomponent-vue', replacement: STUBS },
      ],
    },
    define: { 'process.env.NODE_ENV': '"production"' },
    build: {
      write: false,
      minify: false,
      target: 'esnext',
      lib: { entry: resolve('src/app/scroll-cue.harness.ts'), formats: ['iife'], name: 'ScrollCueHarness', fileName: () => 'harness.js' },
    },
  })
  const output = (Array.isArray(result) ? result[0] : result as { output: Array<{ type: string, code?: string }> }).output
  const chunk = output.find(item => item.type === 'chunk') as { code: string } | undefined
  if (!chunk)
    throw new Error('The harness bundle has no chunk')
  return chunk.code
}

it('bundles the real board, table and KPI before Chromium runs', async () => {
  expect(await bundle()).toContain('test-render-table')
}, 120_000)

const tile = (name: string, options: Record<string, unknown>) => ({ tag: 'test-tile', tile: 'test.tile', tile_major: 1, name, options: { kind: 'plain', ...options }, data: {} })

// A row of a KPI tile (20% of the board, about 260 px at 1440 px) and a table that scrolls, then a table that fits. At
// phone width the three tiles stand in one column. The first table has 8 rows of 38 px in a box of about 250 px.
const LAYOUT = {
  row_height: 'fixed',
  layouts: {
    default: { direction: 'vertical', children: [{ panel: 'kpi', size: '190px' }, { panel: 'long', size: '320px' }, { panel: 'short', size: '320px' }] },
    xl: { direction: 'vertical', children: [
      { direction: 'horizontal', size: '320px', children: [{ panel: 'kpi', size: '20%' }, { panel: 'long', size: '80%' }] },
      { panel: 'short', size: '240px' },
    ] },
  },
}

const TILES = {
  kpi: tile('kpi', { source_title: SOURCE }),
  long: tile('usage-by-model', { source_title: SOURCE }),
  short: tile('top-two', { source_title: SOURCE }),
}

const ATTRIBUTES = {
  'page-id': 'demo_page',
  'page-name': 'demo-page',
  'page-url': '/api/v1/dashboards/pages/demo_page',
  'page-revision': '7',
  'layout': JSON.stringify(LAYOUT),
  'params': '{}',
  'frame': JSON.stringify({ x: 44, y: 68, padding: 10 }),
  'widths': JSON.stringify({ default: 0, md: 640, lg: 1024, xl: 1440 }),
}

describe.skipIf(!PLAYWRIGHT)('the table scroll cue in Chromium', () => {
  let code = ''
  let browser: any
  let page: any

  beforeAll(async () => {
    code = await bundle()
    const require = createRequire(PLAYWRIGHT || import.meta.url)
    const { chromium } = require('@playwright/test')
    // Classic scrollbars take room, as on a Windows or Linux desktop. A Mac hides them until the viewer scrolls.
    browser = await chromium.launch({ headless: true, ignoreDefaultArgs: ['--hide-scrollbars'] })
    page = await browser.newPage({ viewport: { width: 1500, height: 1000 } })
  }, 180_000)

  afterAll(async () => {
    await browser?.close()
  })

  async function mount(width: number, theme: 'light' | 'dark', tiles: Record<string, unknown> = TILES) {
    await page.setViewportSize({ width: Math.max(width, 400), height: 1000 })
    await page.goto('about:blank')
    await page.setContent(`<!doctype html><html><head><style>${TOKENS}</style></head><body><script>${code.replace(/<\/script/g, '<\\/script')}</script></body></html>`)
    await page.evaluate(({ attrs, tiles, width, theme }: { attrs: Record<string, string>, tiles: Record<string, unknown>, width: number, theme: string }) => {
      const wrap = document.createElement('div')
      wrap.className = `w-theme-${theme}`
      wrap.style.cssText = `width:${width}px;background:var(--p-content-background)`
      const board = document.createElement('test-board')
      board.style.cssText = 'display:block;width:100%'
      for (const [name, value] of Object.entries({ ...attrs, tiles: JSON.stringify(tiles) }))
        board.setAttribute(name, value)
      wrap.append(board)
      document.body.append(wrap)
      document.dispatchEvent(new CustomEvent('test-render-card-styles', { detail: board.shadowRoot }))
      const count = Object.keys(tiles).length
      return new Promise<void>((done) => {
        const wait = () => {
          const root = board.shadowRoot!
          const frames = root.querySelectorAll('.frame[data-tile-id]')
          if (frames.length >= count && [...root.querySelectorAll('.frame[data-tile-id]')].every(f => !['loading', 'loading-component'].includes(f.getAttribute('data-frame-status') ?? 'loading')))
            return done()
          setTimeout(wait, 50)
        }
        wait()
      })
    }, { attrs: ATTRIBUTES, tiles, width, theme })
    // Mount a real tile in each test tile, then wait for it to draw.
    await page.evaluate(({ tileCss }: { tileCss: string }) => {
      const root = document.querySelector('test-board')!.shadowRoot!
      for (const el of root.querySelectorAll('.frame[data-tile-id]')) {
        const id = el.getAttribute('data-tile-id')!
        const host = el.querySelector('test-tile')!
        if (id.startsWith('kpi'))
          document.dispatchEvent(new CustomEvent('test-render-kpi', { detail: { tile: host, styles: tileCss } }))
        else
          document.dispatchEvent(new CustomEvent('test-render-table', { detail: { tile: host, styles: tileCss, url: id === 'long' ? '/test-table' : '/test-table-short', label: id === 'long' ? 'Usage by model' : 'Top two models' } }))
      }
    }, { tileCss: TILE_CSS })
    await page.waitForTimeout(500)
  }

  /** The table of a tile: its cue, its scroll box and its sizes. */
  const table = (id: string) => page.evaluate((id: string) => {
    const frame = document.querySelector('test-board')!.shadowRoot!.querySelector(`.frame[data-tile-id="${id}"]`)!
    const root = frame.querySelector('test-tile')!.shadowRoot!
    const cue = root.querySelector<HTMLElement>('[data-table-scroll-cue]')
    const box = root.querySelector<HTMLElement>('.dash-table')!
    const rect = cue?.getBoundingClientRect()
    return {
      cue: cue ? { text: cue.textContent!.trim(), visible: getComputedStyle(cue).visibility === 'visible' && rect!.width > 0 && rect!.height > 0, height: rect!.height } : null,
      count: root.querySelectorAll('[data-table-scroll-cue]').length,
      box: { scrollHeight: box.scrollHeight, clientHeight: box.clientHeight, scrollWidth: box.scrollWidth, clientWidth: box.clientWidth },
      scrollAttr: box.hasAttribute('data-table-scroll'),
      rows: root.querySelectorAll('tbody tr').length,
    }
  }, id)

  // The text that a cue must show for a box with these sizes, and null when nothing is out of sight.
  const expectedCue = (box: { scrollHeight: number, clientHeight: number, scrollWidth: number, clientWidth: number }) => {
    const rows = box.scrollHeight > box.clientHeight + 1
    const columns = box.scrollWidth > box.clientWidth
    if (rows && columns)
      return 'Scroll to see more rows and columns'
    return rows ? 'Scroll to see more rows' : columns ? 'Scroll horizontally to see all columns' : null
  }

  it.each([[1440, 'light'], [1440, 'dark'], [390, 'light'], [390, 'dark']] as const)('shows the cue for rows out of sight and none for a table that fits at %i px, %s', async (width, theme) => {
    await mount(width, theme)
    const long = await table('long')
    expect(long.rows).toBe(8)
    // The box holds fewer rows than the table has.
    expect(long.box.scrollHeight).toBeGreaterThan(long.box.clientHeight)
    expect(long.count).toBe(1)
    expect(long.scrollAttr).toBe(true)
    expect(long.cue?.visible).toBe(true)
    // A wide tile has no sideways scroll. A phone has one, so its cue names both directions.
    expect(long.box.scrollWidth > long.box.clientWidth).toBe(width === 390)
    expect(long.cue?.text).toBe(width === 390 ? 'Scroll to see more rows and columns' : 'Scroll to see more rows')
    expect(long.cue?.text).toBe(expectedCue(long.box))
    const short = await table('short')
    expect(short.rows).toBe(2)
    expect(short.box.scrollHeight).toBeLessThanOrEqual(short.box.clientHeight + 1)
    expect(short.scrollAttr).toBe(false)
    // Two rows with three short columns fit at both widths.
    expect(short.box.scrollWidth).toBe(short.box.clientWidth)
    expect(short.cue).toBeNull()
    expect(short.cue?.text ?? null).toBe(expectedCue(short.box))
  }, 60_000)

  it('names what is left while the viewer scrolls a table that scrolls both ways, and links the cue to the region', async () => {
    await mount(390, 'light')
    const state = () => page.evaluate(() => {
      const root = document.querySelector('test-board')!.shadowRoot!.querySelector('.frame[data-tile-id="long"] test-tile')!.shadowRoot!
      const cue = root.querySelector<HTMLElement>('[data-table-scroll-cue]')!
      const region = root.querySelector<HTMLElement>('.dash-table')!
      return {
        text: cue.textContent!.trim(),
        visible: getComputedStyle(cue).visibility === 'visible',
        hiddenFromReaders: cue.getAttribute('aria-hidden'),
        describedBy: region.getAttribute('aria-describedby'),
        cueId: cue.id,
      }
    })
    const scrollTo = async (where: 'start' | 'bottom' | 'right' | 'corner') => {
      await page.evaluate((where: string) => {
        const box = document.querySelector('test-board')!.shadowRoot!.querySelector('.frame[data-tile-id="long"] test-tile')!.shadowRoot!.querySelector<HTMLElement>('.dash-table')!
        box.scrollTop = where === 'bottom' || where === 'corner' ? box.scrollHeight : 0
        box.scrollLeft = where === 'right' || where === 'corner' ? box.scrollWidth : 0
      }, where)
      await page.waitForTimeout(150)
    }
    const start = await state()
    expect(start).toMatchObject({ text: 'Scroll to see more rows and columns', visible: true, hiddenFromReaders: 'true' })
    expect(start.cueId).not.toBe('')
    expect(start.describedBy).toBe(start.cueId)
    await scrollTo('bottom')
    expect(await state()).toMatchObject({ text: 'Scroll horizontally to see all columns', visible: true })
    await scrollTo('right')
    expect(await state()).toMatchObject({ text: 'Scroll to see more rows', visible: true })
    await scrollTo('corner')
    const corner = await state()
    expect(corner.visible).toBe(false)
    expect(corner.describedBy).toBeNull()
  }, 60_000)

  it('hides the cue after the viewer scrolls to the last row, and does not move the table', async () => {
    await mount(1440, 'light')
    const measure = () => page.evaluate(() => {
      const root = document.querySelector('test-board')!.shadowRoot!.querySelector('.frame[data-tile-id="long"] test-tile')!.shadowRoot!
      const box = root.querySelector<HTMLElement>('.dash-table')!
      const cue = root.querySelector<HTMLElement>('[data-table-scroll-cue]')!
      return { top: box.getBoundingClientRect().top, height: box.clientHeight, visibility: getComputedStyle(cue).visibility }
    })
    const before = await measure()
    expect(before.visibility).toBe('visible')
    await page.evaluate(() => {
      const root = document.querySelector('test-board')!.shadowRoot!.querySelector('.frame[data-tile-id="long"] test-tile')!.shadowRoot!
      const box = root.querySelector<HTMLElement>('.dash-table')!
      box.scrollTop = box.scrollHeight
    })
    await page.waitForTimeout(200)
    const after = await measure()
    expect(after.visibility).toBe('hidden')
    expect(after.top).toBe(before.top)
    expect(after.height).toBe(before.height)
  }, 60_000)
})
