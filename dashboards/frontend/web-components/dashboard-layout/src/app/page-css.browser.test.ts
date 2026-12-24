// SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
import { readFileSync } from 'node:fs'
import { createRequire } from 'node:module'
import { resolve } from 'node:path'
import vue from '@vitejs/plugin-vue'
import { build } from 'vite'
import type { Plugin } from 'vite'
import { afterAll, beforeAll, describe, expect, it } from 'vitest'

// Chromium checks of the page CSS (Wave 2.0, task T204). The test bundles the real board (board-shell.vue,
// dashboard-board.vue, tile-frame.vue), the real layout package and the real CSS with the harness of inspect mode
// (inspect.harness.ts), and loads the bundle into a page. The harness element turns each attribute of the props
// schema into a prop, so `page-css` reaches the board as it does in the app. Only the Host packages are replaced.
// The checks need Chromium, so they run when DASHBOARDS_PLAYWRIGHT_PACKAGE is set, like the other browser tests.

const PLAYWRIGHT = process.env.DASHBOARDS_PLAYWRIGHT_PACKAGE
const STUBS = resolve('src/app/inspect.stubs.ts')
const HOST = { left: 300, top: 220, width: 900, height: 560 }
const OUTLINE = '.board [data-tile-name="x"] { outline: 3px solid red }'

/** Turns the layout package's `import './style.css'` into an empty module, as vite.config.ts does. */
function layoutCssToShadowRoot(): Plugin {
  const empty = '\0page-css-test:empty-css'
  return {
    name: 'page-css-test:layout-css',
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
      lib: { entry: resolve('src/app/page-css.harness.ts'), formats: ['iife'], name: 'PageCssHarness', fileName: () => 'harness.js' },
    },
  })
  const output = (Array.isArray(result) ? result[0] : result as { output: Array<{ type: string, code?: string }> }).output
  const chunk = output.find(item => item.type === 'chunk') as { code: string } | undefined
  if (!chunk)
    throw new Error('The harness bundle has no chunk')
  return chunk.code
}

// The limit only stops a hung build. A Vite build takes about 2 s on a laptop, but much longer on a loaded
// shared CI runner or a Docker bind mount, and a 30 s limit failed there.
it('bundles the real board and KPI fixture before Chromium runs', async () => {
  expect(await bundle()).toContain('test-render-kpi')
}, 120_000)

const tile = (name: string) => ({ tag: 'test-tile', tile: 'test.tile', tile_major: 1, name, options: { kind: 'plain' }, data: {} })

const LAYOUT = {
  row_height: 'fixed',
  layouts: {
    default: { direction: 'vertical', children: [{ panel: 'a', size: '200px' }, { panel: 'b', size: '200px' }] },
  },
}

function attributes(extra: Record<string, string> = {}): Record<string, string> {
  return {
    'page-id': 'demo_page',
    'page-name': 'demo-page',
    'page-url': '/api/v1/dashboards/pages/demo_page',
    'page-revision': '7',
    'layout': JSON.stringify(LAYOUT),
    'tiles': JSON.stringify({ a: tile('x'), b: tile('y') }),
    'params': '{}',
    'frame': JSON.stringify({ x: 44, y: 68, padding: 10 }),
    'widths': JSON.stringify({ default: 0, md: 640, lg: 1024, xl: 1440 }),
    ...extra,
  }
}

// Sentinels outside the host of the board: left, right, above and below it. They come first in the document, so a
// board that paints outside its host would paint over them and take the hits.
const SENTINELS: Record<string, [number, number]> = { left: [120, 480], right: [1380, 480], above: [700, 60], below: [700, 920] }

describe.skipIf(!PLAYWRIGHT)('the page CSS of the board in Chromium', () => {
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

  /** A clean page with the sentinels, a light-DOM decoy that has the same names as the board, and one board. */
  async function mount(attrs: Record<string, string>, extraBoards = 0, frameCount = 2) {
    await page.goto('about:blank')
    await page.setContent(`<!doctype html><html><head><style>html,body{margin:0}</style></head><body><script>${code.replace(/<\/script/g, '<\\/script')}</script></body></html>`)
    await page.evaluate(({ attrs, sentinels, host, extraBoards }: { attrs: Record<string, string>, sentinels: Record<string, [number, number]>, host: typeof HOST, extraBoards: number }) => {
      for (const [name, [x, y]] of Object.entries(sentinels)) {
        const sentinel = document.createElement('button')
        sentinel.id = `sentinel-${name}`
        sentinel.style.cssText = `position:absolute;left:${x - 50}px;top:${y - 20}px;width:100px;height:40px`
        document.body.append(sentinel)
      }
      // The decoy is in the document, outside every shadow root. A page rule must never reach it.
      const decoy = document.createElement('div')
      decoy.className = 'board'
      decoy.innerHTML = '<div data-tile-name="x" id="decoy-tile">decoy</div>'
      decoy.style.cssText = 'position:absolute;left:0;top:0'
      document.body.append(decoy)
      const wrap = document.createElement('div')
      wrap.style.cssText = `position:absolute;left:${host.left}px;top:${host.top}px;width:${host.width}px;height:${host.height}px`
      const board = document.createElement('test-board')
      board.style.cssText = 'display:block;width:100%;height:100%'
      for (const [name, value] of Object.entries(attrs))
        board.setAttribute(name, value)
      wrap.append(board)
      document.body.append(wrap)
      // A second board of the same page, with no page CSS: its shadow root is a different scope.
      for (let i = 0; i < extraBoards; i++) {
        const other = document.createElement('test-board')
        other.id = 'other-board'
        other.style.cssText = 'display:block;position:absolute;left:0;top:0;width:500px;height:400px;visibility:hidden'
        for (const [name, value] of Object.entries({ ...attrs, 'page-css': '' }))
          other.setAttribute(name, value)
        document.body.append(other)
      }
    }, { attrs, sentinels: SENTINELS, host: HOST, extraBoards })
    await page.waitForFunction((count: number) => {
      const frames = document.querySelector('body > div > test-board')?.shadowRoot?.querySelectorAll('.frame[data-tile-id]')
      return frames !== undefined && frames.length === count && [...frames].every(frame => !['loading', 'loading-component'].includes(frame.getAttribute('data-frame-status') ?? 'loading'))
    }, frameCount, { timeout: 15_000 })
    await page.waitForTimeout(400)
  }

  const frameStyle = (name: string) => page.evaluate((tileName: string) => {
    const root = document.querySelector('body > div > test-board')!.shadowRoot!
    const frame = root.querySelector<HTMLElement>(`.frame[data-tile-name="${tileName}"]`)!
    const style = getComputedStyle(frame)
    const rect = frame.getBoundingClientRect()
    return { outlineWidth: style.outlineWidth, outlineStyle: style.outlineStyle, outlineColor: style.outlineColor, rect: [rect.x, rect.y, rect.width, rect.height] }
  }, name)

  it('keeps the Wippy Card radius without a dashboard override', async () => {
    await mount(attributes())
    const radii = await page.locator('test-board').evaluate((host: HTMLElement) => {
      const root = host.shadowRoot!
      document.dispatchEvent(new CustomEvent('test-render-card-styles', { detail: root }))
      const card = document.createElement('div')
      card.className = 'p-card'
      root.append(card)
      return [card, root.querySelector('.frame__card')!].map(element => getComputedStyle(element).borderRadius)
    })
    expect(radii).toEqual(['12px', '12px'])
  })

  it('uses a wrapper with no box when the host supplies the only header content', async () => {
    await mount(attributes({
      'host-header': 'true',
      'page-title': 'Usage',
      'header': JSON.stringify({ subtitle: 'Current scope' }),
      'params': JSON.stringify({ model: { type: 'select', from_path: 0 } }),
    }))
    const host = page.locator('test-board')
    const wrapper = host.locator('.board__top')
    expect(await wrapper.evaluate((element: HTMLElement) => getComputedStyle(element).display)).toBe('contents')
    expect(await wrapper.boundingBox()).toBeNull()

    await host.evaluate((element: HTMLElement) => element.setAttribute('sub-path', '/mini'))
    await wrapper.locator('[data-selection-value]').waitFor()
    expect(await wrapper.locator('[data-selection-value]').textContent()).toBe('mini')
  })

  it('applies card and header defaults, then host values and page CSS', async () => {
    await mount(attributes({ 'page-title': 'Usage', 'header': JSON.stringify({ subtitle: 'Current scope' }) }))
    const host = page.locator('body > div > test-board')
    const style = (selector: string, property: string) => host.locator(selector).first().evaluate(
      (element: HTMLElement, name: string) => getComputedStyle(element).getPropertyValue(name), property,
    )
    await host.evaluate((element: HTMLElement) => {
      document.dispatchEvent(new CustomEvent('test-render-card-styles', { detail: element.shadowRoot }))
      element.parentElement!.classList.add('w-theme-light')
      element.style.fontSize = '16px'
      element.style.setProperty('--p-content-border-color', 'rgb(80, 90, 100)')
    })
    expect(await style('.frame__card', 'border-radius')).toBe('12px')
    expect(await style('.frame__card', 'border-top-width')).toBe('0px')
    expect(await style('.board__title', 'font-size')).toBe('28px')
    expect(await style('.board__subtitle', 'font-size')).toBe('16px')

    await host.evaluate((element: HTMLElement) => {
      element.parentElement!.classList.replace('w-theme-light', 'w-theme-dark')
    })
    await host.locator('[data-board-theme="dark"]').waitFor()
    expect(await style('.frame__card', 'border-top')).toBe('1px solid rgb(80, 90, 100)')

    await host.evaluate((element: HTMLElement) => {
      element.style.setProperty('--dash-frame-radius', '14px')
      element.style.setProperty('--dash-frame-border', '2px dashed red')
      element.style.setProperty('--dash-header-title-size', '17px')
      element.style.setProperty('--dash-header-subtitle-size', '13px')
    })
    expect(await style('.frame__card', 'border-radius')).toBe('12px')
    expect(await style('.frame__card', 'border-top')).toBe('2px dashed rgb(255, 0, 0)')
    expect(await style('.board__title', 'font-size')).toBe('17px')
    expect(await style('.board__subtitle', 'font-size')).toBe('13px')

    const hostCss = '.board .frame__card { border-radius: 18px; }'
    await host.evaluate((element: HTMLElement, css: string) => element.setAttribute('page-css', css), hostCss)
    await host.locator('[data-page-css]').waitFor({ state: 'attached' })
    expect(await style('.frame__card', 'border-radius')).toBe('18px')

    await host.evaluate((element: HTMLElement, css: string) => element.setAttribute('page-css', `
      ${css}
      .board[data-page-name="demo-page"] {
        --dash-frame-border: 3px dotted blue;
        --dash-header-title-size: 19px;
        --dash-header-subtitle-size: 15px;
      }
      .board .frame__card { border-radius: 20px; }
    `), hostCss)
    await host.locator('[data-page-css]').waitFor({ state: 'attached' })
    expect(await style('.frame__card', 'border-radius')).toBe('20px')
    expect(await style('.frame__card', 'border-top')).toBe('3px dotted rgb(0, 0, 255)')
    expect(await style('.board__title', 'font-size')).toBe('19px')
    expect(await style('.board__subtitle', 'font-size')).toBe('15px')
  })

  it('uses a nearer light theme inside a dark parent', async () => {
    await mount(attributes())
    const host = page.locator('test-board')
    await host.evaluate((element: HTMLElement) => element.parentElement!.classList.add('w-theme-dark'))
    await host.locator('[data-board-theme="dark"]').waitFor()
    await host.evaluate((element: HTMLElement) => element.classList.add('w-theme-light'))
    await host.locator('[data-board-theme="light"]').waitFor()
    const border = await host.locator('.frame__card').first().evaluate(
      (element: HTMLElement) => getComputedStyle(element).borderTopWidth,
    )
    expect(border).toBe('0px')
  })

  it('signals changed page CSS and revision after updating the inspect board', async () => {
    await mount(attributes({ 'inspect-width': '768', 'page-css': OUTLINE }))
    const observed = await page.evaluate(async () => {
      const host = document.querySelector('body > div > test-board')!
      const root = host.shadowRoot!
      const changes: [string | null, boolean][] = []
      const collect = () => changes.push([
        root.querySelector('.board')!.getAttribute('data-page-revision'),
        root.querySelector('[data-page-css]') !== null,
      ])
      root.addEventListener('dash-page-colors', collect)
      host.removeAttribute('page-css')
      await new Promise(resolve => requestAnimationFrame(resolve))
      host.setAttribute('page-revision', '8')
      await new Promise(resolve => requestAnimationFrame(resolve))
      root.removeEventListener('dash-page-colors', collect)
      return changes
    })
    expect(observed).toEqual([['7', false], ['8', false]])
  })

  it.skipIf(!process.env.DASHBOARDS_DEMO_THEME)('inherits a page CSS KPI hook through an Ultraviolet frame', async () => {
    const theme = readFileSync(process.env.DASHBOARDS_DEMO_THEME || '', 'utf8')
    const tileStyles = readFileSync('../dash-tiles/src/styles.css', 'utf8').replace(/^@import[^\n]+\n/gm, '')
    await mount(attributes({
      'page-url': '/api/v1/dashboards/pages/demo_ultraviolet',
      'page-css': '.board [data-tile-name="x"] { --dash-kpi-value-color: rgb(17, 91, 137) }',
    }))
    await page.evaluate(({ theme, tileStyles }: { theme: string, tileStyles: string }) => {
      const root = document.querySelector('body > div > test-board')!.shadowRoot!
      const themeSheet = document.createElement('style')
      themeSheet.textContent = theme
      root.prepend(themeSheet)
      for (const tile of root.querySelectorAll('.frame test-tile')) {
        document.dispatchEvent(new CustomEvent('test-render-kpi', { detail: tile }))
        const style = document.createElement('style')
        style.textContent = tileStyles
        tile.shadowRoot!.prepend(style)
      }
    }, { theme, tileStyles })
    const figure = (name: string) => page.locator(`test-board .frame[data-tile-name="${name}"] .dash-kpi__value--affixed`)
    const reading = figure('x')
    await reading.waitFor({ state: 'visible' })
    expect(await reading.textContent()).toBe('1,240,000\u202Fcalls')
    const color = (name: string) => figure(name).evaluate((value: Element) => getComputedStyle(value).color)
    expect(await color('x')).toBe('rgb(17, 91, 137)')
    expect(await color('y')).not.toBe('rgb(17, 91, 137)')
  })

  // T278a: the lead series of a chart takes the hero accent of its frame, and a canvas needs the colour as text. The real
  // chart tiles run in the frames of a mounted board. `wippy-chartjs` and `wippy-echarts` are not defined in this harness,
  // so the test reads the colour inputs that the tiles hand to them: the `data` of Chart.js and the `palette` of ECharts.
  it('hands the hero accent to the plotters when the emphasis, the theme or the page accent changes at one revision', async () => {
    const tileStyles = readFileSync('../dash-tiles/src/styles.css', 'utf8').replace(/^@import[^\n]+\n/gm, '')
    const layout = { row_height: 'fixed', layouts: { default: { direction: 'vertical', children: [
      { panel: 'a', size: '200px' }, { panel: 'b', size: '200px' }, { panel: 'c', size: '200px' },
    ] } } }
    const tiles = (emphasis: string) => JSON.stringify(Object.fromEntries(['a', 'b', 'c'].map(id => [id, { ...tile(id), emphasis }])))
    await mount(attributes({ layout: JSON.stringify(layout), tiles: tiles('default') }), 0, 3)
    await page.evaluate(() => {
      document.documentElement.style.setProperty('--p-primary-color', 'rgb(200, 0, 0)')
      document.documentElement.style.setProperty('--dash-chart-1', 'rgb(100, 0, 100)')
    })
    await page.evaluate(({ tileStyles }: { tileStyles: string }) => {
      const root = document.querySelector('body > div > test-board')!.shadowRoot!
      const kinds = ['chartjs', 'line', 'ring']
      root.querySelectorAll('.frame test-tile').forEach((tile, i) => {
        const style = document.createElement('style')
        style.textContent = `:host{display:block}${tileStyles}`
        tile.shadowRoot!.replaceChildren(style)
        document.dispatchEvent(new CustomEvent('test-render-chart', { detail: { tile, kind: kinds[i] } }))
      })
    }, { tileStyles })
    // The first series of each plotter: Chart.js `data`, then the ECharts `palette` of a line and of a ring.
    const inputs = () => page.evaluate(() => {
      const root = document.querySelector('body > div > test-board')!.shadowRoot!
      const [chart, line, ring] = [...root.querySelectorAll('.frame test-tile')].map(tile => tile.shadowRoot!)
      const palette = (shadow: ShadowRoot) => JSON.parse(shadow.querySelector('wippy-echarts')?.getAttribute('palette') ?? '[]')[0]
      return {
        chartjs: JSON.parse(chart.querySelector('wippy-chartjs')?.getAttribute('data') ?? '{}').datasets?.[0]?.borderColor,
        line: palette(line),
        swatch: getComputedStyle(chart.querySelector('.dash-chart__swatch')!).backgroundColor,
        ring: palette(ring),
        revision: document.querySelector('body > div > test-board')!.getAttribute('page-revision'),
        emphasis: [...root.querySelectorAll('.frame')].map(frame => frame.getAttribute('data-emphasis')),
      }
    })
    const settle = () => page.waitForTimeout(300)
    await page.waitForFunction(() => document.querySelector('body > div > test-board')!.shadowRoot!.querySelector('.frame test-tile')!.shadowRoot!.querySelector('wippy-chartjs'), undefined, { timeout: 10_000 })
    await settle()
    const slot = await inputs()
    expect(slot.emphasis).toEqual(['default', 'default', 'default'])
    expect(slot.chartjs).toBe('rgb(100, 0, 100)')
    expect(slot.line).toBe('rgb(100, 0, 100)')
    expect(slot.ring).toBe('rgb(100, 0, 100)')

    // The same revision, a new emphasis: the plotters read the accent.
    await page.evaluate((hero: string) => document.querySelector('body > div > test-board')!.setAttribute('tiles', hero), tiles('hero'))
    await settle()
    const hero = await inputs()
    expect(hero.swatch).toBe('rgb(200, 0, 0)')
    expect(hero.revision).toBe('7')
    expect(hero.emphasis).toEqual(['hero', 'hero', 'hero'])
    expect({ chartjs: hero.chartjs, line: hero.line, ring: hero.ring }).toEqual({ chartjs: 'rgb(200, 0, 0)', line: 'rgb(200, 0, 0)', ring: 'rgb(200, 0, 0)' })

    // A theme switch: the accent of the theme changes, and the root element signals it.
    await page.evaluate(() => {
      document.documentElement.style.setProperty('--p-primary-color', 'rgb(0, 0, 200)')
      document.documentElement.setAttribute('data-theme', 'dark')
    })
    await settle()
    const dark = await inputs()
    expect({ chartjs: dark.chartjs, line: dark.line, ring: dark.ring }).toEqual({ chartjs: 'rgb(0, 0, 200)', line: 'rgb(0, 0, 200)', ring: 'rgb(0, 0, 200)' })

    // A page accent on the board wins over the hero accent.
    await page.evaluate(() => document.querySelector('body > div > test-board')!.setAttribute('page-css', '.board { --dash-chart-accent: rgb(0, 150, 0) }'))
    await settle()
    const accent = await inputs()
    expect({ chartjs: accent.chartjs, line: accent.line, ring: accent.ring }).toEqual({ chartjs: 'rgb(0, 150, 0)', line: 'rgb(0, 150, 0)', ring: 'rgb(0, 150, 0)' })

    // Back to the default emphasis at the same revision, and no page accent: the slot colours return.
    await page.evaluate((plain: string) => {
      const board = document.querySelector('body > div > test-board')!
      board.removeAttribute('page-css')
      board.setAttribute('tiles', plain)
    }, tiles('default'))
    await settle()
    const back = await inputs()
    expect(back.revision).toBe('7')
    expect({ chartjs: back.chartjs, line: back.line, ring: back.ring }).toEqual({ chartjs: 'rgb(100, 0, 100)', line: 'rgb(100, 0, 100)', ring: 'rgb(100, 0, 100)' })
  }, 60_000)

  it('applies a rule to the frame of tile x and to no element outside the shadow root', async () => {
    await mount(attributes(), 0)
    const before = { x: await frameStyle('x'), y: await frameStyle('y') }
    expect(before.x.outlineWidth === '0px' || before.x.outlineStyle === 'none').toBe(true)

    await mount(attributes({ 'page-css': OUTLINE }), 1)
    const x = await frameStyle('x')
    const y = await frameStyle('y')
    expect(x.outlineStyle).toBe('solid')
    expect(x.outlineWidth).toBe('3px')
    expect(x.outlineColor).toBe('rgb(255, 0, 0)')
    // The other tile and the layout do not change.
    expect(y.outlineStyle).toBe(before.y.outlineStyle)
    expect(y.outlineWidth).toBe(before.y.outlineWidth)
    expect(x.rect).toEqual(before.x.rect)
    expect(y.rect).toEqual(before.y.rect)

    const outside = await page.evaluate(() => {
      const shadowRoot = document.querySelector('body > div > test-board')!.shadowRoot!
      const withOutline: string[] = []
      for (const element of document.querySelectorAll('*')) {
        const style = getComputedStyle(element)
        if (style.outlineStyle !== 'none' && style.outlineWidth !== '0px' && !['BUTTON'].includes(element.tagName))
          withOutline.push(`${element.tagName}#${element.id}`)
      }
      const other = document.getElementById('other-board')!.shadowRoot!
      const otherFrame = other.querySelector<HTMLElement>('.frame[data-tile-name="x"]')
      return {
        withOutline,
        decoy: getComputedStyle(document.getElementById('decoy-tile')!).outlineStyle,
        sheetRules: [...document.styleSheets].flatMap(sheet => [...sheet.cssRules].map(rule => rule.cssText)).filter(text => text.includes('data-tile-name')),
        headText: document.head.textContent,
        documentStyles: document.querySelectorAll('style[data-page-css]').length,
        styleInRoot: shadowRoot.querySelectorAll('style[data-page-css]').length,
        otherRoot: other.querySelectorAll('style[data-page-css]').length,
        otherOutline: otherFrame ? getComputedStyle(otherFrame).outlineStyle : 'no frame',
      }
    })
    expect(outside.styleInRoot).toBe(1)
    expect(outside.withOutline, 'no element carries the outline except the frame of tile x').toEqual([])
    expect(outside.decoy).toBe('none')
    expect(outside.sheetRules).toEqual([])
    expect(outside.headText).not.toContain('data-tile-name')
    expect(outside.documentStyles).toBe(0)
    expect(outside.otherRoot).toBe(0)
    expect(outside.otherOutline).toBe('none')
  }, 60_000)

  it('follows the attribute: a new text replaces the old one, and no text removes the element', async () => {
    await mount(attributes({ 'page-css': OUTLINE }))
    await page.evaluate(() => document.querySelector('body > div > test-board')!.setAttribute('page-css', '.board [data-tile-name="x"] { outline: 5px solid blue }'))
    await page.waitForTimeout(150)
    const changed = await frameStyle('x')
    expect(changed.outlineWidth).toBe('5px')
    expect(changed.outlineColor).toBe('rgb(0, 0, 255)')
    await page.evaluate(() => document.querySelector('body > div > test-board')!.removeAttribute('page-css'))
    await page.waitForTimeout(150)
    const removed = await frameStyle('x')
    expect(removed.outlineStyle === 'none' || removed.outlineWidth === '0px').toBe(true)
    expect(await page.evaluate(() => document.querySelector('body > div > test-board')!.shadowRoot!.querySelectorAll('style[data-page-css]').length)).toBe(0)
  }, 60_000)

  it('puts the page style after the styles of the board, so an equal rule of the page wins', async () => {
    await mount(attributes({ 'page-css': '.board .frame { margin-top: 33px }' }))
    const placement = await page.evaluate(() => {
      const root = document.querySelector('body > div > test-board')!.shadowRoot!
      const all = [...root.querySelectorAll('style')]
      const page = root.querySelector('style[data-page-css]')!
      return {
        last: all[all.length - 1] === page,
        marginTop: getComputedStyle(root.querySelector('.frame[data-tile-name="x"]')!).marginTop,
      }
    })
    expect(placement.last).toBe(true)
    expect(placement.marginTop).toBe('33px')
  }, 60_000)

  // Rules that the CSS check lets through and that move the board or a tile out of its box.
  const ESCAPES: Record<string, string> = {
    'an absolute board': '.board { position: absolute; left: -400px; top: -300px; width: 2000px; height: 1500px; background: red }',
    'a transform of the board': '.board { transform: translate(-450px, 300px) scale(2); background: red }',
    'a negative margin of the board': '.board { margin: -300px 0 0 -400px; width: 2000px; height: 1500px; background: red }',
    'a relative offset of the board': '.board { position: relative; left: 1000px; top: 100px; background: red }',
    'an absolute tile': '.board [data-tile-name="x"] { position: absolute; left: -900px; top: -400px; width: 3000px; height: 2000px; background: red }',
    'a transform of a tile': '.board [data-tile-name="x"] { transform: translate(2000px, 1000px) scale(3); background: red }',
  }

  it.each(Object.entries(ESCAPES))('keeps %s inside the box of the board', async (_label, css) => {
    await mount(attributes({ 'page-css': css }))
    const hits = await page.evaluate((sentinels: Record<string, [number, number]>) => Object.fromEntries(
      Object.entries(sentinels).map(([name, [x, y]]) => [name, document.elementFromPoint(x, y)?.id ?? document.elementFromPoint(x, y)?.tagName]),
    ), SENTINELS)
    expect(hits).toEqual({ left: 'sentinel-left', right: 'sentinel-right', above: 'sentinel-above', below: 'sentinel-below' })
  }, 60_000)

  it('keeps the refresh details of a tile working with paint containment', async () => {
    // The refresh details of the first tile open at its refresh control, as a popover in the top layer.
    await mount(attributes({ 'page-css': OUTLINE, 'footer': 'quiet' }))
    const popup = await page.evaluate(async () => {
      const root = document.querySelector('body > div > test-board')!.shadowRoot!
      const host = document.querySelector('body > div > test-board')!.getBoundingClientRect()
      const frame = root.querySelector<HTMLElement>('.frame[data-tile-name="x"]')!
      const button = frame.querySelector<HTMLElement>('[data-tile-refresh]')!
      button.focus()
      await new Promise(done => setTimeout(done, 300))
      const tip = root.querySelector<HTMLElement>('.frame__refresh-details')!
      const t = tip.getBoundingClientRect()
      return { open: tip.matches(':popover-open'), tip: { left: t.left, top: t.top, right: t.right, bottom: t.bottom }, host: { left: host.left, top: host.top, right: host.right, bottom: host.bottom }, w: t.width, h: t.height }
    })
    expect(popup.open).toBe(true)
    expect(popup.w).toBeGreaterThan(50)
    expect(popup.h).toBeGreaterThan(20)
    // Whatever part lies inside the host is visible: the middle of the pop-up is the tip, not another element.
    const hit = await page.evaluate(({ x, y }: { x: number, y: number }) => {
      const root = document.querySelector('body > div > test-board')!.shadowRoot!
      return root.elementFromPoint(x, y)?.className ?? null
    }, { x: (popup.tip.left + popup.tip.right) / 2, y: (popup.tip.top + popup.tip.bottom) / 2 })
    expect(String(hit)).toContain('frame__refresh-details')
  }, 60_000)

  it.each([
    ['positioned board', ''],
    ['positioned board and high-z-index descendants', '.board[data-page-name="x"] { transform: translateY(-48px) } .board * { z-index: 9999 }'],
  ])('leaves inspect mode with a %s', async (_label, descendants) => {
    // The component receives CSS with the board prefix already applied by the compiler.
    const css = `.board[data-page-name="x"] { position: absolute; inset: 0; z-index: 1 } ${descendants}`
    await mount(attributes({ 'page-name': 'x', 'page-css': css, 'inspect-width': '768' }))
    const host = page.locator('body > div > test-board')
    await host.locator('[data-inspect-leave]').click({ timeout: 5000 })
    await host.locator('[data-inspect-shell]').waitFor({ state: 'detached' })
    expect(await host.getAttribute('inspect-width')).toBeNull()
  }, 60_000)

  it.each(['.board', '.board[data-page-name="x"]'])('isolates the tooltip and inspect exit from %s descendants', async (scope) => {
    const css = [
      `${scope} * { scale: 100; opacity: 0; translate: -200vw; pointer-events: none }`,
      `${scope} [popover] { inset: 0; width: 100vw; height: 100vh; max-width: none }`,
      `${scope} [data-inspect-bar] { display: none }`,
      `${scope} [data-inspect-leave] { visibility: hidden; opacity: 0; clip-path: inset(100%) }`,
      // The universal rule would also move the layout skeleton and the content of the tile that holds the focus
      // target. The layout measures its slots with getBoundingClientRect, so the tile would end up millions of px
      // away. That is the tile's own geometry and not the tooltip's. These elements keep their geometry, so the
      // button stays measurable and the anchor check means something.
      `${scope} :is([class*="wippy-layout"], .board__canvas, .frame[data-tile-name="x"], .frame[data-tile-name="x"] *) { scale: none; translate: none }`,
    ].join('\n')
    await mount(attributes({ 'page-name': 'x', 'page-css': css, 'inspect-width': '768', 'footer': 'quiet' }))
    const host = page.locator('body > div > test-board')
    await host.locator('[data-inspect-hidden]').waitFor({ state: 'visible' })
    await host.locator('.frame[data-tile-name="x"] [data-tile-refresh]').evaluate((button: HTMLElement) => {
      button.focus({ preventScroll: true })
    })
    await page.waitForFunction(() => {
      const tip = document.querySelector('body > div > test-board')!.shadowRoot!
        .querySelector<HTMLElement>('.frame__refresh-details:popover-open')
      return tip && Number.parseFloat(tip.style.top) >= 8
    })
    const popup = await host.evaluate((element: HTMLElement) => {
      const root = element.shadowRoot!
      const button = root.querySelector<HTMLElement>('.frame[data-tile-name="x"] [data-tile-refresh]')!
      const tip = root.querySelector<HTMLElement>('.frame__refresh-details:popover-open')!
      const anchor = button.getBoundingClientRect()
      const box = tip.getBoundingClientRect()
      return {
        outsideBoard: tip.closest('.board') === null,
        described: button.getAttribute('aria-describedby') === tip.id,
        visible: root.elementFromPoint(box.x + box.width / 2, box.y + box.height / 2) === tip
          && getComputedStyle(tip).opacity === '1' && getComputedStyle(tip).visibility === 'visible',
        inViewport: box.left >= 0 && box.top >= 0 && box.right <= innerWidth && box.bottom <= innerHeight,
        rightOffset: Math.abs(box.right - anchor.right),
        verticalGap: Math.min(Math.abs(anchor.top - box.bottom), Math.abs(box.top - anchor.bottom)),
      }
    })
    expect(popup).toMatchObject({ outsideBoard: true, described: true, visible: true, inViewport: true })
    expect(popup.rightOffset).toBeLessThan(9)
    expect(popup.verticalGap).toBeLessThan(9)

    await host.locator('[data-inspect-leave]').click()
    await host.locator('[data-inspect-shell]').waitFor({ state: 'detached' })
    expect(await host.getAttribute('inspect-width')).toBeNull()
  }, 60_000)

  it('shows a top-layer pop-up of a tile whole, also where it lies outside the box of the board', async () => {
    // A top-layer element of a tile (as the overlay of a select tile is) that reaches far outside the host box.
    await mount(attributes({ 'page-css': OUTLINE }))
    const hit = await page.evaluate(async () => {
      const root = document.querySelector('body > div > test-board')!.shadowRoot!
      const frame = root.querySelector<HTMLElement>('.frame[data-tile-name="x"]')!
      const pop = document.createElement('div')
      pop.setAttribute('popover', 'manual')
      pop.id = 'overlay-probe'
      pop.style.cssText = 'position:fixed;inset:auto;margin:0;left:700px;top:20px;width:120px;height:80px;background:blue'
      frame.append(pop)
      pop.showPopover()
      await new Promise(done => setTimeout(done, 100))
      const found = document.elementFromPoint(720, 60)
      return { tag: found?.tagName, id: found?.id }
    })
    // The overlay is in the shadow tree of the board, so the document reports the board element. A clipped overlay
    // would give the sentinel or the page.
    expect(hit.tag).toBe('TEST-BOARD')
  }, 60_000)
})
