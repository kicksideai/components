// SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
// @vitest-environment happy-dom
import { readFileSync } from 'node:fs'
import { createRequire } from 'node:module'
import { expect, it } from 'vitest'

// Chromium checks of the surface types and the names for CSS (Wave 1, task T003). The fixture loads the source
// CSS of the board (src/styles.css) and builds the frame markup that frame-surface.vue and tile-frame.vue draw.
// The first block of FRAME_THEME is a copy of the frame rules of the Ultraviolet theme (app/static/theme/
// ultraviolet.css, lines 91-147, 383-398 and 409-424, read on 2026-11-30). The test does not import the app file.

const PLAYWRIGHT = process.env.DASHBOARDS_PLAYWRIGHT_PACKAGE
const BOARD_CSS = readFileSync('src/styles.css', 'utf8').replace(/^@import[^\n]+\n/gm, '')

const FRAME_THEME = `
.p-card,
.frame:not(.frame--inline) {
  position: relative;
  background-color: var(--p-content-background) !important;
  background-image: var(--uv-card-opaque) !important;
  border-radius: var(--p-content-border-radius) !important;
  box-shadow: inset 0 0 0 1px var(--p-content-border-color) !important;
  color: var(--p-text-color) !important;
}
.frame--emphasis-hero,
.frame[data-emphasis="hero"] {
  background-image: var(--uv-card-veil), var(--uv-card-aurora), var(--uv-card-opaque) !important;
  box-shadow: var(--uv-card-shadow) !important;
}
.frame--emphasis-quiet,
.frame[data-emphasis="quiet"] {
  background: transparent !important;
  border-color: transparent !important;
  box-shadow: none !important;
  -webkit-backdrop-filter: none !important;
  backdrop-filter: none !important;
}
.frame--emphasis-hero::after,
.frame[data-emphasis="hero"]::after {
  content: "";
  position: absolute;
  inset: 0;
  z-index: 2;
  border-radius: inherit;
  background-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='180' height='180'%3E%3Cpath fill='%23fff' opacity='.035' d='M0 0h180v180H0z'/%3E%3C/svg%3E");
  pointer-events: none;
}
@supports ((backdrop-filter: blur(18px)) or (-webkit-backdrop-filter: blur(18px))) {
  .p-card,
  .frame:where(:not(.frame--inline):not(.frame--emphasis-quiet):not([data-emphasis="quiet"])) {
    background-color: transparent !important;
    background-image: var(--uv-card-glass) !important;
    -webkit-backdrop-filter: blur(18px);
    backdrop-filter: blur(18px);
  }
  .frame--emphasis-hero,
  .frame[data-emphasis="hero"] {
    background-image: var(--uv-card-veil), var(--uv-card-aurora), var(--uv-card-glass) !important;
  }
}
@media (prefers-reduced-transparency: reduce) {
  .p-card,
  .frame:not(.frame--inline) {
    background-color: var(--p-content-background) !important;
    background-image: var(--uv-card-opaque) !important;
    -webkit-backdrop-filter: none;
    backdrop-filter: none;
  }
  .frame--emphasis-quiet,
  .frame[data-emphasis="quiet"] { background: transparent !important; }
}
@media (forced-colors: active) {
  :is(.p-card, .frame, .frame[data-emphasis], .frame.frame--emphasis-hero, .frame.frame--emphasis-quiet) {
    background: Canvas !important;
    color: CanvasText !important;
    outline: 1px solid CanvasText;
    outline-offset: -1px;
    box-shadow: none !important;
    -webkit-backdrop-filter: none;
    backdrop-filter: none;
  }
  .p-card::before, .p-card::after,
  .frame::before, .frame::after { display: none; }
}
/* Not from the theme: a decoration of the frame on ::before, to show that a plain frame removes it too. */
.frame--emphasis-hero::before {
  content: "";
  position: absolute;
  inset: 0;
  background-image: var(--uv-card-aurora);
  box-shadow: 0 0 6px red;
  -webkit-backdrop-filter: blur(4px);
  backdrop-filter: blur(4px);
}`

// Stand-ins for what the theme and PrimeVue supply, for light and dark.
const TOKENS = `
:root {
  --p-content-background: rgb(255, 255, 255);
  --p-content-border-color: rgb(200, 200, 210);
  --p-content-border-radius: 8px;
  --p-text-color: rgb(20, 20, 30);
  --p-primary-color: rgb(80, 60, 200);
  --p-text-muted-color: rgb(100, 100, 110);
  --p-focus-ring-width: 2px;
  --uv-card-opaque: linear-gradient(rgb(250, 250, 255), rgb(250, 250, 255));
  --uv-card-glass: linear-gradient(rgba(250, 250, 255, .7), rgba(250, 250, 255, .5));
  --uv-card-veil: linear-gradient(rgba(255, 255, 255, .2), rgba(255, 255, 255, .1));
  --uv-card-aurora: linear-gradient(rgba(120, 0, 255, .3), rgba(0, 120, 255, .3));
  --uv-card-shadow: 0 8px 24px rgba(0, 0, 0, .3);
}
@media (prefers-color-scheme: dark) {
  :root {
    --p-content-background: rgb(18, 18, 28);
    --p-content-border-color: rgb(60, 60, 80);
    --p-text-color: rgb(235, 235, 245);
    --uv-card-opaque: linear-gradient(rgb(24, 24, 40), rgb(24, 24, 40));
    --uv-card-glass: linear-gradient(rgba(24, 24, 40, .7), rgba(24, 24, 40, .5));
  }
}
body { margin: 0; background: var(--p-content-background); color: var(--p-text-color); }
.p-card { display: flex; flex-direction: column; border-radius: var(--p-content-border-radius); }
.p-card-body { display: flex; flex-direction: column; padding: 20px; gap: 8px; }
.frame__refresh { appearance: none; border: 0; background: transparent; color: inherit; cursor: pointer; }`

interface Tile { id: string, name?: string, surface?: string, base?: 'card' | 'plain', emphasis?: string, extra?: string, status?: string }

/** The markup that tile-frame.vue and frame-surface.vue draw. The base `card` has the classes of the PrimeVue Card. */
function tile({ id, name, surface = 'card', base = 'card', emphasis = 'default', extra = '', status = 'ready' }: Tile): string {
  const attrs = `data-tile-id="${id}" data-tile-name="${name ?? id.replace(/_/g, '-')}" data-surface="${surface}" data-surface-base="${base}" data-emphasis="${emphasis}" data-frame-status="${status}"`
  const classes = `frame frame--${status} frame--emphasis-${emphasis} frame--surface-${surface}`
  // The state cover, the mark and the bar are siblings of the tile element in the content area, as tile-frame.vue draws them.
  const content = `<div class="frame__tile"><div class="inner" style="height:100%"></div></div>${extra}`
  const footer = '<footer class="frame__meta" data-frame-footer><span class="frame__meta-text">Updated just now</span><button class="frame__refresh" data-tile-refresh aria-label="Refresh">R</button></footer>'
  return base === 'plain'
    ? `<div class="${classes}" ${attrs}><div class="frame__body"><div class="frame__content">${content}</div><div class="frame__footer">${footer}</div></div></div>`
    : `<div class="p-card ${classes}" ${attrs}><div class="p-card-body frame__body"><div class="p-card-content frame__content">${content}</div><div class="p-card-footer frame__footer">${footer}</div></div></div>`
}

function board(name: string, id: string, tiles: Tile[], metrics = { margin: 12, padding: 10 }): string {
  return `<div class="board" data-board data-page-name="${name}" data-page-id="${id}" style="width:420px;height:320px;overflow:visible;--dash-frame-margin:${metrics.margin}px;--dash-frame-padding:${metrics.padding}px;--dash-frame-footer:24px"><div class="sample" style="display:flex;width:400px;height:300px">${tiles.map(tile).join('')}</div></div>`
}

const PAINT = ['backgroundColor', 'backgroundImage', 'borderTopColor', 'borderRightColor', 'borderBottomColor', 'borderLeftColor', 'boxShadow', 'backdropFilter'] as const

async function launch() {
  const require = createRequire(PLAYWRIGHT || import.meta.url)
  const { chromium } = require('@playwright/test')
  return chromium.launch({ headless: true, ignoreDefaultArgs: ['--hide-scrollbars'] })
}

/** The paint of an element or of one of its pseudo-elements, as the browser computes it. */
async function paintOf(page: any, selector: string, pseudo?: '::before' | '::after') {
  return page.locator(selector).evaluate((e: HTMLElement, { pseudo, keys }: { pseudo?: string, keys: readonly string[] }) => {
    const style = getComputedStyle(e, pseudo)
    return Object.fromEntries(keys.map(key => [key, (style as any)[key]]))
  }, { pseudo, keys: PAINT })
}

const NONE = {
  backgroundColor: 'rgba(0, 0, 0, 0)',
  backgroundImage: 'none',
  borderTopColor: 'rgba(0, 0, 0, 0)',
  borderRightColor: 'rgba(0, 0, 0, 0)',
  borderBottomColor: 'rgba(0, 0, 0, 0)',
  borderLeftColor: 'rgba(0, 0, 0, 0)',
  boxShadow: 'none',
  backdropFilter: 'none',
}


interface Media { scheme: 'light' | 'dark', forced?: boolean, reducedTransparency?: boolean }

/** Emulates the media features of the theme rules, in the browser, and checks that they took effect. */
async function emulate(page: any, { scheme, forced = false, reducedTransparency = false }: Media) {
  const client = await page.context().newCDPSession(page)
  await client.send('Emulation.setEmulatedMedia', {
    features: [
      { name: 'prefers-color-scheme', value: scheme },
      { name: 'forced-colors', value: forced ? 'active' : 'none' },
      { name: 'prefers-reduced-transparency', value: reducedTransparency ? 'reduce' : 'no-preference' },
    ],
  })
  expect(await page.evaluate(() => ({
    dark: matchMedia('(prefers-color-scheme: dark)').matches,
    forced: matchMedia('(forced-colors: active)').matches,
    reduced: matchMedia('(prefers-reduced-transparency: reduce)').matches,
  }))).toEqual({ dark: scheme === 'dark', forced, reduced: reducedTransparency })
}

const MODES: Array<Media & { name: string }> = [
  { name: 'light', scheme: 'light' },
  { name: 'dark', scheme: 'dark' },
  { name: 'forced colors', scheme: 'light', forced: true },
  { name: 'forced colors dark', scheme: 'dark', forced: true },
  { name: 'reduced transparency', scheme: 'light', reducedTransparency: true },
  { name: 'reduced transparency dark', scheme: 'dark', reducedTransparency: true },
]

const boxes = (page: any, selectors: string[]) => page.evaluate((selectors: string[]) => selectors.map((selector) => {
  const r = document.querySelector(selector)!.getBoundingClientRect()
  return { selector, x: r.x, y: r.y, w: r.width, h: r.height }
}), selectors)

it.skipIf(!PLAYWRIGHT)('gives a plain tile the same frame, content and footer boxes as a card in Chromium', async () => {
  const browser = await launch()
  try {
    const page = await browser.newPage()
    const parts = ['.frame', '.frame__body', '.frame__content', '.frame__tile', '.frame__footer', '.frame__meta', '.frame__refresh']
    for (const withTheme of [false, true]) {
      for (const metrics of [{ margin: 12, padding: 10 }, { margin: 7, padding: 0 }]) {
        const measured: Record<string, unknown> = {}
        for (const base of ['card', 'plain'] as const) {
          await page.setContent(`<style>${TOKENS}${BOARD_CSS}${withTheme ? FRAME_THEME : ''}</style>${board('p', 'p', [{ id: 't', base, surface: base }], metrics)}`)
          measured[base] = await boxes(page, parts)
        }
        const label = JSON.stringify({ withTheme, metrics })
        expect(measured.plain, label).toEqual(measured.card)
        const frame = (measured.card as Array<{ w: number, h: number }>)[0]
        expect(frame.w, label).toBe(400 - 2 * metrics.margin)
        expect(frame.h, label).toBe(300 - 2 * metrics.margin)
        // The footer keeps its fixed height.
        expect((measured.plain as Array<{ h: number }>)[5].h, label).toBe(24)
      }
    }
  }
  finally { await browser.close() }
}, 30_000)

it.skipIf(!PLAYWRIGHT)('paints nothing on a plain tile, in light, dark, forced colors and reduced transparency, for each emphasis, with and without the Ultraviolet frame rules', async () => {
  const browser = await launch()
  try {
    const page = await browser.newPage()
    for (const mode of MODES) {
      await emulate(page, mode)
      for (const withTheme of [false, true]) {
        for (const emphasis of ['hero', 'default', 'quiet']) {
          for (const surface of ['plain', 'bare', 'flat_note']) {
            const label = `${mode.name} theme=${withTheme} emphasis=${emphasis} type=${surface}`
            await page.setContent(`<style>${TOKENS}${BOARD_CSS}${withTheme ? FRAME_THEME : ''}</style>${board('p', 'p', [{ id: 'plain', base: 'plain', surface, emphasis }])}`)
            const frame = await paintOf(page, '.frame')
            if (mode.forced) {
              // The browser may force the colour of the background or the border to a system colour. The images, the shadow and the blur stay off.
              expect({ ...frame, backgroundColor: undefined, borderTopColor: undefined, borderRightColor: undefined, borderBottomColor: undefined, borderLeftColor: undefined }, label).toEqual({ ...NONE, backgroundColor: undefined, borderTopColor: undefined, borderRightColor: undefined, borderBottomColor: undefined, borderLeftColor: undefined })
              expect(frame.backgroundColor, label).toMatch(/^rgba\(\d+, \d+, \d+, 0\)$/)
            }
            else {
              expect(frame, label).toEqual(NONE)
            }
            for (const pseudo of ['::before', '::after'] as const) {
              const decoration = await paintOf(page, '.frame', pseudo)
              expect(decoration.backgroundImage, `${label} ${pseudo}`).toBe('none')
              expect(decoration.boxShadow, `${label} ${pseudo}`).toBe('none')
              expect(decoration.backdropFilter, `${label} ${pseudo}`).toBe('none')
            }
          }
        }
        if (!withTheme || mode.forced)
          continue
        // The same frame as a card is painted by the theme, so the checks above are not empty.
        await page.setContent(`<style>${TOKENS}${BOARD_CSS}${FRAME_THEME}</style>${board('p', 'p', [{ id: 'card', emphasis: 'default' }])}`)
        const card = await paintOf(page, '.frame')
        expect(card.backgroundImage, mode.name).not.toBe('none')
        expect(card.boxShadow, mode.name).not.toBe('none')
      }
    }
  }
  finally { await browser.close() }
}, 90_000)

it.skipIf(!PLAYWRIGHT)('styles a surface type with a rule on its name and no other type', async () => {
  const browser = await launch()
  try {
    const page = await browser.newPage()
    const read = (id: string) => page.locator(`[data-tile-id="${id}"]`).evaluate((e: HTMLElement) => {
      const s = getComputedStyle(e)
      return { weight: s.fontWeight, background: s.backgroundColor }
    })
    const tiles: Tile[] = [
      { id: 'a', surface: 'x' }, { id: 'b', surface: 'card' }, { id: 'c', surface: 'y', base: 'plain' }, { id: 'd', surface: 'plain', base: 'plain' }, { id: 'e', surface: 'flat_note', base: 'plain' },
    ]
    // Under the Ultraviolet rules, which paint the frame with !important: a rule that paints one type needs !important
    // and a selector with more than the three classes of the plain rule, for a card type and for a plain type.
    const rules = `.frame[data-surface="x"] { font-weight: 700; }
      .board .frame[data-surface="x"]:not(.frame--inline) { background-color: rgb(4, 5, 6) !important; }
      .frame[data-surface="y"], .frame[data-surface="flat_note"] { font-weight: 600; }
      .board .frame[data-surface="y"]:not(.frame--inline) { background-color: rgb(1, 2, 3) !important; }
      .board .frame[data-surface="flat_note"]:not(.frame--inline) { background-color: rgb(9, 8, 7) !important; }`
    await page.setContent(`<style>${TOKENS}${BOARD_CSS}${FRAME_THEME}${rules}</style>${board('p', 'p', tiles)}`)
    const paintOfCard = async (id: string) => (await read(id)).background
    expect((await read('a')).weight).toBe('700')
    expect(await paintOfCard('a')).toBe('rgb(4, 5, 6)')
    expect((await read('b')).weight).toBe('400')
    // The theme paints a card of the type `card`.
    expect(await paintOfCard('b')).toBe('rgb(255, 255, 255)')
    expect(await read('c')).toEqual({ weight: '600', background: 'rgb(1, 2, 3)' })
    expect(await read('d')).toEqual({ weight: '400', background: 'rgba(0, 0, 0, 0)' })
    expect(await read('e')).toEqual({ weight: '600', background: 'rgb(9, 8, 7)' })
    // A rule on the name of a plain type without !important and without more weight leaves the tile unpainted.
    await page.addStyleTag({ content: '.frame[data-surface="plain"] { background-color: rgb(9, 9, 9); font-weight: 800; }' })
    expect(await read('d')).toEqual({ weight: '800', background: 'rgba(0, 0, 0, 0)' })

    // Under a theme that paints `.frame` without !important, a card type needs no !important, only more weight.
    const quiet = `.frame:not(.frame--inline) { background-color: rgb(1, 1, 1); }
      .board .frame[data-surface="x"] { background-color: rgb(4, 5, 6); }`
    await page.setContent(`<style>${TOKENS}${BOARD_CSS}${quiet}</style>${board('p', 'p', tiles)}`)
    expect(await paintOfCard('a')).toBe('rgb(4, 5, 6)')
    expect(await paintOfCard('b')).toBe('rgb(1, 1, 1)')
    // A plain tile stays plain under it, and a plain type still needs !important to be painted.
    expect(await paintOfCard('c')).toBe('rgba(0, 0, 0, 0)')
    expect(await paintOfCard('e')).toBe('rgba(0, 0, 0, 0)')

    // The decoration on ::before and ::after is removed without !important, so a rule that outweighs it
    // (more than three classes and one pseudo-element) paints it again, without !important.
    const decoration = `.board .frame[data-surface="y"]:not(.frame--inline)::after { content: ""; display: block; background-color: rgb(7, 8, 9); }`
    await page.setContent(`<style>${TOKENS}${BOARD_CSS}${FRAME_THEME}${decoration}</style>${board('p', 'p', [{ id: 'c', surface: 'y', base: 'plain', emphasis: 'hero' }, { id: 'd', surface: 'plain', base: 'plain', emphasis: 'hero' }])}`)
    expect((await paintOf(page, '[data-tile-id="c"]', '::after')).backgroundColor).toBe('rgb(7, 8, 9)')
    expect((await paintOf(page, '[data-tile-id="d"]', '::after')).backgroundColor).toBe('rgba(0, 0, 0, 0)')
  }
  finally { await browser.close() }
}, 30_000)

it.skipIf(!PLAYWRIGHT)('selects one tile by page name and tile name, and the same tile by page id and tile id', async () => {
  const browser = await launch()
  try {
    const page = await browser.newPage()
    await page.setContent(`<style>${TOKENS}${BOARD_CSS}
      .board[data-page-name="p"] .frame[data-tile-name="t"] { outline: 3px solid rgb(10, 20, 30); }
      .board[data-page-id="page_one"] .frame[data-tile-id="tile_t"] { letter-spacing: 3px; }</style>
      ${board('p', 'page_one', [{ id: 'tile_t', name: 't', base: 'plain', surface: 'plain' }, { id: 'tile_u', name: 'u' }])}
      ${board('q', 'page_two', [{ id: 'tile_t', name: 't' }, { id: 'tile_u', name: 'u' }])}
      ${board('p', 'page_three', [{ id: 'tile_t', name: 't' }])}`)
    const marked = (property: string, value: string) => page.evaluate(({ property, value }: { property: string, value: string }) => {
      return [...document.querySelectorAll('.board')].flatMap(board => [...board.querySelectorAll('.frame')]
        .filter(frame => getComputedStyle(frame as HTMLElement).getPropertyValue(property).includes(value))
        .map(frame => `${board.getAttribute('data-page-id')}/${frame.getAttribute('data-tile-id')}`))
    }, { property, value })
    // The name of a page may be shared on purpose: two pages named p, one tile named t on each.
    expect(await marked('outline-color', 'rgb(10, 20, 30)')).toEqual(['page_one/tile_t', 'page_three/tile_t'])
    // The ids select exactly one tile.
    expect(await marked('letter-spacing', '3px')).toEqual(['page_one/tile_t'])
  }
  finally { await browser.close() }
}, 30_000)

it.skipIf(!PLAYWRIGHT)('keeps the status cover, the update mark and the focus ring of a plain tile visible', async () => {
  const browser = await launch()
  try {
    const page = await browser.newPage()
    const states = [
      {
        status: 'error',
        extra: '<div class="frame__tile--covered"></div><div class="frame__state" data-frame-panel="error" role="alert"><span class="frame__state-title">This tile could not load its data</span><button>Retry</button></div>',
        mark: null,
      },
      {
        status: 'refreshing',
        extra: '<div class="frame__bar" role="progressbar" aria-label="Loading"></div><div class="frame__mark frame__mark--refreshing" data-frame-mark="refreshing" role="status">Updating</div>',
        mark: '.frame__mark',
      },
    ]
    for (const mode of MODES.filter(mode => !mode.forced && !mode.reducedTransparency)) {
      await emulate(page, mode)
      for (const state of states) {
        const label = `${mode.name} ${state.status}`
        await page.setContent(`<style>${TOKENS}${BOARD_CSS}${FRAME_THEME}</style>${board('p', 'p', [{ id: 'plain', base: 'plain', surface: 'plain', status: state.status, extra: state.extra }])}`)
        if (state.status === 'error') {
          // The cover fills the content area, hides what is under it, and is on top at its centre.
          const cover = await page.locator('.frame__state').evaluate((e: HTMLElement) => {
            const r = e.getBoundingClientRect()
            const style = getComputedStyle(e)
            const content = document.querySelector('.frame__content')!.getBoundingClientRect()
            const hit = document.elementFromPoint(r.x + r.width / 2, r.y + r.height / 2)
            return {
              visible: style.visibility === 'visible' && style.display !== 'none' && r.width > 0 && r.height > 0,
              opaque: style.backgroundColor !== 'rgba(0, 0, 0, 0)',
              fills: Math.abs(r.width - content.width) < 1 && Math.abs(r.height - content.height) < 1,
              top: hit !== null && e.contains(hit),
            }
          })
          expect(cover, label).toEqual({ visible: true, opaque: true, fills: true, top: true })
        }
        else {
          const bar = await page.locator('.frame__bar').evaluate((e: HTMLElement) => {
            const r = e.getBoundingClientRect()
            return { visible: r.width > 0 && r.height === 3, color: getComputedStyle(e, '::after').backgroundColor }
          })
          expect(bar.visible, label).toBe(true)
          expect(bar.color, label).not.toBe('rgba(0, 0, 0, 0)')
        }
        if (state.mark) {
          const mark = await page.locator(state.mark).evaluate((e: HTMLElement) => {
            const r = e.getBoundingClientRect()
            const frame = document.querySelector('.frame')!.getBoundingClientRect()
            return { inside: r.left >= frame.left && r.right <= frame.right && r.top >= frame.top && r.bottom <= frame.bottom, border: getComputedStyle(e).borderTopColor, background: getComputedStyle(e).backgroundColor }
          })
          expect(mark.inside, label).toBe(true)
          expect(mark.border, label).not.toBe('rgba(0, 0, 0, 0)')
          expect(mark.background, label).not.toBe('rgba(0, 0, 0, 0)')
        }
        // The refresh control takes the keyboard focus, and its ring (the default ring of the browser here) lies
        // inside the frame, so the frame does not clip it. The plain rule sets no outline.
        for (let step = 0; step < 4 && !(await page.locator('.frame__refresh').evaluate((e: HTMLElement) => document.activeElement === e)); step++)
          await page.keyboard.press('Tab')
        const ring = await page.locator('.frame__refresh').evaluate((e: HTMLElement) => {
          const style = getComputedStyle(e)
          const r = e.getBoundingClientRect()
          const frame = document.querySelector('.frame')!.getBoundingClientRect()
          return {
            focused: document.activeElement === e,
            shown: style.outlineStyle !== 'none' && parseFloat(style.outlineWidth) > 0,
            inside: r.left >= frame.left && r.right <= frame.right && r.top >= frame.top && r.bottom <= frame.bottom,
            onTop: document.elementFromPoint(r.x + r.width / 2, r.y + r.height / 2) === e,
          }
        })
        expect(ring, label).toEqual({ focused: true, shown: true, inside: true, onTop: true })
        expect(await page.locator('.frame').evaluate((e: HTMLElement) => getComputedStyle(e).outlineStyle), label).toBe('none')
        await page.locator('.frame__refresh').evaluate((e: HTMLElement) => e.blur())
      }
    }
  }
  finally { await browser.close() }
}, 60_000)

// T278a: the lead chart series reads var(--dash-chart-accent, var(--dash-hero-accent, <slot 1>)). The probe below has that
// expression as its colour, as the series probe of dash-chart and dash-echarts has. The board puts --dash-hero-accent on
// a hero frame, and a page accent on .board wins over it.
it.skipIf(!PLAYWRIGHT)('gives a hero frame the theme accent for the lead chart series, and lets a page accent win', async () => {
  const browser = await launch()
  try {
    const page = await browser.newPage()
    const slot = 'rgb(1, 2, 3)'
    const primary = 'rgb(80, 60, 200)'
    const accent = 'rgb(255, 0, 0)'
    const seriesColor = async (emphasis: string, boardStyle = '') => {
      await page.setContent(`<style>${TOKENS}${BOARD_CSS}</style>${board('p', 'p', [{ id: 'chart', emphasis }])}`)
      await page.evaluate((boardStyle: string) => {
        const board = document.querySelector<HTMLElement>('.board')!
        board.style.cssText += boardStyle
        const probe = document.createElement('i')
        probe.style.color = 'var(--dash-chart-accent, var(--dash-hero-accent, rgb(1, 2, 3)))'
        document.querySelector('.frame__tile')!.append(probe)
      }, boardStyle)
      return page.locator('.frame__tile > i').evaluate((e: HTMLElement) => getComputedStyle(e).color)
    }
    expect(await seriesColor('hero'), 'hero frame').toBe(primary)
    expect(await seriesColor('default'), 'default frame').toBe(slot)
    expect(await seriesColor('quiet'), 'quiet frame').toBe(slot)
    expect(await seriesColor('hero', `--dash-chart-accent: ${accent}`), 'hero frame with a page accent').toBe(accent)
    expect(await seriesColor('default', `--dash-chart-accent: ${accent}`), 'default frame with a page accent').toBe(accent)
  }
  finally { await browser.close() }
}, 30_000)
