// SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
// @vitest-environment happy-dom
import { mkdirSync, readFileSync, writeFileSync } from 'node:fs'
import { createRequire } from 'node:module'
import { afterEach, describe, expect, it, vi } from 'vitest'
import { ref } from 'vue'
import { flushPromises, mount } from '@vue/test-utils'
import type { VueWrapper } from '@vue/test-utils'

const styles = readFileSync('src/styles.css', 'utf8')

const host = vi.hoisted(() => ({ props: null as unknown, data: null as unknown, events: [] as Record<string, unknown>[] }))
vi.mock('@wippy-fe/webcomponent-vue', () => ({
  useProps: () => host.props,
  useEvents: () => (name: string, detail: Record<string, unknown>) => { if (name === 'render-state') host.events.push(detail) },
}))
vi.mock('@wippy-fe/proxy', () => ({
  api: { get: () => Promise.resolve({ status: 200, data: { state: 'ready', data: host.data } }) },
  on: () => () => {},
  loadByTagName: () => Promise.resolve(),
}))
const { default: Kpi } = await import('./dash-kpi.vue')
const { default: Stats } = await import('./dash-stats.vue')
const { default: Text } = await import('./dash-text.vue')
const { default: Table } = await import('./dash-table.vue')
const tiles = { kpi: Kpi, stats: Stats, text: Text, table: Table }
const wrappers: VueWrapper[] = []

async function render(kind: keyof typeof tiles, data: unknown, options = {}, fields = {}) {
  host.data = data
  host.events.length = 0
  host.props = ref({ 'tile-id': 'reading', 'request-id': 'r1', 'data-sources': { main: { url: '/point', args: {} } }, options, fields })
  const wrapper = mount(tiles[kind])
  wrappers.push(wrapper)
  await flushPromises()
  return wrapper
}
afterEach(() => { wrappers.splice(0).forEach(w => w.unmount()) })

describe('a text', () => {
  it('gives the markdown component a fixed set of tags and attributes', async () => {
    const shown = (await render('text', { text: '**A note**' })).get('wippy-markdown')
    const tags = JSON.parse(shown.attributes('allowed-tags') ?? 'null') as string[]
    for (const tag of ['h1', 'p', 'br', 'strong', 'em', 's', 'a', 'ul', 'li', 'blockquote', 'pre', 'code', 'table', 'td', 'span', 'sub', 'u'])
      expect(tags, tag).toContain(tag)
    for (const tag of ['img', 'script', 'style', 'iframe', 'svg'])
      expect(tags, tag).not.toContain(tag)
    expect(tags.filter(tag => tag.includes('-'))).toEqual([])
    expect(JSON.parse(shown.attributes('allowed-attributes') ?? 'null')).toEqual({ a: ['href', 'name', 'target'], span: ['class'], pre: ['class'], code: ['class'] })
  })
})

describe('a strip as a list', () => {
  const items = [{ field: 'eur', label: 'Euro', unit: 'EUR' }, { field: 'gbp', label: 'Pound', unit: 'GBP', previous: 'before' }, { field: 'state', label: 'Source', format: 'status', tones: { Live: 'good' } }]
  const data = { eur: 0.9317, gbp: 0.7797, before: 0.75, state: 'Live' }

  it('has one row for each item, and ignores the columns', async () => {
    const w = await render('stats', data, { layout: 'list', columns: 3, label: 'One US dollar', items })
    expect(w.get('dl').classes()).toContain('dash-stats--list')
    expect(w.get('dl').classes()).not.toContain('dash-stats--columns')
    expect(w.findAll('.dash-stats__item').map(item => item.text().replace(/\s+/g, ' '))).toHaveLength(3)
    expect((await render('stats', data, { items })).get('dl').classes()).not.toContain('dash-stats--list')
  })

  it.skipIf(!process.env.DASHBOARDS_PLAYWRIGHT_PACKAGE)('has the rows of a table: the label at the left, the value at the right, one line between rows', async () => {
    const { chromium } = createRequire(process.env.DASHBOARDS_PLAYWRIGHT_PACKAGE || import.meta.url)('@playwright/test')
    const browser = await chromium.launch({ headless: true })
    try {
      const page = await browser.newPage()
      const list = (await render('stats', data, { layout: 'list', items })).html({ raw: true })
      for (const width of [604, 516, 306]) {
        await page.setContent(`<style>${styles}</style><section style="width:${width}px;font:16px Arial"><div id="list">${list}</div><table class="dash-table__grid" style="container-type:normal"><tr><td>Euro</td></tr></table></section>`)
        const rows = await page.evaluate(() => {
          const box = (e: Element | null) => e!.getBoundingClientRect()
          const table = box(document.querySelector('.dash-table__grid tr')).height
          return [...document.querySelectorAll('.dash-stats__item')].map(item => ({
            height: box(item).height, table, row: box(item), label: box(item.querySelector('dt')), value: box(item.lastElementChild),
          }))
        })
        for (const { height, table, row, label, value } of rows) {
          expect(Math.abs(height - table), JSON.stringify({ width, height, table })).toBeLessThanOrEqual(4)
          expect(label.left - row.left).toBeLessThanOrEqual(16)
          expect(row.right - value.right).toBeLessThanOrEqual(16)
          expect(value.left).toBeGreaterThan(label.right)
        }
      }
      // In a very narrow card no number breaks inside its digits.
      await page.setContent(`<style>${styles}</style><section style="width:150px;font:16px Arial">${list}</section>`)
      const numbers = await page.evaluate(() => [...document.querySelectorAll('.dash-stats__item dd:not(.dash-stats__text)')].map((dd) => {
        const range = document.createRange()
        range.selectNodeContents(dd)
        return { lines: new Set([...range.getClientRects()].map(rect => Math.round(rect.top / 10))).size, right: dd.getBoundingClientRect().right }
      }))
      for (const { lines, right } of numbers.slice(0, 2)) {
        expect(lines).toBe(1)
        expect(right).toBeLessThanOrEqual(158)
      }
    }
    finally { await browser.close() }
  })
})

describe('KPI readings', () => {
  it('shows every number of a card in the style of the author, with the full value in the title', async () => {
    const options = { format: 'compact', currency: 'USD', claim: { up: 'Up {delta} to {value}', down: 'Down', flat: 'Flat' },
      details: [{ field: 'rate', label: 'Margin rate', format: 'percent' }, { field: 'avg', label: 'Average order', currency: 'USD' }] }
    const w = await render('kpi', { value: '2876912.40', prior: 1958000, rate: 0.458333, avg: '389.60998374864573' }, options, { previous: 'prior' })
    expect(w.get('.dash-kpi__value').text()).toBe('$2.88M')
    expect(w.get('.dash-kpi__value').attributes('title')).toBe('$2,876,912.40')
    expect(w.get('p.dash-kpi__baseline').text()).toBe('Previous: $1.96M')
    expect((await render('kpi', { value: 2876912, prior: 2101000 }, { format: 'compact', currency: 'USD' }, { previous: 'prior' })).get('p.dash-kpi__baseline').text()).toBe('Previous: $2.10M')
    expect(w.get('.dash-kpi__caption').text()).toBe('Up 46.9% to $2.88M')
    expect(w.findAll('dd').map(item => [item.text(), item.attributes('title')])).toEqual([['45.8%', '0.458333'], ['$389.61', '$389.60998374864573']])
  })

  it('makes the number smaller until it fits the card, and gives it its size back', async () => {
    let room = 300
    vi.spyOn(HTMLElement.prototype, 'clientWidth', 'get').mockImplementation(() => room)
    vi.spyOn(HTMLElement.prototype, 'scrollWidth', 'get').mockImplementation(function (this: HTMLElement) {
      const size = Number.parseFloat(this.style.fontSize || '90')
      return Math.max(room, Math.round((this.textContent?.trim().length ?? 0) * size * 0.6))
    })
    const native = window.getComputedStyle.bind(window)
    vi.spyOn(window, 'getComputedStyle').mockImplementation(el => (el as HTMLElement).classList.contains('dash-kpi__value')
      ? { fontSize: (el as HTMLElement).style.fontSize || '90px' } as CSSStyleDeclaration : native(el))
    const w = await render('kpi', { value: '2895440.12' }, { size: 'hero', prefix: '$' })
    const value = w.get('.dash-kpi__value').element as HTMLElement
    expect(Number.parseFloat(value.style.fontSize)).toBeLessThan(46)
    expect(value.scrollWidth).toBe(room)
    room = 2000
    ;(host.props as { value: Record<string, unknown> }).value = { ...(host.props as { value: Record<string, unknown> }).value, 'options': { size: 'hero' }, 'request-id': 'r2' }
    await flushPromises()
    expect((w.get('.dash-kpi__value').element as HTMLElement).style.fontSize).toBe('')
    vi.restoreAllMocks()
  })

  it('states the finding with a live claim that follows the sign of the change and its values', async () => {
    const claim = { up: 'Revenue grows {delta} to {value}', down: 'Revenue falls {delta} from {previous}', flat: 'Revenue holds at {value}' }
    const options = { claim, caption: 'Month to date', prefix: '$', unit: 'k' }
    const fields = { previous: 'prior' }
    const caption = async (data: object, given: object = options) => {
      const found = (await render('kpi', data, given, fields)).find('.dash-kpi__caption')
      return found.exists() ? found.text().replace(/\u202F/g, ' ') : null
    }
    expect(await caption({ value: 1321.3, prior: 899.4 })).toBe('Revenue grows 46.9% to $1,321.3 k')
    expect(await caption({ value: 80, prior: 100 })).toBe('Revenue falls 20.0% from $100 k')
    expect(await caption({ value: 80, prior: 80 })).toBe('Revenue holds at $80 k')
    expect(await caption({ value: 0.6, prior: 2 }, { claim })).toBe('Revenue falls 70.0% from 2.0')
    // Without a change there is no claim: the caption stands in, or nothing.
    expect(await caption({ value: 80, prior: null })).toBe('Month to date')
    expect(await caption({ value: 80, prior: 0 }, { claim })).toBeNull()
  })

  it('shows the earlier value of a small number with its decimals', async () => {
    const w = await render('kpi', { value: 2, prior: 0.6 }, { claim: { up: 'From {previous} to {value}' } }, { previous: 'prior' })
    expect(w.get('p.dash-kpi__baseline').text()).toBe('Previous: 0.6')
    expect(w.get('.dash-kpi__caption').text()).toBe('From 0.6 to 2.0')
  })

  it('names the meaning in the claim and the number in the chip, so the card says each thing once', async () => {
    const claim = { up: 'Ahead of last month', down: 'Behind last month', flat: 'Level with last month' }
    const w = await render('kpi', { value: 137, prior: 100 }, { label: 'Revenue', caption: 'Month to date', claim }, { previous: 'prior' })
    expect(w.get('.dash-kpi__caption').text()).toBe('Ahead of last month')
    expect(w.get('.dash-kpi__caption').attributes('data-claim')).toBe('up')
    // The arrow shows the direction. The sign is there for a screen reader only.
    expect(w.get('[data-amount]').text()).toBe('37.0%')
    expect(w.get('.dash-kpi__delta').text()).toContain('+37.0%')
    expect(w.text().match(/37\.0%/g)).toHaveLength(1)
  })

  it('gives the change of a percentage in points, and says so to a screen reader', async () => {
    const w = await render('kpi', { value: 0.458, prior: 0.453, late: 0.031, late_before: 0.027 }, { label: 'Margin', format: 'percent', claim: { up: 'Up {delta}', down: 'Down', flat: 'Flat' },
      details: [{ field: 'late', label: 'Late orders', previous: 'late_before', format: 'percent', good_direction: 'down' }] }, { previous: 'prior' })
    const [main, detail] = w.findAll('.dash-kpi__delta')
    expect(main!.classes()).toContain('dash-kpi__delta--good')
    expect(main!.get('[data-amount]').text()).toBe('0.5 pts')
    expect(main!.get('[data-amount]').attributes('aria-hidden')).toBe('true')
    expect(main!.get('.dash-sr-only').text()).toBe('up 0.5 percentage points')
    expect(detail!.classes()).toContain('dash-kpi__delta--bad')
    expect(detail!.get('.dash-sr-only').text()).toBe('up 0.4 percentage points, previous 2.7%')
    expect(w.get('.dash-kpi__caption').text()).toBe('Up 0.5 pts')
  })

  it.skipIf(!process.env.DASHBOARDS_PLAYWRIGHT_PACKAGE)('keeps every drawn KPI height within its claim in Chromium', async () => {
    const require = createRequire(process.env.DASHBOARDS_PLAYWRIGHT_PACKAGE || import.meta.url)
    const { chromium } = require('@playwright/test')
    const fixture: { width: number, cases: { options: object, fields: object, captionLines: number, height: number }[] } =
      JSON.parse(readFileSync('../../../test/fixtures/kpi-claim-heights.json', 'utf8'))
    const samples = []
    for (const [index, { options, fields }] of fixture.cases.entries()) {
      const wrapper = await render('kpi', { value: 38, prior: 27 }, options, fields)
      samples.push(`<section class="claim-sample" data-case="${index}">${wrapper.html({ raw: true })}</section>`)
    }
    const browser = await chromium.launch({ headless: true })
    try {
      const page = await browser.newPage()
      // Auto height exposes the full drawing, including padding, without imposing the claim.
      const css = styles.replace(/^@import[^\n]+\n/gm, '')
      const fonts = [
        { family: 'Quicksand', file: process.env.DASHBOARDS_QUICKSAND_FONT },
        { family: 'Figtree', file: process.env.DASHBOARDS_FIGTREE_FONT },
      ]
      const fontRules = fonts.map(({ family, file }) => file
        ? `@font-face { font-family: ${family}; font-weight: 400 700; src: url(data:font/ttf;base64,${readFileSync(file).toString('base64')}); }`
        : `@import url('https://fonts.googleapis.com/css2?family=${family}:wght@400;500;600;700&display=swap');`)
      await page.setContent(`<style>${fontRules.filter(rule => rule.startsWith('@import')).join('\n')}
        ${fontRules.filter(rule => !rule.startsWith('@import')).join('\n')}
        ${css}
        body { font: 14px/1.4 Arial,sans-serif; --p-font-heading-family: Arial,sans-serif; }
        .claim-sample { width: ${fixture.width}px; --dash-kpi-hero-limit: 112px; }
      </style>${samples.join('')}`, { waitUntil: 'domcontentloaded' })
      const measure = () => page.locator('.claim-sample').evaluateAll((sections: Element[]) => sections.map(section => {
          const kpi = section.querySelector('.dash-kpi')
          const caption = kpi?.querySelector('.dash-kpi__caption')
          const range = document.createRange()
          if (caption)
            range.selectNodeContents(caption)
          // The drawn height is the content: from the top of the KPI to the bottom of its last child, plus
          // its bottom padding. The KPI box itself stretches to its container (min-height: 100%).
          let height = 0
          if (kpi) {
            const top = kpi.getBoundingClientRect().top
            const bottom = Math.max(...Array.from(kpi.children, child => child.getBoundingClientRect().bottom), top)
            height = Math.ceil(bottom - top + Number.parseFloat(getComputedStyle(kpi).paddingBottom))
          }
          return {
            height,
            captionLines: caption ? new Set(Array.from(range.getClientRects(), rect => rect.top)).size : 0,
          }
        }))
      const drawingsByFont: { family: string, drawings: { height: number, captionLines: number }[] }[] = []
      for (const { family, file } of [...fonts, { file: undefined, family: 'Arial' }]) {
        const loaded = await page.evaluate(async (family: string) => {
          if (family !== 'Arial') {
            try {
              const faces = await Promise.race([
                Promise.all([400, 500, 600, 700].map(weight => document.fonts.load(`${weight} 16px ${family}`))),
                new Promise<FontFace[][]>(resolve => setTimeout(() => resolve([]), 3000)),
              ])
              if (!faces.length || faces.some(weight => !weight.length)) return false
            }
            catch { return false }
          }
          document.body.style.fontFamily = `${family}, sans-serif`
          document.body.style.setProperty('--p-font-heading-family', `${family}, sans-serif`)
          return true
        }, family)
        if (file) expect(loaded, `Could not load ${family} from its font file`).toBe(true)
        if (!loaded) console.warn(`${family} unavailable. Using Arial with a 10% caption width margin.`)
        if (!loaded) continue
        drawingsByFont.push({ family, drawings: await measure() })
      }
      if (drawingsByFont.length < fonts.length + 1) {
        // Stress Arial with 10% less inline space when a theme font is unavailable.
        await page.addStyleTag({ content: '.dash-kpi__caption { max-width: 90%; }' })
        drawingsByFont.push({ family: 'Arial with caption margin', drawings: await measure() })
      }
      for (const { drawings } of drawingsByFont) expect(drawings).toHaveLength(fixture.cases.length)
      for (const [index, { height, captionLines, options, fields }] of fixture.cases.entries()) {
        const message = JSON.stringify({ options, fields })
        for (const { family, drawings } of drawingsByFont) {
          const drawn = drawings[index].height
          const label = `${family}, case ${index + 1}, drawn ${drawn}px, claim ${height}px, ${message}`
          expect(drawn, label).toBeGreaterThan(0)
          expect(height, label).toBeGreaterThanOrEqual(drawn)
          expect(height - drawn, label).toBeLessThanOrEqual(Math.max(24, drawn * 0.12))
        }
        const arial = drawingsByFont.find(result => result.family === 'Arial')?.drawings[index]
        expect(arial?.captionLines, message).toBe(captionLines)
      }
    }
    finally { await browser.close() }
  }, 30_000)

  it.skipIf(!process.env.DASHBOARDS_PLAYWRIGHT_PACKAGE || !process.env.DASHBOARDS_DEMO_THEME)('keeps KPI, stats and text heights within their composer slot claims in Chromium', async () => {
    const require = createRequire(process.env.DASHBOARDS_PLAYWRIGHT_PACKAGE || import.meta.url)
    const { chromium } = require('@playwright/test')
    const fixture: {
      widths: number[]
      cases: {
        id: string
        tile: keyof typeof tiles
        options: object
        fields?: object
        text?: string
        data?: object
        widths?: number[]
        heights: number[]
      }[]
    } = JSON.parse(readFileSync('../../../test/fixtures/slot-claim-heights.json', 'utf8'))
    const samples = []
    const expected = []
    for (const sample of fixture.cases) {
      const data = sample.data ?? (sample.tile === 'text' ? { text: sample.text } : { value: 38, prior: 27, current: 38 })
      const wrapper = await render(sample.tile, data, sample.options, sample.fields)
      for (const [index, width] of (sample.widths ?? fixture.widths).entries()) {
        const limit = width === 366 ? 90 : 112
        expected.push({ id: sample.id, width, height: sample.heights[index] })
        samples.push(`<section class="slot-claim" style="width:${width}px;--dash-kpi-hero-limit:${limit}px">${wrapper.html({ raw: true })}</section>`)
      }
    }
    const browser = await chromium.launch({ headless: true })
    try {
      const page = await browser.newPage({ locale: 'en-US' })
      const theme = readFileSync(process.env.DASHBOARDS_DEMO_THEME || '', 'utf8')
      const font = process.env.DASHBOARDS_FIGTREE_FONT
      const fontRule = font
        ? `@font-face { font-family: Figtree; font-weight: 400 700; src: url(data:font/ttf;base64,${readFileSync(font).toString('base64')}); }`
        : ''
      const css = `${styles}
${theme}`.replace(/^@import[^\n]+\n/gm, '')
      await page.setContent(`<style>${css}
        ${fontRule}
        body { font: 14px/1.4 Figtree, Arial, sans-serif; --uv-font-ui: Figtree, Arial, sans-serif;
          --p-font-heading-family: Figtree, Arial, sans-serif; }
        .slot-claim { --dash-tile-action-space: 28px; }
        .slot-claim .dash-stats { line-height: 1.5; }
      </style>${samples.join('')}`)
      await page.evaluate(async () => { await document.fonts.ready })
      const drawn = await page.locator('.slot-claim').evaluateAll((sections: Element[]) => sections.map(section => {
        // The text tile delegates Markdown to the host. Supply the paragraph and heading
        // markup for these fixtures in place of the host's bundled Markdown component.
        const markdown = section.querySelector('wippy-markdown')
        if (markdown) {
          const article = document.createElement('article')
          article.style.cssText = 'display: flow-root; font: 14px/1.5 Arial, sans-serif; overflow-wrap: anywhere'
          for (const block of (markdown.getAttribute('content') ?? '').split(/\n\n/)) {
            const heading = block.startsWith('### ')
            const el = document.createElement(heading ? 'h3' : 'p')
            el.textContent = heading ? block.slice(4) : block
            article.append(el)
          }
          markdown.append(article)
        }
        const content = section.querySelector('.dash-kpi, .dash-stats, .dash-text')
        if (!content)
          throw new Error('The tile did not draw')
        // The drawn height is the content: from the top of the tile body to the bottom of its last
        // child, plus its bottom padding. The body box itself stretches (min-height: 100%).
        const top = content.getBoundingClientRect().top
        // The side of a wide card stretches to the end of the card, so its own children count.
        const parts = [...content.children].flatMap(child => child.matches('.dash-kpi__side') ? [...child.children] : [child])
        const bottom = Math.max(...parts.map(part => part.getBoundingClientRect().bottom), top)
        return Math.ceil(bottom - top + Number.parseFloat(getComputedStyle(content).paddingBottom))
      }))
      expect(drawn).toHaveLength(expected.length)
      for (const [i, { id, width, height }] of expected.entries()) {
        const actual = drawn[i]
        const message = `${id} at ${width}px: drawn ${actual}px, claim ${height}px`
        expect(actual, message).toBeGreaterThan(0)
        expect(height, message).toBeGreaterThanOrEqual(actual)
        expect(height - actual, message).toBeLessThanOrEqual(Math.max(24, actual * 0.12))
      }
    }
    finally { await browser.close() }
  }, 30_000)

  it.skipIf(!process.env.DASHBOARDS_PLAYWRIGHT_PACKAGE)('fits a short supporting reading at the 240 by 200 minimum in Chromium', async () => {
    const require = createRequire(process.env.DASHBOARDS_PLAYWRIGHT_PACKAGE || import.meta.url)
    const { chromium } = require('@playwright/test')
    const browser = await chromium.launch({ headless: true, ignoreDefaultArgs: ['--hide-scrollbars'] })
    const wrapper = await render('kpi', { value: 84500, users: 312 }, { size: 'support', label: 'Sessions', caption: 'All models', details: [{ field: 'users', label: 'Active users' }] })
    try {
      const page = await browser.newPage()
      for (const mode of ['light', 'dark']) {
        await page.setContent(`<style>${styles.replace(/^@import[^\n]+\n/gm, '')}body{font:14px/1.5 Arial,sans-serif;color-scheme:${mode}}.sample{width:240px;height:200px}.dash-kpi--support .dash-kpi__value{font-size:48px}</style><section class="sample">${wrapper.html({ raw: true })}</section>`)
        expect(await page.locator('.dash-tile-scroll').evaluate((e: HTMLElement) => e.scrollHeight <= e.clientHeight && e.scrollWidth <= e.clientWidth)).toBe(true)
      }
    }
    finally { await browser.close() }
  }, 30_000)
  it.skipIf(!process.env.DASHBOARDS_PLAYWRIGHT_PACKAGE || !process.env.DASHBOARDS_DEMO_THEME)('fits themed dated growth at 320 by 280 content pixels in Chromium', async () => {
    const require = createRequire(process.env.DASHBOARDS_PLAYWRIGHT_PACKAGE || import.meta.url)
    const { chromium } = require('@playwright/test')
    const browser = await chromium.launch({ headless: true, ignoreDefaultArgs: ['--hide-scrollbars'] })
    const css = `${styles}\n${readFileSync(process.env.DASHBOARDS_DEMO_THEME || '', 'utf8')}`.replace(/^@import[^\n]+\n/gm, '')
    try {
      const page = await browser.newPage({ locale: 'en-US' })
      // Readings reconciled with demo-ultraviolet-v1. Keep dated details on every model.
      const models = [
        ['All', 38, 898550, 1240000], ['Claude Sonnet 4.5', 38, 289094, 400000],
        ['GPT-4.1', 46, 225818, 330000], ['Gemini 2.5 Flash', 26, 174439, 220000],
        ['Claude Haiku 4.5', 38, 104787, 145000], ['DeepSeek V3', 38, 61579, 85000],
        ['GPT-4.1 mini', 40, 42833, 60000],
      ] as const
      for (const mode of ['light', 'dark']) for (const [model, value, prior, selected] of models) {
        const wrapper = await render('kpi', { value, prior, selected }, { size: 'hero', signed: true, unit: '%', eyebrow: '90-day growth', caption: 'AI use is expanding.', details: [{ field: 'prior', label: 'Prior / 30 May to 27 Aug' }, { field: 'selected', label: 'Selected / 28 Aug to 25 Nov' }] })
        await page.setContent(`<style>${css}body{font:14px/1.5 Figtree,sans-serif;--uv-font-ui:Figtree,sans-serif;--p-font-heading-family:Outfit,sans-serif;color-scheme:${mode}}.sample{width:320px;height:280px;--dash-kpi-hero-limit:90px;--dash-tile-action-space:28px}</style><section class="sample">${wrapper.html({ raw: true })}</section>`)
        expect(await page.locator('.dash-tile-scroll').evaluate((e: HTMLElement) => e.scrollWidth <= e.clientWidth && e.scrollHeight <= e.clientHeight)).toBe(true)
        expect(await page.locator('.sample').evaluate((e: HTMLElement) => {
          const bounds = e.getBoundingClientRect()
          return [...e.querySelectorAll('p,dt,dd')].every(node => {
            const range = document.createRange()
            range.selectNodeContents(node)
            return [...range.getClientRects()].every(r => r.left >= bounds.left && r.right <= bounds.right && r.bottom <= bounds.bottom)
          })
        }), model).toBe(true)
      }
    }
    finally { await browser.close() }
  }, 30_000)

  it.skipIf(!process.env.DASHBOARDS_PLAYWRIGHT_PACKAGE)('fits the 280 px hero minimum and retains room for narrow dated baselines in Chromium', async () => {
    const require = createRequire(process.env.DASHBOARDS_PLAYWRIGHT_PACKAGE || import.meta.url)
    const { chromium } = require('@playwright/test')
    const data = { value: 38, prior: 898550, selected: 1240000 }
    const options = { size: 'hero', unit: '%', signed: true, eyebrow: '90-day growth', caption: 'AI use is expanding.' }
    const short = await render('kpi', data, options)
    const dated = await render('kpi', data, { ...options, details: [{ field: 'prior', label: 'Prior / 30 May to 27 Aug' }, { field: 'selected', label: 'Selected / 28 Aug to 25 Nov' }] })
    const browser = await chromium.launch({ headless: true, ignoreDefaultArgs: ['--hide-scrollbars'] })
    try {
      const page = await browser.newPage()
      const css = `${readFileSync('../dashboard-layout/src/styles.css', 'utf8')}\n${styles}`.replace(/^@import[^\n]+\n/gm, '')
      // A minimum is for short content. The measured dated copy needs 299 px
      // with the module's default padding, and more when its baselines stack.
      for (const [width, height, wrapper] of [[240, 280, short], [320, 320, dated], [240, 360, dated]] as const) {
        await page.setContent(`<style>${css} body { font:14px/1.5 Arial,sans-serif; --p-font-heading-family:Arial,sans-serif; } .sample { width:${width}px; height:${height}px; } .dash-kpi--hero .dash-kpi__caption { font-size:24px;line-height:1.4; } .dash-kpi--hero .dash-kpi__details dd { font-size:30px;line-height:1.2; }</style><section class="sample frame__tile">${wrapper.html({raw:true})}</section>`)
        const extent = await page.locator('.dash-tile-scroll').evaluate((e: HTMLElement) => ({cw:e.clientWidth,sw:e.scrollWidth,ch:e.clientHeight,sh:e.scrollHeight}))
        expect(extent.sh, JSON.stringify({width,height,extent})).toBeLessThanOrEqual(extent.ch)
        expect(extent.sw, JSON.stringify({width,height,extent})).toBeLessThanOrEqual(extent.cw)
        expect(await page.locator('.sample').evaluate((e: HTMLElement) => {
          const bounds = e.getBoundingClientRect()
          return [...e.querySelectorAll('p,dt,dd')].every(node => {
            const range = document.createRange()
            range.selectNodeContents(node)
            return [...range.getClientRects()].every(r => r.left >= bounds.left - 1 && r.right <= bounds.right + 1 && r.bottom <= bounds.bottom + 1)
          })
        })).toBe(true)
      }
    }
    finally { await browser.close() }
  }, 30_000)
  it('renders the legacy fixture checked against backend compiled props without a comparison', async () => {
    const fixture = JSON.parse(readFileSync('../../../test/fixtures/legacy-kpi.json', 'utf8'))
    for (const previous of ['Earlier period', 21]) {
      const data = { ...fixture.data, rows: [[42, previous]] }
      const w = await render('kpi', data, fixture.options, fixture.fields)
      expect(w.get('.dash-kpi__value').text()).toBe('42')
      expect(w.find('.dash-kpi__comparison').exists()).toBe(false)
      expect(host.events[host.events.length - 1]?.status).toBe('ready')
    }
  })
  it('renders the audit growth, spend and summary compositions with all readings present', async () => {
    const hero = await render('kpi', { value: 38, prior: 1000000, selected: 1380000 }, { size: 'hero', signed: true, unit: '%', eyebrow: '90-day growth', caption: 'AI use is expanding.', details: [{ field: 'prior', label: 'Prior 90 days' }, { field: 'selected', label: 'Selected 90 days' }] })
    const spend = await render('kpi', { value: '8940', prior: '8000', cost: '0.0503' }, { size: 'support', label: 'Spend', prefix: '$', caption: 'Selected model spend', details: [{ field: 'prior', label: 'Prior spend', prefix: '$' }, { field: 'cost', label: 'Cost per 1K tokens', prefix: '$' }] }, { previous: 'prior' })
    const sessions = await render('kpi', { value: 84500 }, { size: 'support', label: 'Sessions', unit: ' sessions', caption: 'All models' })
    const items = Array.from({ length: 8 }, (_, index) => ({ field: `v${index}`, label: index < 4 ? `Model reading ${index}` : `Workspace reading ${index}` }))
    const stats = await render('stats', Object.fromEntries(items.map(item => [item.field, 2480000])), { columns: 8, items })
    expect(hero.findAll('dd')).toHaveLength(2)
    expect(spend.findAll('dd')).toHaveLength(2)
    expect(stats.findAll('dd')).toHaveLength(8)
    // Optional real-browser geometry fixture, generated through make.bat test-ui.
    if (process.env.DASHBOARDS_RENDER_FIXTURE === '1') {
      const dir = '../../../.local/tmp'
      mkdirSync(dir, { recursive: true })
      const boardStyles = readFileSync('../dashboard-layout/src/styles.css', 'utf8')
      const css = `${boardStyles}\n${styles}`.replace(/^@import[^\n]+\n/gm, '')
      writeFileSync(`${dir}/tmp-2026-11-27-render.html`, `<!doctype html><html lang="en"><meta charset="utf-8"><title>RC2.5 module geometry fixture</title><style>
        ${css}
        html,body { margin:0; font:14px/1.5 Arial,sans-serif; --p-font-heading-family:Arial,sans-serif; --p-text-color:#20202b; --p-text-muted-color:#555566; --p-content-background:#fff; --p-content-hover-background:#eee; --p-content-border-color:#ddd; }
        html { font-size:16px; } body.dark { --p-text-color:#eee; --p-text-muted-color:#bbb; --p-content-background:#20202b; --p-content-hover-background:#333; background:#161620; }
        .board { height:auto; overflow:visible; scrollbar-gutter:auto; } .sample { width:320px; height:360px; margin:12px; } .support { height:240px; } .summary { width:calc(100% - 24px); height:300px; }
        @container board (min-width:640px) and (max-width:1023px) { .hero { width:700px; } }
        .hero-minimum { width:240px; height:360px; --dash-kpi-hero-limit:112px; }
      </style><div class="board"><section class="sample hero frame__tile" data-case="hero">${hero.html({ raw: true })}</section><section class="sample support frame__tile" data-case="spend">${spend.html({ raw: true })}</section><section class="sample support frame__tile" data-case="sessions">${sessions.html({ raw: true })}</section><section class="sample summary frame__tile" data-case="stats">${stats.html({ raw: true })}</section><section class="sample hero-minimum frame__tile" data-case="hero-minimum">${hero.html({ raw: true })}</section></div>
      <script>
        // Real layout assertions: happy-dom does not implement container queries or geometry.
        const sample = document.querySelector('[data-case="hero-minimum"]');
        const root = sample.querySelector('.dash-tile-root');
        const scroll = sample.querySelector('.dash-tile-scroll');
        const bounds = root.getBoundingClientRect();
        if (root.clientWidth !== 240 || root.clientHeight !== 360) throw new Error('Hero minimum fixture has the wrong size');
        if (scroll.scrollWidth > scroll.clientWidth || scroll.scrollHeight > scroll.clientHeight) throw new Error('Hero minimum has inner scrolling');
        for (const element of sample.querySelectorAll('p, dt, dd')) {
          const range = document.createRange();
          range.selectNodeContents(element);
          for (const rect of range.getClientRects()) {
            if (rect.left < bounds.left - 1 || rect.right > bounds.right + 1 || rect.bottom > bounds.bottom + 1) throw new Error('Hero minimum text overflows');
          }
        }
        document.documentElement.dataset.heroMinimum = 'passed';
      </script></html>`, 'utf8')
    }
  })
  it('shows the change of a detail as the chip of a strip', async () => {
    const w = await render('kpi', { value: 5, orders: 120, orders_before: 100, refunds: 0.02, refunds_before: 0.025, fresh: 4, fresh_before: 0, plain: 1 }, { details: [
      { field: 'orders', label: 'Orders', previous: 'orders_before' },
      { field: 'refunds', label: 'Refund rate', previous: 'refunds_before', format: 'percent', good_direction: 'down' },
      { field: 'fresh', label: 'New customers', previous: 'fresh_before' },
      { field: 'plain', label: 'Plain' },
    ] })
    const cells = w.findAll('.dash-kpi__details > div')
    expect(cells.map(cell => cell.find('.dash-kpi__delta').exists())).toEqual([true, true, false, false])
    expect(cells[0]!.get('.dash-kpi__delta').text()).toContain('+20.0%')
    expect(cells[0]!.get('.dash-kpi__delta').attributes('title')).toBe('Previous: 100')
    expect(cells[1]!.get('.dash-kpi__delta').classes()).toContain('dash-kpi__delta--good')
    expect(cells[2]!.text()).toContain('Change unavailable')
    await render('kpi', { value: 5, orders: 120 }, { details: [{ field: 'orders', label: 'Orders', previous: 'orders_before' }] })
    expect(host.events.slice(-1)[0]).toMatchObject({ status: 'error', error: { code: 'format_mismatch', field: 'orders_before' } })
  })
  it.skipIf(!process.env.DASHBOARDS_PLAYWRIGHT_PACKAGE)('stands the number beside its details from 720 px, and leaves no detail alone on a row in Chromium', async () => {
    const require = createRequire(process.env.DASHBOARDS_PLAYWRIGHT_PACKAGE || import.meta.url)
    const { chromium } = require('@playwright/test')
    const browser = await chromium.launch({ headless: true })
    try {
      const page = await browser.newPage()
      const draw = async (count: number, card: number, size = 'hero', value = 940) => {
        const details = Array.from({ length: count }, (_, i) => ({ field: `d${i}`, label: `Detail ${i}` }))
        const w = await render('kpi', { value: 2876912, prior: 2101000, ...Object.fromEntries(details.map(({ field }) => [field, value])) }, { size, label: 'Revenue', format: 'compact', currency: 'USD', caption: 'Ahead of last month', details }, { previous: 'prior' })
        // The frame takes 44 px of the card.
        await page.setContent(`<style>${styles.replace(/^@import[^\n]+\n/gm, '')} html{font-size:14px} body{margin:0;font:14px/1.5 Arial,sans-serif} .sample{width:${card - 44}px}</style><section class="sample">${w.html({ raw: true })}</section>`)
        return page.locator('.sample').evaluate((section: HTMLElement) => {
          const box = (selector: string) => section.querySelector(selector)?.getBoundingClientRect()
          const cells = [...section.querySelectorAll('.dash-kpi__details > div')].map(cell => cell.getBoundingClientRect())
          const rows = [...new Set(cells.map(cell => Math.round(cell.top)))].map(top => cells.filter(cell => Math.round(cell.top) === top).length)
          return { rows, beside: (box('.dash-kpi__details')?.left ?? 0) >= (box('.dash-kpi__caption')?.right ?? Infinity), label: Number.parseFloat(getComputedStyle(section.querySelector('dt') ?? section).fontSize),
            wide: section.scrollWidth <= section.clientWidth, height: Math.round(Math.max(...[...section.querySelectorAll('.dash-kpi > *')].map(child => child.getBoundingClientRect().bottom))) }
        })
      }
      expect(await draw(3, 1160)).toMatchObject({ rows: [3], beside: true, label: 13 })
      // The card takes the height of its number and its text, and no more.
      expect((await draw(3, 1160)).height).toBe((await draw(1, 1160)).height)
      expect(await draw(3, 720)).toMatchObject({ rows: [3], beside: true })
      expect(await draw(3, 720, 'default')).toMatchObject({ rows: [3], beside: true })
      expect(await draw(3, 700)).toMatchObject({ rows: [3], beside: false })
      expect(await draw(3, 424)).toMatchObject({ rows: [3], beside: false })
      expect(await draw(3, 350)).toMatchObject({ rows: [1, 1, 1], wide: true })
      expect((await draw(4, 350)).rows).toEqual([2, 2])
      expect((await draw(5, 560)).rows).toEqual([3, 2])
      expect((await draw(6, 560)).rows).toEqual([3, 3])
      expect((await draw(2, 350)).rows).toEqual([2])
      // Long numbers need wider columns.
      expect((await draw(3, 424, 'hero', 1234567890)).rows).toEqual([1, 1, 1])
      // In one column, the label and its number share a line.
      expect((await draw(3, 350)).height).toBeLessThan((await draw(4, 350)).height)
    }
    finally { await browser.close() }
  }, 30_000)
  it.skipIf(!process.env.DASHBOARDS_PLAYWRIGHT_PACKAGE)('centers the details of a wide lead card on its number, at a larger size in Chromium', async () => {
    const require = createRequire(process.env.DASHBOARDS_PLAYWRIGHT_PACKAGE || import.meta.url)
    const { chromium } = require('@playwright/test')
    const browser = await chromium.launch({ headless: true })
    try {
      const page = await browser.newPage()
      const draw = async (card: number, count: number, extra: object = {}, compared = true) => {
        const details = Array.from({ length: count }, (_, i) => ({ field: 'orders', label: `Detail ${i}`, ...(compared ? { previous: 'before' } : {}) }))
        const w = await render('kpi', { value: 2876912, prior: 2101000, orders: 7384, before: 5560 }, { size: 'hero', label: 'Revenue', format: 'compact', currency: 'USD', caption: 'Ahead of last month', ...(count ? { details } : {}), ...extra }, { previous: 'prior' })
        await page.setContent(`<style>${styles.replace(/^@import[^\n]+\n/gm, '')} html{font-size:14px} body{margin:0;font:14px/1.5 Arial,sans-serif} .sample{width:${card - 44}px;--dash-kpi-hero-limit:112px}</style><section class="sample">${w.html({ raw: true })}</section>`)
        return page.locator('.sample').evaluate((section: HTMLElement) => {
          const middle = (box: DOMRect) => (box.top + box.bottom) / 2
          const boxes = (selector: string) => [...section.querySelectorAll<HTMLElement>(selector)]
          const size = (selector: string) => boxes(selector).map(node => Number.parseFloat(getComputedStyle(node).fontSize))[0]
          const details = section.querySelector('.dash-kpi__details')?.getBoundingClientRect()
          const number = section.querySelector('.dash-kpi__value')!.getBoundingClientRect()
          return { off: details ? Math.abs(middle(details) - middle(number)) : 0, above: details ? details.top - number.top : 0, value: size('.dash-kpi__details dd'), label: size('.dash-kpi__details dt'),
            height: Math.round(section.querySelector('.dash-kpi')!.getBoundingClientRect().height), wide: section.scrollWidth <= section.clientWidth }
        })
      }
      for (const compared of [true, false]) {
        const card = await draw(1160, 3, {}, compared)
        expect(card.off, `change ${compared}`).toBeLessThanOrEqual(1)
        expect(card).toMatchObject({ value: 28, label: 13, wide: true })
        // The details ask for no height of their own.
        expect(card.height).toBe((await draw(1160, 0)).height)
      }
      const both = await draw(1160, 3, { eyebrow: 'Month to date' })
      expect(both.off).toBeLessThanOrEqual(1)
      expect(both.height).toBe((await draw(1160, 0, { eyebrow: 'Month to date' })).height)
      // Less width gives a smaller number, never a cut one.
      expect(await draw(720, 3)).toMatchObject({ wide: true })
      // Two rows of details are taller than the number, so they start with it.
      expect((await draw(1160, 8)).above).toBeCloseTo(0, 0)
    }
    finally { await browser.close() }
  }, 30_000)
  it('accepts a hero cap and keeps baseline readings together', async () => {
    const w = await render('kpi', { value: 38, prior: 100, selected: 138 }, { size: 'hero', hero_size: 80, details: [{ field: 'prior', label: 'Prior' }, { field: 'selected', label: 'Selected' }] })
    expect(w.get('.dash-kpi').attributes('style')).toContain('--dash-kpi-hero-size: 80px')
    expect(w.findAll('dd').map(item => item.text())).toEqual(['100', '138'])
  })
  it.each(['hero', 'support', 'default', 'compact'])('renders the %s size with signed units and caption', async (size) => {
    const w = await render('kpi', { growth: 38 }, { size, eyebrow: '90-day growth', unit: '%', signed: true, caption: 'AI use is expanding.' }, { value: 'growth' })
    expect(w.find(`.dash-kpi--${size}`).exists()).toBe(true)
    expect(w.find('.dash-kpi__value').text()).toBe('+38%')
    expect(w.find('.dash-kpi__label').text()).toBe('90-day growth')
    expect(w.find('.dash-kpi__caption').text()).toBe('AI use is expanding.')
  })

  it('shows the small line and the label below it, so that the number has a name', async () => {
    const w = await render('kpi', { value: 38 }, { size: 'hero', eyebrow: 'Month to date', label: 'Revenue' })
    expect(w.findAll('.dash-kpi > p').map(line => line.text())).toEqual(['Month to date', 'Revenue', '38'])
    expect(w.get('.dash-kpi__eyebrow').attributes('part')).toBe('eyebrow')
    expect(w.findAll('.dash-kpi__label')[1]!.attributes('part')).toBe('label')
    expect(w.findAll('.dash-kpi__label')[1]!.classes()).not.toContain('dash-kpi__eyebrow')
    // Alone, the small line is the label of the card.
    expect((await render('kpi', { value: 38 }, { eyebrow: 'Month to date' })).get('.dash-kpi__eyebrow').attributes('part')).toBe('label')
  })

  it('renders a spaced word affix beside the main KPI value', async () => {
    const wrapped = await render('kpi', { value: 1240000 }, { unit: 'calls' })
    expect(wrapped.get('.dash-kpi__value').text()).toBe('1,240,000\u202Fcalls')
    expect(wrapped.get('.dash-kpi__value').classes()).toContain('dash-kpi__value--affixed')
    wrapped.unmount()
  })
  it('keeps the legacy scalar and label, with no comparison or details', async () => {
    const w = await render('kpi', { fields: [{ name: 'value' }], rows: [[1284]] }, { label: 'Calls' })
    expect(w.find('.dash-kpi__value').text()).toBe('1,284')
    expect(w.find('.dash-kpi__label').text()).toBe('Calls')
    expect(w.find('.dash-kpi__comparison').exists()).toBe(false)
    expect(w.find('dl').exists()).toBe(false)
  })
  it.each([{}, { label: 'Calls', prefix: '$' }, { size: 'default' }, { size: 'compact' }, { size: 'hero' }])('scopes heading typography to hero with options %j', async (options) => {
    const style = document.createElement('style')
    style.textContent = `.typography-theme { font-family: "Legacy Body"; --p-font-heading-family: "Hero Heading"; } ${styles}`
    document.head.append(style)
    const theme = document.createElement('div')
    theme.className = 'typography-theme'
    document.body.append(theme)
    try {
      const w = await render('kpi', { fields: [{ name: 'value' }], rows: [[1284]] }, options)
      theme.append(w.element)
      const value = getComputedStyle(w.find('.dash-kpi__value').element)
      const hero = options.size === 'hero'
      expect(value.fontFamily).toBe(hero ? '"Hero Heading"' : '"Legacy Body"')
      expect(value.fontVariantNumeric).toBe(hero ? 'tabular-nums lining-nums' : 'tabular-nums')
      if (!options.size) {
        expect(value.fontSize).toBe('32px')
        expect(value.fontWeight).toBe('600')
        expect(value.lineHeight).toBe('1.2')
      }
    }
    finally {
      theme.remove()
      style.remove()
    }
  })
  it.each([['up', 'bad'], ['down', 'good']])('colours a decrease for good_direction %s', async (good_direction, tone) => {
    const w = await render('kpi', { value: 75, prior: 100 }, { prefix: '$', good_direction, baseline_label: 'Prior 90 days' }, { previous: 'prior' })
    expect(w.find(`.dash-kpi__delta--${tone}`).text()).toContain('−25.0%')
    expect(w.find('.dash-kpi__delta').text()).toContain('↓')
    expect(w.find('.dash-kpi__baseline').text()).toBe('Prior 90 days: $100')
  })
  it.each(['string', 'list'])('resolves %s mappings for the value and comparison', async (form) => {
    const fields = form === 'string' ? { value: 'current', previous: 'prior' } : { value: ['current'], previous: ['prior'] }
    const w = await render('kpi', { current: 75, prior: 100 }, { prefix: '$' }, fields)
    expect(w.find('.dash-kpi__value').text()).toBe('$75')
    expect(w.find('.dash-kpi__delta').text()).toContain('−25.0%')
    expect(w.find('.dash-kpi__baseline').text()).toBe('Previous: $100')
    expect(host.events.slice(-1)[0]).toMatchObject({ status: 'ready' })
  })
  it.each(['string', 'list'])('validates the comparison through a %s mapping before ready', async (form) => {
    await render('kpi', { value: 75, prior: 'oops' }, {}, { previous: form === 'string' ? 'prior' : ['prior'] })
    expect(host.events.some(event => event.status === 'ready')).toBe(false)
    expect(host.events.slice(-1)[0]).toMatchObject({ status: 'error', error: { code: 'format_mismatch', field: 'prior' } })
  })
  it('ignores an unmapped previous data field', async () => {
    const w = await render('kpi', { value: 75, previous: 'unused' })
    expect(w.find('.dash-kpi__comparison').exists()).toBe(false)
    expect(host.events.slice(-1)[0]).toMatchObject({ status: 'ready' })
  })
  it('renders the prior and selected pair with exact decimal digits and missing cells', async () => {
    const w = await render('kpi', { value: 38, prior: '12345678901234567890', selected: null }, {
      details: [{ field: 'prior', label: 'Prior 90 days' }, { field: 'selected', label: 'Selected 90 days', unit: ' calls' }],
    })
    expect(w.findAll('dt').map(n => n.text())).toEqual(['Prior 90 days', 'Selected 90 days'])
    expect(w.findAll('dd').map(n => n.text())).toEqual(['12,345,678,901,234,567,890', 'No value'])
  })
  it('keeps a zero baseline visible without inventing a percent delta', async () => {
    const w = await render('kpi', { value: 4, previous: 0 }, {}, { previous: 'previous' })
    expect(w.find('.dash-kpi__delta').exists()).toBe(false)
    expect(w.text()).toContain('Change unavailable')
    expect(w.text()).toContain('Previous: 0')
  })
  it('does not decorate a missing main reading with units or a plus sign', async () => {
    const w = await render('kpi', { value: null }, { prefix: '$', unit: '%', signed: true })
    expect(w.find('[data-missing]').text()).toBe('No value')
  })
  it('reports invalid supporting data before ready', async () => {
    await render('kpi', { value: 1, prior: 'oops' }, { details: [{ field: 'prior', label: 'Prior' }] })
    expect(host.events.slice(-1)[0]).toMatchObject({ status: 'error', error: { code: 'format_mismatch', field: 'prior' } })
  })
})

describe('stats readings', () => {
  it('writes a text to read in a quiet form, and gives it the free width', async () => {
    const note = 'Two people are ill. Anna takes the phones until 14:00.'
    const items = [{ field: 'calls', label: 'Calls' }, { field: 'open', label: 'Open' }, { field: 'plan', label: 'Plan' }, { field: 'note', label: 'Shift note' }, { field: 'state', label: 'State', format: 'status', tones: { Busy: 'bad' } }]
    const w = await render('stats', { calls: 41, open: true, plan: 'Business', note, state: 'Busy' }, { items })
    expect(w.findAll('dd').map(n => n.classes().includes('dash-stats__prose'))).toEqual([false, false, true, true, false])
    expect(w.findAll('.dash-stats__item').map(n => n.classes().includes('dash-stats__item--note'))).toEqual([false, false, false, true, false])
    expect(w.get('.dash-stats--note').attributes('style')).toContain('fit-content(12rem) fit-content(12rem) fit-content(12rem) minmax(14rem, 1fr) fit-content(12rem)')
    // A strip of two rows keeps its columns, and the note takes a row.
    const two = await render('stats', { calls: 41, open: true, plan: 'Business', note, state: 'Busy' }, { items, columns: 3 })
    expect(two.find('.dash-stats--note').exists()).toBe(false)
    expect(two.find('.dash-stats__item--note').exists()).toBe(true)
  })
  it('renders all eight summary readings with deliberate responsive columns', async () => {
    const items = Array.from({ length: 8 }, (_, i) => ({ field: `v${i}`, label: `Reading ${i}` }))
    const w = await render('stats', Object.fromEntries(items.map(item => [item.field, 24])), { columns: 8, items })
    expect(w.findAll('dd')).toHaveLength(8)
    expect(w.get('.dash-stats').attributes('style')).toContain('--dash-stats-columns: 8')
    expect(w.get('.dash-stats').classes()).toContain('dash-stats--columns')
  })
  const options = { items: [{ field: 'calls', label: 'Calls' }, { field: 'spend', label: 'Spend', prefix: '$' }, { field: 'latency', label: 'Latency', unit: ' ms' }] }
  it('renders record readings in declared order, retaining zero, decimals and null', async () => {
    const w = await render('stats', { calls: 0, spend: '12.50', latency: null }, options)
    expect(w.findAll('dt').map(n => n.text())).toEqual(['Calls', 'Spend', 'Latency'])
    expect(w.findAll('dd').map(n => n.text())).toEqual(['0', '$12.50', 'No value'])
    expect(host.events.slice(-1)[0]).toMatchObject({ status: 'ready' })
  })
  it('reports a missing or nonnumeric item as an error', async () => {
    await render('stats', { calls: 4, spend: 'wrong', latency: 20 }, options)
    expect(host.events.slice(-1)[0]).toMatchObject({ status: 'error', error: { field: 'spend' } })
  })
  it.each(['rows', 'schema'])('renders a numeric record field named %s', async (field) => {
    const w = await render('stats', { [field]: 24 }, { items: [{ field, label: field }] })
    expect(w.find('dd').text()).toBe('24')
    expect(host.events.slice(-1)[0]).toMatchObject({ status: 'ready' })
  })
  it('shows the change of an item against its previous field, as the number card does', async () => {
    const items = [
      { field: 'revenue', label: 'Revenue', previous: 'revenue_before', format: 'compact', currency: 'USD' },
      { field: 'refunds', label: 'Refund rate', previous: 'refunds_before', format: 'percent', good_direction: 'down' },
      { field: 'fresh', label: 'New customers', previous: 'fresh_before' },
      { field: 'calls', label: 'Calls' },
    ]
    const w = await render('stats', { revenue: '2916000', revenue_before: 2128000, refunds: 0.02, refunds_before: 0.025, fresh: 4, fresh_before: 0, calls: 7 }, { items })
    const cells = w.findAll('.dash-stats__item')
    expect(cells[0]!.get('.dash-kpi__delta').classes()).toContain('dash-kpi__delta--good')
    expect(cells[0]!.get('.dash-kpi__delta').text()).toContain('+37.0%')
    expect(cells[0]!.get('.dash-kpi__delta').attributes('title')).toBe('Previous: $2.13M')
    expect(cells[1]!.get('.dash-kpi__delta').classes()).toContain('dash-kpi__delta--good')
    expect(cells[1]!.get('[data-amount]').text()).toBe('0.5 pts')
    expect(cells[2]!.text()).toContain('Change unavailable')
    expect(cells[3]!.find('.dash-stats__change').exists()).toBe(false)
  })
  it('gives the short numbers of one unit in a strip one style', async () => {
    const money = { format: 'compact', currency: 'USD' }
    const strip = async (data: object, items: object[]) => (await render('stats', data, { items })).findAll('dd[part="value"]').map(n => n.text())
    expect(await strip({ a: 229400, b: 99800, c: 389.61, d: 85612 }, [{ field: 'a', label: 'A', ...money }, { field: 'b', label: 'B', ...money }, { field: 'c', label: 'C', ...money }, { field: 'd', label: 'D', format: 'compact' }]))
      .toEqual(['$229K', '$100K', '$389.61', '85.6K'])
    expect(await strip({ a: 47013, b: 85612 }, [{ field: 'a', label: 'A', format: 'compact' }, { field: 'b', label: 'B', format: 'compact' }])).toEqual(['47,013', '85,612'])
    // Numbers in full keep their own decimals: a count beside an average is not a column.
    expect(await strip({ a: 7384, b: 2.45 }, [{ field: 'a', label: 'A' }, { field: 'b', label: 'B' }])).toEqual(['7,384', '2.45'])
  })
  it('reports a previous field that the record does not have', async () => {
    await render('stats', { calls: 4 }, { items: [{ field: 'calls', label: 'Calls', previous: 'calls_before' }] })
    expect(host.events.slice(-1)[0]).toMatchObject({ status: 'error', error: { code: 'format_mismatch', field: 'calls_before' } })
  })
  it('shows options.label as the heading of the strip, and names the list with it', async () => {
    const w = await render('stats', { calls: 4 }, { label: 'This month', items: [{ field: 'calls', label: 'Calls' }] })
    expect(w.get('[part="title"]').text()).toBe('This month')
    expect(w.get('dl').attributes('aria-label')).toBe('This month')
    expect((await render('stats', { calls: 4 }, { items: [{ field: 'calls', label: 'Calls' }] })).find('[part="title"]').exists()).toBe(false)
  })
  it('shows true and false as Yes and No', async () => {
    const w = await render('stats', { open: true, late: false }, { items: [{ field: 'open', label: 'Open' }, { field: 'late', label: 'Late' }] })
    expect(w.findAll('dd').map(n => n.text())).toEqual(['Yes', 'No'])
    expect(host.events.slice(-1)[0]).toMatchObject({ status: 'ready' })
  })
  it('shows a status as the chip of a table, and a plain text as text, beside the numbers', async () => {
    const w = await render('stats', { state: 'On time', plan: 'Pro', since: '2026-12-01', late: true, days: 12, owner: null }, { items: [
      { field: 'state', label: 'Delivery', format: 'status', tones: { 'On time': 'good' } },
      { field: 'plan', label: 'Plan' },
      { field: 'since', label: 'Since' },
      { field: 'late', label: 'Late', format: 'status', tones: { Yes: 'bad' } },
      { field: 'days', label: 'Days' },
      { field: 'owner', label: 'Owner', format: 'status' },
    ] })
    expect(w.findAll('dd').map(n => n.text())).toEqual(['On time', 'Pro', '2026-12-01', 'Yes', '12', 'No value'])
    expect(w.findAll('.dash-table__status').map(n => [n.text(), n.attributes('data-tone')])).toEqual([['On time', 'good'], ['Yes', 'bad']])
    expect(w.findAll('dd')[1]!.classes()).toContain('dash-stats__text')
    expect(host.events.slice(-1)[0]).toMatchObject({ status: 'ready' })
  })
  it.each([{ format: 'compact' }, { unit: ' ms' }, { previous: 'before' }])('keeps a text an error where the item asks for a number with %j', async (option) => {
    await render('stats', { a: 'fast', before: 1 }, { items: [{ field: 'a', label: 'A', ...option }] })
    expect(host.events.slice(-1)[0]).toMatchObject({ status: 'error', error: { code: 'format_mismatch', field: 'a' } })
  })
  it('rejects a frame in place of a record', async () => {
    await render('stats', { fields: [], rows: [] }, options)
    expect(host.events.slice(-1)[0]).toMatchObject({ status: 'error', error: { code: 'format_mismatch' } })
  })
})

it.skipIf(!process.env.DASHBOARDS_PLAYWRIGHT_PACKAGE).each([346, 390])('fits every L and O session row and reaches Messages at %i px of table width', async (width) => {
  const require = createRequire(process.env.DASHBOARDS_PLAYWRIGHT_PACKAGE || import.meta.url)
  const { chromium } = require('@playwright/test')
  const { ops } = JSON.parse(readFileSync('../../../test/fixtures/e21-fit.json', 'utf8')) as {
    ops: { sample: unknown, cases: { id: string, options: object, slot_390: number }[] }
  }
  const browser = await chromium.launch({ headless: true, ignoreDefaultArgs: ['--hide-scrollbars'] })
  try {
    const page = await browser.newPage({ viewport: { width: width + 44, height: 900 } })
    for (const sample of ops.cases) {
      const table = await render('table', ops.sample, sample.options)
      expect(table.get('time').attributes('title')).toBe('2026-12-01')
      expect(table.findAll('time').some(time => time.attributes('title') === '2026-12-01 16:42')).toBe(true)
      const css = styles.replace(/^@import[^\n]+\n/gm, '')
      // The 68 px frame and a 22 px horizontal cue leave the measured scroll viewport.
      await page.setContent(`<style>${css}
        body { margin: 0; font: 14px/1.5 Arial,sans-serif; }
        section { margin-inline: 22px; height: ${sample.slot_390 - 68}px; }
        .dash-table-frame { height: calc(100% - 22px); }
      </style><section>${table.html({ raw: true })}</section>`)
      const result = await page.locator('.dash-table').evaluate((viewport: HTMLElement) => {
        viewport.scrollLeft = viewport.scrollWidth
        const rows = [...viewport.querySelectorAll('tbody > tr')]
        const edge = viewport.getBoundingClientRect()
        const lastColumn = viewport.querySelector('th:last-child')?.getBoundingClientRect()
        return {
          scrolls: viewport.scrollLeft > 0,
          dateTextContained: viewport.querySelector<HTMLElement>('time .dash-sr-only')?.offsetParent === viewport,
          visible: rows.filter(row => row.getBoundingClientRect().bottom <= edge.top + viewport.clientHeight + 1).length,
          messages: lastColumn !== undefined && lastColumn.right <= edge.right + 1,
        }
      })
      expect(result, sample.id).toEqual({ scrolls: true, dateTextContained: true, visible: 20, messages: true })
    }
  }
  finally { await browser.close() }
}, 30_000)
