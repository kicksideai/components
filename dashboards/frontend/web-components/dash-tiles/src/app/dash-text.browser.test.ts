// SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
// @vitest-environment happy-dom
import { readFileSync } from 'node:fs'
import { createRequire } from 'node:module'
import { expect, it, vi } from 'vitest'
import { ref } from 'vue'
import { flushPromises, mount } from '@vue/test-utils'

// The size of the text tile in Chromium. The Markdown renderer is a stand-in with the rules of the host that matter here:
// Like the real renderer, it has no reset: a paragraph keeps the top margin of 1 em from the browser.
// `.data-body` takes its size from --p-font-body-scale (13 px at the scale 1) and its line height from --p-font-body-line-height.

const host = vi.hoisted(() => ({ props: null as unknown, text: '', markdown: 'ready' as 'ready' | 'failed' }))
vi.mock('@wippy-fe/webcomponent-vue', () => ({
  useProps: () => host.props,
  useEvents: () => () => {},
}))
vi.mock('@wippy-fe/proxy', () => ({
  api: { get: () => Promise.resolve({ status: 200, data: { state: 'ready', data: { text: host.text } } }) },
  on: () => () => {},
  loadByTagName: () => host.markdown === 'failed' ? Promise.reject(new Error('Markdown unavailable')) : Promise.resolve(),
}))

const { default: DashText } = await import('./dash-text.vue')

const SENTENCE = 'I spent EUR 2,729.62 in November 2026, up 4.21% from October 2026; spending is projected to reach EUR 2,977.33 in December 2026.'
const LONG = `${SENTENCE} ${SENTENCE} ${SENTENCE}`

const MARKDOWN_STAND_IN = `
class extends HTMLElement {
  static get observedAttributes() { return ['content'] }
  connectedCallback() { this.render() }
  attributeChangedCallback() { this.render() }
  render() {
    const root = this.shadowRoot ?? this.attachShadow({ mode: 'open' })
    const html = (this.getAttribute('content') ?? '').split(/\\n\\s*\\n/).map((block) => {
      if (/^- /.test(block)) return '<ul>' + block.split('\\n').map(line => '<li>' + line.slice(2) + '</li>').join('') + '</ul>'
      const heading = /^(#+) (.*)$/.exec(block)
      return heading ? '<h' + heading[1].length + '>' + heading[2] + '</h' + heading[1].length + '>' : '<p>' + block + '</p>'
    }).join('')
    root.innerHTML = '<style>' +
      '.markdown-container{color:var(--p-text-color);line-height:1.6;width:100%;box-sizing:border-box;overflow-wrap:break-word}' +
      '.data-body{font-size:calc(0.8125rem * var(--p-font-body-scale, 1));font-weight:normal;line-height:var(--p-font-body-line-height, 1.5)}' +
      '.data-body h2{font-size:calc(1.375rem * var(--p-font-heading-scale, 1));font-weight:600}' +
      '.data-body p,.data-body h2{margin-block-end:0.75rem}.data-body p:last-child{margin-block-end:0}' +
      '.data-body ul{margin-block-end:1.25rem;list-style:disc;padding-inline-start:1.5rem}' +
      '</style><article class="data-body markdown-container">' + html + '</article>'
  }
}`

interface Frame { width: number, height?: number, hostStyles?: string, scheme?: 'light' | 'dark' }
interface Measured {
  size: number
  lineHeight: number
  lines: number
  textWidth: number
  scrolls: boolean
  tileScrollsAcross: boolean
  /** The room between the bottom of the label and the top of the text. */
  gap: number | null
  /** The height that the card needs for its content, with its padding. */
  contentHeight: number
  labelSize: number | null
  labelLines: number
  labelColor: string | null
  labelTop: number | null
  cardPaddingTop: number
}

async function measure(text: string, options: Record<string, unknown>, frame: Frame, fallback = false): Promise<Measured> {
  host.text = text
  host.markdown = fallback ? 'failed' : 'ready'
  host.props = ref({ 'tile-id': 'note', 'request-id': 'r1:note', options, 'fields': {}, 'data-sources': { main: { url: '/point', args: {} } } })
  const wrapper = mount(DashText)
  await flushPromises()
  await new Promise(resolve => setTimeout(resolve, 10))
  await flushPromises()
  try {
    const { chromium } = createRequire(process.env.DASHBOARDS_PLAYWRIGHT_PACKAGE ?? import.meta.url)('@playwright/test')
    const browser = await chromium.launch({ headless: true })
    try {
      const page = await browser.newPage({ colorScheme: frame.scheme ?? 'light' })
      await page.setContent('<style>body{margin:0;font:16px/1.5 Arial,sans-serif}</style><div id="slot"></div>')
      const css = readFileSync('src/styles.css', 'utf8').replace(/^@import[^\n]+\n/gm, '')
      return await page.evaluate(({ markup, css, frame, stand, fallback }: { markup: string, css: string, frame: Frame, stand: string, fallback: boolean }) => {
        if (!fallback)
          customElements.define('wippy-markdown', (0, eval)(`(${stand})`))
        const slot = document.getElementById('slot') as HTMLElement
        const root = slot.attachShadow({ mode: 'open' })
        const dark = frame.scheme === 'dark'
        root.innerHTML = `<style>
          ${css}
          :host { display: block; width: ${frame.width}px; height: ${frame.height ?? 240}px; --p-text-color: ${dark ? '#f2f2f5' : '#25252d'}; --p-text-muted-color: ${dark ? '#a6a6b3' : '#5d5d6b'}; ${frame.hostStyles ?? ''} }
        </style>${markup}`
        const q = (selector: string) => root.querySelector(selector) as HTMLElement | null
        const scroll = q('[data-tile-scroll]') as HTMLElement
        const card = q('.dash-text') as HTMLElement
        const label = q('.dash-text__label')
        const text = (q('wippy-markdown')?.shadowRoot?.querySelector('p, li, h2')
          ?? q('.dash-text__plain')) as HTMLElement
        const style = getComputedStyle(text)
        const range = document.createRange()
        range.selectNodeContents(text)
        const lines = new Set([...range.getClientRects()].map(rect => Math.round(rect.top))).size
        const labelBox = label?.getBoundingClientRect()
        return {
          size: Number.parseFloat(style.fontSize),
          lineHeight: Number.parseFloat(style.lineHeight),
          lines,
          textWidth: text.getBoundingClientRect().width,
          scrolls: scroll.scrollHeight > scroll.clientHeight + 1,
          tileScrollsAcross: scroll.scrollWidth > scroll.clientWidth + 1,
          gap: labelBox ? text.getBoundingClientRect().top - labelBox.bottom : null,
          contentHeight: card.scrollHeight,
          labelLines: label ? Math.round(label.getBoundingClientRect().height / Number.parseFloat(getComputedStyle(label).lineHeight)) : 0,
          labelSize: label ? Number.parseFloat(getComputedStyle(label).fontSize) : null,
          labelColor: label ? getComputedStyle(label).color : null,
          labelTop: labelBox ? labelBox.top - scroll.getBoundingClientRect().top : null,
          cardPaddingTop: Number.parseFloat(getComputedStyle(card).paddingTop),
        }
      }, { markup: wrapper.html({ raw: true }), css, frame, stand: MARKDOWN_STAND_IN, fallback })
    }
    finally { await browser.close() }
  }
  finally { wrapper.unmount() }
}

const chromium = it.skipIf(!process.env.DASHBOARDS_PLAYWRIGHT_PACKAGE)

chromium('draws a short sentence larger than body text and smaller than a KPI number, and larger in a wider tile', async () => {
  const sizes: number[] = []
  for (const width of [200, 358, 500, 800, 1200]) {
    const result = await measure(SENTENCE, { label: 'State of my finances' }, { width, height: 400 })
    // Body text of the renderer is 13 px, the number of a KPI 32 px.
    expect(result.size, `${width} px`).toBeGreaterThanOrEqual(16)
    expect(result.size, `${width} px`).toBeLessThanOrEqual(26)
    expect(result.lineHeight / result.size, `${width} px`).toBeCloseTo(1.4, 1)
    // A line has at most about 70 characters: 32 em at the average width of 0.5 em would be 64.
    expect(result.textWidth, `${width} px`).toBeLessThanOrEqual(result.size * 32 + 1)
    expect(result.tileScrollsAcross, `${width} px`).toBe(false)
    sizes.push(result.size)
  }
  expect(sizes).toEqual([...sizes].sort((a, b) => a - b))
  expect(new Set(sizes).size).toBe(4)
}, 120_000)

chromium('keeps a long text, a list and a heading at the size of body text', async () => {
  for (const text of [LONG, '- rent\n- food', '## Spending\n\nI spent 12.', 'First.\n\nSecond.']) {
    const result = await measure(text, {}, { width: 500, height: 400 })
    expect(result.size, text).toBe(text.startsWith('##') ? 22 : 13)
    expect(result.lineHeight / result.size, text).toBeCloseTo(1.5, 1)
    // The padding of a Markdown text is the same as before.
    expect(result.cardPaddingTop, text).toBe(0)
  }
}, 120_000)

chromium('lets --dash-text-size of the author win over the statement size', async () => {
  const styles = '--dash-text-size: 18px;'
  const author = await measure(SENTENCE, { label: 'Mood' }, { width: 800, height: 300, hostStyles: styles })
  expect(author.size).toBe(18)
  const plain = await measure(SENTENCE, { label: 'Mood' }, { width: 800, height: 300, hostStyles: styles }, true)
  expect(plain.size).toBe(18)
  // A longer text keeps the size of the renderer.
  expect((await measure(LONG, { label: 'Mood' }, { width: 800, height: 300, hostStyles: styles })).size).toBe(13)
}, 120_000)

chromium('draws the statement in the fallback of the plain text with the same size', async () => {
  const markdown = await measure(SENTENCE, { label: 'Mood' }, { width: 500, height: 300 })
  const plain = await measure(SENTENCE, { label: 'Mood' }, { width: 500, height: 300 }, true)
  expect(plain.size).toBeGreaterThan(16)
  expect(plain.size).toBeCloseTo(markdown.size, 1)
}, 120_000)

chromium('draws the label like the label of a KPI, above the text, and nothing more without it', async () => {
  const labelled = await measure(SENTENCE, { label: 'State of my finances' }, { width: 500, height: 300 })
  // The label of a KPI: 14 px, the muted colour, 12 px below the top of the card.
  expect(labelled.labelSize).toBe(14)
  expect(labelled.labelColor).toBe('rgb(93, 93, 107)')
  expect(labelled.labelTop).toBe(12)
  const plain = await measure('A short note about the month.', {}, { width: 500, height: 300 })
  expect(plain.labelSize).toBeNull()
  // A label at the same place in a long text.
  const long = await measure(LONG, { label: 'Notes' }, { width: 500, height: 300 })
  expect(long.labelTop).toBe(12)
  expect(long.size).toBe(13)
  const dark = await measure(SENTENCE, { label: 'State of my finances' }, { width: 500, height: 300, scheme: 'dark' })
  expect(dark.labelColor).toBe('rgb(166, 166, 179)')
  const styled = await measure(SENTENCE, { label: 'x' }, { width: 500, height: 300, hostStyles: '--dash-text-label-color: rgb(1, 2, 3);' })
  expect(styled.labelColor).toBe('rgb(1, 2, 3)')
}, 120_000)

chromium('keeps a short text without a label at the size and the place of body text', async () => {
  for (const text of ['Dates in UTC', SENTENCE]) {
    const markdown = await measure(text, {}, { width: 500, height: 300 })
    expect(markdown.size, text).toBe(13)
    expect(markdown.lineHeight / markdown.size, text).toBeCloseTo(1.5, 1)
    expect(markdown.cardPaddingTop, text).toBe(0)
    expect(markdown.labelSize).toBeNull()
    // A size option does not make it larger.
    expect((await measure(text, { size: 'note' }, { width: 500, height: 300 })).size, text).toBe(13)
    const plain = await measure(text, {}, { width: 500, height: 300 }, true)
    expect(plain.size, text).toBe(16)
    expect(plain.lineHeight / plain.size, text).toBeCloseTo(1.5, 1)
  }
}, 120_000)

chromium('puts the statement directly under its label, with a gap of 0.5 rem, and fits it in a card as high as a KPI', async () => {
  for (const fallback of [false, true]) {
    const tall = await measure(SENTENCE, { label: 'State of my finances' }, { width: 500, height: 320 }, fallback)
    expect(tall.gap, `fallback ${fallback}`).toBeGreaterThanOrEqual(7.5)
    expect(tall.gap, `fallback ${fallback}`).toBeLessThanOrEqual(8.5)
    expect(tall.scrolls).toBe(false)
    // At the width of a phone the sentence fits a card of the height of a KPI.
    const phone = await measure(SENTENCE, { label: 'State of my finances' }, { width: 358, height: 218 }, fallback)
    expect(phone.scrolls).toBe(false)
    expect(phone.tileScrollsAcross).toBe(false)
  }
  // Without room the card scrolls, as every card does.
  const small = await measure(SENTENCE, { label: 'State of my finances' }, { width: 358, height: 90 })
  expect(small.scrolls).toBe(true)
}, 120_000)

chromium('breaks a long word of the label inside a narrow tile', async () => {
  const word = 'Verylongwordwithoutanyspaceinthelabelofthetile'
  for (const fallback of [false, true]) {
    const result = await measure('Short.', { label: word }, { width: 160, height: 300 }, fallback)
    expect(result.tileScrollsAcross, `fallback ${fallback}`).toBe(false)
    expect(result.labelLines, `fallback ${fallback}`).toBeGreaterThan(1)
  }
}, 120_000)
