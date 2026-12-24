// SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
import { createRequire } from 'node:module'
import { resolve } from 'node:path'
import vue from '@vitejs/plugin-vue'
import { build } from 'vite'
import type { Plugin } from 'vite'
import { afterAll, beforeAll, describe, expect, it } from 'vitest'

// Chromium checks of the page outline (Phase 3, T276; contracts/page-outline.md). The test bundles the real board
// with the harness of the outline (outline.harness.ts: tiles that draw the shapes of the real tiles in shadow roots),
// loads the bundle into a page, and reads the outline that the board writes to `data-page-outline` in inspect mode.
// The checks need Chromium, so they run when DASHBOARDS_PLAYWRIGHT_PACKAGE is set, like the other browser tests.

const PLAYWRIGHT = process.env.DASHBOARDS_PLAYWRIGHT_PACKAGE
const STUBS = resolve('src/app/inspect.stubs.ts')

/** Turns the layout package's `import './style.css'` into an empty module, as vite.config.ts does. */
function layoutCssToShadowRoot(): Plugin {
  const empty = '\0outline-real-test:empty-css'
  return {
    name: 'outline-real-test:layout-css',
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
      lib: { entry: resolve('src/app/page-css.harness.ts'), formats: ['iife'], name: 'RealKpiHarness', fileName: () => 'harness.js' },
    },
  })
  const output = (Array.isArray(result) ? result[0] : result as { output: Array<{ type: string, code?: string }> }).output
  const chunk = output.find(item => item.type === 'chunk') as { code: string } | undefined
  if (!chunk)
    throw new Error('The harness bundle has no chunk')
  return chunk.code
}

it('bundles the real board with the real KPI before Chromium runs', async () => {
  expect(await bundle()).toContain('test-render-kpi')
}, 120_000)

const tile = (name: string) => ({ tag: 'test-tile', tile: 'kpi', tile_major: 1, name, options: { kind: 'plain' }, css_parts: ['label', 'value'], data: {} })

describe.skipIf(!PLAYWRIGHT)('the page outline of the real KPI tile in Chromium', () => {
  let browser: any
  let page: any
  let code = ''

  beforeAll(async () => {
    code = await bundle()
    const require = createRequire(PLAYWRIGHT || import.meta.url)
    const { chromium } = require('@playwright/test')
    browser = await chromium.launch({ headless: true, ignoreDefaultArgs: ['--hide-scrollbars'] })
    page = await browser.newPage({ viewport: { width: 1500, height: 1000 } })
  }, 180_000)

  afterAll(async () => {
    await browser?.close()
  })

  it('lists the parts that dash-kpi.vue renders, folds the second tile, and drops the wrappers and the text', async () => {
    await page.goto('about:blank')
    await page.setContent(`<!doctype html><html><head><style>html,body{margin:0}</style></head><body><script>${code.replace(/<\/script/g, '<\\/script')}</script></body></html>`)
    await page.evaluate((attrs: Record<string, string>) => {
      const board = document.createElement('test-board')
      board.style.cssText = 'display:block;width:1500px'
      for (const [name, value] of Object.entries(attrs))
        board.setAttribute(name, value)
      document.body.append(board)
    }, {
      'page-id': 'demo_page', 'page-name': 'demo-page', 'page-url': '/api/v1/dashboards/pages/demo_page', 'page-revision': '4',
      'layout': JSON.stringify({ row_height: 'fixed', layouts: { default: { direction: 'vertical', children: [{ panel: 'a', size: '200px' }, { panel: 'b', size: '200px' }] } } }),
      'tiles': JSON.stringify({ a: tile('first'), b: tile('second') }),
      'params': '{}', 'inspect-width': '1440',
      'frame': JSON.stringify({ x: 44, y: 68, padding: 10 }),
      'widths': JSON.stringify({ default: 0, md: 640, lg: 1024, xl: 1440 }),
    })
    await page.waitForFunction(() => {
      const frames = document.querySelector('test-board')?.shadowRoot?.querySelectorAll('.frame[data-tile-id]')
      return frames?.length === 2 && [...frames].every(frame => !['loading', 'loading-component'].includes(frame.getAttribute('data-frame-status') ?? 'loading'))
    }, undefined, { timeout: 15_000 })
    await page.evaluate(() => {
      for (const tile of document.querySelector('test-board')!.shadowRoot!.querySelectorAll('.frame test-tile'))
        document.dispatchEvent(new CustomEvent('test-render-kpi', { detail: tile }))
    })
    await page.locator('test-board .frame[data-tile-name="second"] .dash-kpi__value').waitFor({ state: 'visible' })
    let text = ''
    for (let i = 0; i < 20; i++) {
      await page.waitForTimeout(700)
      const next: string = JSON.parse(await page.evaluate(() => {
        const board = document.querySelector('test-board')!.shadowRoot!.querySelector('.board')!
        board.dispatchEvent(new CustomEvent('dash-outline-request'))
        return board.getAttribute('data-page-outline') ?? '{"text":""}'
      })).text
      if (next === text && next.includes('::part(value)'))
        break
      text = next
    }
    const lines = text.split('\n')
    expect(lines[0]).toBe('page 1440 light rev 4')
    expect(lines[1]).toBe('tile first kpi [data-tile-name="first"] test-tile')
    // The harness gives the KPI a unit and no label, so its one part is the value. The sentence for screen readers has none.
    expect(lines[2]).toBe('  ::part(value)')
    expect(lines[3]).toMatch(/^tile second /)
    expect(lines).toContain('tile second kpi [data-tile-name="second"] test-tile same as first')
    for (const forbidden of ['probe', 'dash-', 'frame__', 'p-card', 'calls', '1,240,000'])
      expect(text, forbidden).not.toContain(forbidden)
  }, 90_000)
})
