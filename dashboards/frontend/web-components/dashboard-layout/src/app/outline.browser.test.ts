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
const CAP = 12 * 1024

/** Turns the layout package's `import './style.css'` into an empty module, as vite.config.ts does. */
function layoutCssToShadowRoot(): Plugin {
  const empty = '\0outline-test:empty-css'
  return {
    name: 'outline-test:layout-css',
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
      lib: { entry: resolve('src/app/outline.harness.ts'), formats: ['iife'], name: 'OutlineHarness', fileName: () => 'harness.js' },
    },
  })
  const output = (Array.isArray(result) ? result[0] : result as { output: Array<{ type: string, code?: string }> }).output
  const chunk = output.find(item => item.type === 'chunk') as { code: string } | undefined
  if (!chunk)
    throw new Error('The harness bundle has no chunk')
  return chunk.code
}

it('bundles the real board and the outline tiles before Chromium runs', async () => {
  const code = await bundle()
  expect(code).toContain('dash-slot')
  expect(code).toContain('data-page-outline')
}, 120_000)

interface Outline { version: number, width: number, theme: string, revision: number, truncated: boolean, text: string }

// The part names that each tile declares in its css block (compile.lua adds them to the compiled tile as css_parts). The
// delta also has `tone-good`; `customer-123`, the hidden boxes, `private`, `hidden-chip` and `also` are declared nowhere. The slot tile
// declares the final names of the aliases of `chip` (`badge`, `alias`), not `chip`, and not the alias `customer-123`.
const DECLARED: Record<string, string[]> = {
  'dash-kpi': ['delta', 'label', 'tone-good', 'value'],
  'dash-table': ['caption', 'cell', 'head', 'header-cell', 'row'],
  'dash-text': ['body'],
  'dash-chart': ['title'],
  'dash-slot': ['alias', 'badge', 'note'],
  'dash-select': ['control', 'label'],
  'dash-stats': ['item', 'label', 'list', 'value'],
  'dash-echarts': ['context', 'denominator', 'legend', 'ring-caption', 'ring-value', 'swatch', 'title'],
}

const tile = (tag: string, type: string, name: string, variant = 0, extra: Record<string, unknown> = {}) =>
  ({ tag, tile: type, tile_major: 1, name, options: { variant, ...extra }, css_parts: DECLARED[tag], data: {} })

const TILES = {
  revenue: tile('dash-kpi', 'kpi', 'revenue', 1),
  sessions: tile('dash-kpi', 'kpi', 'sessions', 1),
  calls: tile('dash-table', 'table', 'calls'),
  body: tile('dash-text', 'text', 'body'),
  trend: tile('dash-chart', 'chart', 'trend'),
  detail: tile('dash-slot', 'demo.slot', 'detail'),
  model: { ...tile('dash-select', 'control.select', 'model'), param: 'model' },
}
const GRID = ['revenue', 'sessions', 'calls', 'body', 'trend', 'detail']

function layoutOf(ids: string[], size = '150px') {
  return { row_height: 'fixed', layouts: { default: { direction: 'vertical', children: ids.map(panel => ({ panel, size })) } } }
}

function attributes(extra: Record<string, string> = {}): Record<string, string> {
  return {
    'page-id': 'demo_page',
    'page-name': 'demo-page',
    'page-url': '/api/v1/dashboards/pages/demo_page',
    'page-revision': '7',
    'layout': JSON.stringify(layoutOf(GRID)),
    'tiles': JSON.stringify(TILES),
    'params': JSON.stringify({ model: { type: 'select', label: 'Model', default: 'all' } }),
    'header': JSON.stringify({ controls: ['model'] }),
    'frame': JSON.stringify({ x: 44, y: 68, padding: 10 }),
    'widths': JSON.stringify({ default: 0, md: 640, lg: 1024, xl: 1440 }),
    ...extra,
  }
}

const PAGE_STYLE = `html,body{margin:0}
  test-board{--p-text-color:#222222;--p-text-muted-color:#667788;--p-content-background:#f4f4f8;--tone:#1a7f37}
  test-board.w-theme-dark{--p-text-color:#eeeeee;--p-text-muted-color:#aabbcc;--p-content-background:#20202a;--tone:#3fb950}`

describe.skipIf(!PLAYWRIGHT)('the page outline in Chromium', () => {
  let code = ''
  let browser: any
  let page: any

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

  async function load() {
    await page.goto('about:blank')
    await page.setContent(`<!doctype html><html><head><style>${PAGE_STYLE}</style></head><body><script>${code.replace(/<\/script/g, '<\\/script')}</script></body></html>`)
  }

  /** Waits until the board has `frames` tile frames and none loads. */
  async function ready(frames: number) {
    await page.waitForFunction((count: number) => {
      const done = document.querySelector('test-board')?.shadowRoot?.querySelectorAll('.frame[data-tile-id]')
      return done !== undefined && done.length === count
        && [...done].every(frame => !['loading', 'loading-component'].includes(frame.getAttribute('data-frame-status') ?? 'loading'))
    }, frames, { timeout: 20_000 })
  }

  /** Asks the board for its outline, as capture.ts does, and returns the attribute text ('' when there is none). */
  const request = (): Promise<string> => page.evaluate(() => {
    const board = document.querySelector('test-board')!.shadowRoot!.querySelector('.board')!
    board.dispatchEvent(new CustomEvent('dash-outline-request'))
    return board.getAttribute('data-page-outline') ?? ''
  })

  /** A board of `frames` tile frames in a clean page, when the frames have drawn. */
  async function open(attrs: Record<string, string>, frames: number, theme: 'light' | 'dark' = 'light') {
    await load()
    await page.evaluate(({ attrs, theme }: { attrs: Record<string, string>, theme: string }) => {
      const wrap = document.createElement('div')
      wrap.style.cssText = 'width:1500px'
      const board = document.createElement('test-board')
      board.style.cssText = 'display:block;width:100%'
      board.classList.add(`w-theme-${theme}`)
      for (const [name, value] of Object.entries(attrs))
        board.setAttribute(name, value)
      wrap.append(board)
      document.body.append(wrap)
    }, { attrs, theme })
    await ready(frames)
  }

  /** The outline of a board of `frames` tile frames, once two answers 700 ms apart agree. */
  async function mount(attrs: Record<string, string>, frames: number, theme: 'light' | 'dark' = 'light'): Promise<Outline> {
    await open(attrs, frames, theme)
    // The capture asks for the outline once the board is stable: ask until two answers 700 ms apart agree.
    let last = ''
    for (let i = 0; i < 40; i++) {
      await page.waitForTimeout(700)
      const next: string = await request()
      if (next !== '' && next === last)
        return JSON.parse(next) as Outline
      last = next
    }
    throw new Error('The outline did not settle')
  }

  const lines = (outline: Outline) => outline.text.split('\n')
  const bytes = (outline: Outline) => Buffer.byteLength(JSON.stringify(outline))

  describe('at 1440 px in the light theme', () => {
    let outline: Outline

    beforeAll(async () => {
      outline = await mount(attributes({ 'inspect-width': '1440' }), 7)
    }, 90_000)

    it('has the version 1 fields of the page', () => {
      expect(Object.keys(outline).sort()).toEqual(['revision', 'text', 'theme', 'truncated', 'version', 'width'])
      expect(outline).toMatchObject({ version: 1, width: 1440, theme: 'light', revision: 7, truncated: false })
      expect(lines(outline)[0]).toBe('page 1440 light rev 7')
      expect(bytes(outline)).toBeLessThanOrEqual(CAP)
    })

    it('names every tile once, with its type and its exact selector, and labels the header control', () => {
      const tileLines = lines(outline).filter(line => /^(tile|header) /.test(line))
      expect(tileLines.map(line => line.split(' ').slice(0, 3).join(' '))).toEqual([
        'header model control.select',
        'tile revenue kpi',
        'tile sessions kpi',
        'tile calls table',
        'tile body text',
        'tile trend chart',
        'tile detail demo.slot',
      ])
      expect(lines(outline)[1]).toBe('header model control.select [data-tile-name="model"] dash-select')
      expect(lines(outline)).toContain('tile revenue kpi [data-tile-name="revenue"] dash-kpi')
      expect(lines(outline)).toContain('tile calls table [data-tile-name="calls"] dash-table')
    })

    it('lists the parts of a header control, with the styles that differ from the parent', () => {
      const [, header, label, control] = lines(outline)
      expect(header).toBe('header model control.select [data-tile-name="model"] dash-select')
      // The label is muted, so it names the theme colour. The control has a radius and a padding of its own.
      expect(label).toMatch(/^ {2}::part\(label\) c=--p-text-muted-color fs=14\/500$/)
      expect(control).toMatch(/^ {2}::part\(control\) .*r=6/)
      expect(control).toMatch(/p=4 8/)
    })

    it('prints the parts of a KPI with the styles that differ, and the theme colour as its custom property', () => {
      const text = lines(outline)
      const at = text.indexOf('tile revenue kpi [data-tile-name="revenue"] dash-kpi')
      expect(text[at + 1]).toBe('  ::part(label) c=--p-text-muted-color fs=14/500')
      expect(text[at + 2]).toMatch(/^ {2}::part\(value\) c=#[0-9a-f]{6} fs=32\/600$/)
      expect(text[at + 3]).toBe('  ::part(delta) c=#1a7f37')
      // An element with two part names gets one line for each name, never `::part(a b)`.
      expect(text[at + 4]).toBe('  ::part(tone-good) c=#1a7f37')
      expect(outline.text).not.toMatch(/::part\([^)]* [^)]*\)/)
    })

    it('folds a tile of the same type and parts into one line, and keeps its own selector', () => {
      const text = lines(outline)
      const at = text.indexOf('tile revenue kpi [data-tile-name="revenue"] dash-kpi')
      const same = text.indexOf('tile sessions kpi [data-tile-name="sessions"] dash-kpi same as revenue')
      expect(same).toBeGreaterThan(at)
      // Nothing is printed below a folded tile: the next line is the next tile.
      expect(text[same + 1]).toMatch(/^tile calls /)
    })

    it('folds repeated siblings with their counts and nests the parts of a table', () => {
      const text = lines(outline)
      const at = text.indexOf('tile calls table [data-tile-name="calls"] dash-table')
      expect(text.slice(at + 1, at + 7)).toEqual([
        '  ::part(caption) fs=15/600 p=4 8',
        '  ::part(head)',
        '    ::part(header-cell) ×3 c=--p-text-muted-color bg=--p-content-background fs=14/600',
        '  ::part(row) ×7',
        '    ::part(cell) ×3',
        'tile body text [data-tile-name="body"] dash-text',
      ])
    })

    it('says that a nested component has no parts that the page can reach, and prints no text of it', () => {
      const text = lines(outline)
      const at = text.indexOf('tile body text [data-tile-name="body"] dash-text')
      expect(text[at + 1]).toBe('  ::part(body) no parts inside (wippy-markdown)')
      expect(outline.text).not.toContain('paragraph')
      expect(outline.text).not.toContain('Markdown text')
    })

    it('goes through slots and nested shadow roots: slotted parts, exported parts, and no hidden ones', () => {
      const text = lines(outline)
      const at = text.indexOf('tile detail demo.slot [data-tile-name="detail"] dash-slot')
      // The tile declares the final names `badge` and `alias` of `chip`, so both print. `chip:customer-123` is not declared, and neither is `also`.
      expect(text.slice(at + 1)).toEqual([
        '  nested outline-card no parts inside',
        '    ::part(note)',
        '  nested outline-badges',
        '    ::part(badge)',
        '    ::part(alias)',
      ])
      // A part of a nested shadow tree that no host exports, an alias of a part that the tile does not declare, a fallback of a slot with content, and an element that no slot takes.
      for (const hidden of ['private', 'inner-frame', 'fallback', 'hidden-chip', 'chip', 'also', 'lost', 'customer-123'])
        expect(outline.text).not.toContain(`::part(${hidden}`)
    })

    it('drops probes, texts for screen readers, wrappers, the chrome of the frame and all page text', () => {
      for (const forbidden of [
        'probe', 'sr', 'Forty-two', 'screen readers', 'canvas', 'figure', 'dash-probe', 'frame__', 'p-card', 'frame--', 'footer', 'Live data',
        'Calls by model', 'Messages by day', 'Slotted note', 'Model', 'Fallback', 'row0', 'col 0', 'Forty',
        // A part name that the tile derives from data, and its text, never reach the agent: the tile does not declare it.
        'customer-123', 'Acme',
      ])
        expect(outline.text, forbidden).not.toContain(forbidden)
      // Boxes that draw nothing (no size, 1 px by 1 px, display: none) are dropped, even with a part name.
      for (const hidden of ['probe', 'gone', 'reader-copy'])
        expect(outline.text).not.toContain(`::part(${hidden}`)
      // Every line is a page line, a tile line or a part or nested component line.
      for (const line of lines(outline))
        expect(line, line).toMatch(/^(page |tile |header | {2,}(::part\(|nested ))/)
      // A chart with probes of no size and a hidden copy of its data has the same parts as its title.
      const text = lines(outline)
      const at = text.indexOf('tile trend chart [data-tile-name="trend"] dash-chart')
      expect(text[at + 1]).toMatch(/^ {2}::part\(title\) fs=15\/600$/)
      expect(text[at + 2]).toMatch(/^(tile|header) /)
    })

    it('gives every selector and every part name that the page CSS can use', async () => {
      const checked: Array<{ selector: string, found: number, parts: string[], missing: string[] }> = await page.evaluate((text: string) => {
        const root = document.querySelector('test-board')!.shadowRoot!
        const out: Array<{ selector: string, found: number, parts: string[], missing: string[] }> = []
        let current: { selector: string, host: Element | null, parts: string[], missing: string[] } | undefined
        for (const line of text.split('\n')) {
          const tileLine = /^(?:tile|header) \S+ \S+ (\[[^\]]+\] \S+)/.exec(line)
          if (tileLine) {
            const selector = tileLine[1]
            const found = root.querySelectorAll(selector)
            current = { selector, host: found[0] ?? null, parts: [], missing: [] }
            out.push({ selector, found: found.length, parts: current.parts, missing: current.missing })
          }
          const part = /^ {2}::part\(([\w-]+)\)/.exec(line)
          if (part && current?.host) {
            // Page CSS reaches the tile's own parts and the parts that its nested components forward.
            const own = current.host.shadowRoot?.querySelector(`[part~="${part[1]}"]`)
            const forwarded = [...current.host.shadowRoot!.querySelectorAll('[exportparts]')].some(host => (host.getAttribute('exportparts') ?? '').split(',').some(pair => pair.split(':').pop()!.trim() === part[1]))
            if (own || forwarded)
              current.parts.push(part[1])
            else
              current.missing.push(part[1])
          }
        }
        return out
      }, outline.text)
      expect(checked.map(item => item.selector)).toEqual([
        '[data-tile-name="model"] dash-select', '[data-tile-name="revenue"] dash-kpi', '[data-tile-name="sessions"] dash-kpi',
        '[data-tile-name="calls"] dash-table', '[data-tile-name="body"] dash-text', '[data-tile-name="trend"] dash-chart', '[data-tile-name="detail"] dash-slot',
      ])
      // Each selector names one element, and no part that the outline names is missing.
      for (const item of checked) {
        expect(item.found, item.selector).toBe(1)
        expect(item.missing, item.selector).toEqual([])
      }
    })

    it('stays small for a real page of six tiles and a control, and reports the size', () => {
      // The size is part of the evidence of T276: the outline of this page is well under the cap.
      console.log(`outline of 7 tile frames: ${Buffer.byteLength(outline.text)} bytes of text, ${bytes(outline)} bytes as JSON, ${lines(outline).length} lines\n${outline.text}`)
      expect(Buffer.byteLength(outline.text)).toBeLessThan(2000)
    })
  })

  it('outlines the same page at 390 px, and every tile and the header control are in it', async () => {
    const outline = await mount(attributes({ 'inspect-width': '390' }), 7)
    expect(outline).toMatchObject({ version: 1, width: 390, theme: 'light', revision: 7, truncated: false })
    expect(lines(outline)[0]).toBe('page 390 light rev 7')
    expect(lines(outline).filter(line => /^(tile|header) /.test(line))).toHaveLength(7)
    expect(lines(outline)[1]).toMatch(/^header model /)
  }, 90_000)

  it('outlines the dark theme: the page says dark, theme colours keep their custom property and other colours change', async () => {
    const light = await mount(attributes({ 'inspect-width': '1440' }), 7, 'light')
    const dark = await mount(attributes({ 'inspect-width': '1440' }), 7, 'dark')
    expect(dark).toMatchObject({ version: 1, width: 1440, theme: 'dark', revision: 7 })
    expect(lines(dark)[0]).toBe('page 1440 dark rev 7')
    const delta = (outline: Outline) => lines(outline).find(line => line.includes('::part(delta)'))
    expect(delta(light)).toBe('  ::part(delta) c=#1a7f37')
    expect(delta(dark)).toBe('  ::part(delta) c=#3fb950')
    // The muted label is the theme token in both themes, so the same words work in both.
    expect(lines(dark)).toContain('  ::part(label) c=--p-text-muted-color fs=14/500')
    expect(lines(light)).toContain('  ::part(label) c=--p-text-muted-color fs=14/500')
  }, 120_000)

  it('measures the outline of a realistic page of fourteen tiles and a control', async () => {
    // A story page as the agent builds them: a hero KPI and four more, a stats strip, two charts, a ring, two tables and a note.
    const realistic: Record<string, ReturnType<typeof tile> & { param?: string }> = {
      hero: tile('dash-kpi', 'kpi', 'hero-calls', 3),
      kpi_a: tile('dash-kpi', 'kpi', 'kpi-sessions', 1),
      kpi_b: tile('dash-kpi', 'kpi', 'kpi-users', 1),
      kpi_c: tile('dash-kpi', 'kpi', 'kpi-success', 1),
      kpi_d: tile('dash-kpi', 'kpi', 'kpi-latency', 1),
      strip: tile('dash-stats', 'stats', 'reading-strip'),
      trend: tile('dash-chart', 'chart', 'messages-by-day'),
      cost: tile('dash-chart', 'chart', 'cost-by-model'),
      ring: tile('dash-echarts', 'chart.echarts', 'adoption'),
      models: tile('dash-table', 'table', 'usage-by-model'),
      recent: tile('dash-table', 'table', 'recent-sessions'),
      note: tile('dash-text', 'text', 'summary'),
      timeline: tile('dash-slot', 'demo.run_timeline', 'run-timeline'),
      split: tile('dash-chart', 'chart', 'share-by-team'),
      model: { ...tile('dash-select', 'control.select', 'model-filter'), param: 'model' },
    }
    const grid = Object.keys(realistic).filter(id => id !== 'model')
    const outline = await mount(attributes({
      'inspect-width': '1440',
      'layout': JSON.stringify(layoutOf(grid, '120px')),
      'tiles': JSON.stringify(realistic),
    }), 15)
    console.log(`realistic page: ${lines(outline).length} lines, ${Buffer.byteLength(outline.text)} bytes of text, ${bytes(outline)} bytes as JSON\n${outline.text}`)
    expect(outline.truncated).toBe(false)
    expect(lines(outline).filter(line => /^(tile|header) /.test(line))).toHaveLength(15)
    expect(bytes(outline)).toBeLessThan(CAP / 2)
  }, 120_000)

  it('trims whole tiles from the end at the cap and says so', async () => {
    // 90 tiles that differ in colour, so none folds. Their names are long, so the page is over the cap.
    const ids = Array.from({ length: 90 }, (_, i) => `a_tile_with_a_rather_long_name_${String(i).padStart(2, '0')}`)
    const tiles = Object.fromEntries(ids.map((id, i) => [id, tile('dash-kpi', 'kpi', id.replace(/_/g, '-'), i + 1)]))
    const outline = await mount(attributes({
      'inspect-width': '1440',
      'layout': JSON.stringify(layoutOf(ids, '60px')),
      'tiles': JSON.stringify(tiles),
      'header': '{}',
    }), 90)
    expect(outline.truncated).toBe(true)
    expect(bytes(outline)).toBeLessThanOrEqual(CAP)
    expect(bytes(outline)).toBeGreaterThan(CAP - 1000)
    const text = lines(outline)
    const names = text.filter(line => line.startsWith('tile ')).map(line => line.split(' ')[1])
    // A prefix of the tiles in document order, each whole: the last tile still has its parts.
    expect(names.length).toBeGreaterThan(10)
    expect(names.length).toBeLessThan(90)
    expect(names).toEqual(ids.slice(0, names.length).map(id => id.replace(/_/g, '-')))
    expect(text[text.length - 1]).toMatch(/^ {2}::part\(tone-good\) c=#[0-9a-f]{6}$/)
    expect(text.filter(line => line.includes('::part(value)'))).toHaveLength(names.length)
    expect(text.filter(line => line.includes('::part(delta)'))).toHaveLength(names.length)
  }, 180_000)

  it('builds the outline on request only, and no tile sees a mutation from it or from the ticks of inspect mode', async () => {
    await open(attributes({ 'inspect-width': '1440' }), 7)
    // A chart tile watches its own tree from now on, through four ticks of inspect mode (one each 500 ms) and two requests.
    await page.evaluate(() => {
      const root = document.querySelector('test-board')!.shadowRoot!
      const chart = root.querySelector('[data-tile-name="trend"] dash-chart')!
      const seen: string[] = []
      const observer = new MutationObserver(records => seen.push(...records.map(record => `${record.type}:${[...record.addedNodes, ...record.removedNodes].map(node => node.nodeName).join(',')}`)))
      observer.observe(chart.shadowRoot!, { subtree: true, childList: true, attributes: true, characterData: true })
      ;(window as unknown as { mutations: string[] }).mutations = seen
    })
    await page.waitForTimeout(2300)
    expect(await page.evaluate(() => document.querySelector('test-board')!.shadowRoot!.querySelector('.board')!.hasAttribute('data-page-outline'))).toBe(false)
    expect(await request()).toContain('tile trend chart')
    expect(await request()).toContain('tile trend chart')
    await page.waitForTimeout(300)
    expect(await page.evaluate(() => (window as unknown as { mutations: string[] }).mutations)).toEqual([])
  }, 60_000)

  it('names theme tokens in the style context of the tile, also when the tile overrides one', async () => {
    const tiles = {
      plain: tile('dash-kpi', 'kpi', 'plain', 2),
      own: tile('dash-kpi', 'kpi', 'own', 3, { override: true }),
    }
    const outline = await mount(attributes({
      'inspect-width': '1440',
      'layout': JSON.stringify(layoutOf(['plain', 'own'])),
      'tiles': JSON.stringify(tiles),
      'header': '{}',
    }), 2)
    const labels = lines(outline).filter(line => line.startsWith('  ::part(label)'))
    // The tile that sets --p-text-muted-color on itself draws red, and red is its own token, not a hex colour.
    expect(labels).toEqual(['  ::part(label) c=--p-text-muted-color fs=14/500', '  ::part(label) c=--p-text-muted-color fs=14/500'])
    expect(outline.text).not.toContain('#ff0000')
  }, 90_000)

  it('uses the tile id in the selector and in a same-as line when tile names collide', async () => {
    const tiles = {
      twin_a: tile('dash-kpi', 'kpi', 'twin', 1),
      twin_b: tile('dash-kpi', 'kpi', 'twin', 1),
    }
    const outline = await mount(attributes({
      'inspect-width': '1440',
      'layout': JSON.stringify(layoutOf(['twin_a', 'twin_b'])),
      'tiles': JSON.stringify(tiles),
      'header': '{}',
    }), 2)
    const text = lines(outline)
    expect(text).toContain('tile twin kpi [data-tile-id="twin_a"] dash-kpi')
    expect(text).toContain('tile twin kpi [data-tile-id="twin_b"] dash-kpi same as twin_a')
  }, 90_000)

  it('maps a control character in a tile name or id to a space, and names the tile by its id when the name changed', async () => {
    await load()
    const text: string = await page.evaluate(() => {
      const w = window as unknown as { buildOutline: (root: Element, meta: object) => { text: string } }
      const board = document.createElement('div')
      board.className = 'board'
      for (const [id, name] of [['tab-id', 'tab\tname'], ['q-id', 'ok"q'], ['odd\u0007id', 'odd\u0001 "quoted"\nname\u007f']]) {
        board.insertAdjacentHTML('beforeend', '<div class="frame" data-tile-type="kpi"><div class="frame__tile"></div></div>')
        board.lastElementChild!.setAttribute('data-tile-id', id)
        board.lastElementChild!.setAttribute('data-tile-name', name)
      }
      document.body.append(board)
      return w.buildOutline(board, { width: 1440, theme: 'light', revision: 1 }).text
    })
    expect(text.split('\n').slice(1)).toEqual([
      // The printed name differs from the attribute (a tab), so the id selects the tile.
      'tile tab_name kpi [data-tile-id="tab-id"]',
      // A quote is escaped, and the selector still matches the attribute.
      'tile ok"q kpi [data-tile-name="ok\\"q"]',
      'tile odd_"quoted"_name_ kpi [data-tile-id="odd id"]',
    ])
    // eslint-disable-next-line no-control-regex
    expect(text.replace(/\n/g, '')).not.toMatch(/[\u0000-\u001f\u007f]/)
  }, 60_000)

  it('walks slots and shadow roots in the flat tree and finds inline and display: contents elements', async () => {
    await load()
    const walked = await page.evaluate(() => {
      const w = window as unknown as { composedElements: (start: Element, scrolls?: boolean, flat?: boolean) => Generator<{ element: Element }> }
      const host = document.createElement('div')
      host.id = 'host'
      host.innerHTML = '<p id="taken" slot="a">taken</p><p id="untaken" slot="nowhere">untaken</p><p id="default">default</p>'
      const shadow = host.attachShadow({ mode: 'open' })
      shadow.innerHTML = '<div id="wrap" style="display:contents"><slot name="a"><i id="fallback-a">fallback a</i></slot>'
        + '<slot name="b"><i id="fallback-b" style="display:inline">fallback b</i></slot><slot></slot><span id="inline">inline</span></div>'
      document.body.append(host)
      // A slot that holds only text shows that text, not its fallback.
      const textOnly = document.createElement('div')
      textOnly.id = 'text-only'
      textOnly.textContent = 'only text'
      textOnly.attachShadow({ mode: 'open' }).innerHTML = '<slot><i id="never-shown">fallback</i></slot>'
      document.body.append(textOnly)
      const names = (flat: boolean, start: Element = host) => [...w.composedElements(start, false, flat)].map(({ element }) => element.id || element.localName)
      return { flat: names(true), plain: names(false), textOnly: names(true, textOnly) }
    })
    expect(walked.textOnly).toEqual(['text-only', 'slot'])
    // The flat tree: the host, its shadow tree in order, each slot with what it shows, and nothing that no slot takes.
    expect(walked.flat).toEqual(['host', 'wrap', 'slot', 'taken', 'slot', 'fallback-b', 'slot', 'default', 'inline'])
    // The plain walk skips a box that has no client size (it never reaches into `display: contents`), and it visits light children as they are.
    expect(walked.plain).toEqual(['host', 'taken', 'default'])
  }, 60_000)

  it('gives no outline for a request to a board that is not in inspect mode', async () => {
    await open(attributes(), 7)
    await page.waitForTimeout(800)
    // The board answers the request of a capture only in inspect mode.
    expect(await request()).toBe('')
  }, 60_000)
})

