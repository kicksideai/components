// SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
// @vitest-environment happy-dom
import { readFileSync } from 'node:fs'
import { createRequire } from 'node:module'
import { resolve } from 'node:path'
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import { ref } from 'vue'
import { flushPromises, mount } from '@vue/test-utils'
import PrimeVue from 'primevue/config'
import type { Component } from 'vue'

// The CSS parts of the tiles (tile contract section 5.9). Each tile renders in each of its states. The `part`
// values that it renders must equal the `css.parts` that its component entry declares: no rendered part
// is undeclared, and every declared part is rendered in some state. Chromium then reaches each rendered
// part from outside the shadow root with ::part().

const host = vi.hoisted(() => ({
  props: null as unknown,
  responses: {} as Record<string, unknown>,
  markdown: 'ready' as 'ready' | 'failed',
}))
vi.mock('@wippy-fe/webcomponent-vue', () => ({
  useProps: () => host.props,
  useEvents: () => () => {},
}))
vi.mock('@wippy-fe/proxy', () => ({
  // The tile adds the arguments as a query string.
  api: { get: (url: string) => Promise.resolve({ status: 200, data: { state: 'ready', data: host.responses[url.split('?')[0] ?? ''] } }) },
  on: () => () => {},
  loadByTagName: (tag: string) => tag === 'wippy-markdown' && host.markdown === 'failed'
    ? Promise.reject(new Error('Markdown unavailable')) : Promise.resolve(),
}))

const { default: Kpi } = await import('./dash-kpi.vue')
const { default: Stats } = await import('./dash-stats.vue')
const { default: Text } = await import('./dash-text.vue')
const { default: Select } = await import('./dash-select.vue')
const { default: Chart } = await import('./dash-chart.vue')
const { default: ECharts } = await import('./dash-echarts.vue')
const { default: Table } = await import('./dash-table.vue')

// The declared parts: the registry entries of the module, and the package.json of the bundle for its own tag.
const { load } = createRequire(import.meta.url)('js-yaml') as { load: (text: string) => { entries: Array<{ name: string, meta?: { css?: { parts?: Record<string, string>, properties?: Record<string, string> } } }> } }
const registry = load(readFileSync(resolve(process.cwd(), '../../../src/components/_index.yaml'), 'utf8')).entries
const declared = (tag: string) => Object.keys(registry.find(entry => entry.name === tag)?.meta?.css?.parts ?? {}).sort()

const frame = (names: Array<[string, string]>, rows: unknown[][]) => ({
  fields: names.map(([name, type]) => ({ name, type })), rows,
})
const categories = frame([['x', 'string'], ['y', 'number']], [['A', 4], ['B', 9]])
const series = frame([['x', 'string'], ['y', 'number'], ['model', 'string']], [['A', 4, 'one'], ['A', 5, 'two'], ['B', 9, 'one'], ['B', 2, 'two']])
const days = frame([['day', 'date'], ['amount', 'number'], ['model', 'string']], [
  ['2026-11-01', 3, 'one'], ['2026-11-01', 2, 'two'], ['2026-11-02', 4, 'one'], ['2026-11-02', 1, 'two'],
])

interface State {
  name: string
  options?: Record<string, unknown>
  fields?: Record<string, unknown>
  // The response of each data source; `main` is always read.
  data: Record<string, unknown>
  markdown?: 'ready' | 'failed'
  /** The width of the tile, for a state that depends on it. */
  width?: number
  // Every part that this state renders, as [selector, part]. The selector matches all elements of that part in the
  // state, and every element with a `part` attribute matches one pair, so the list is the full set, both ways. A
  // part that several branches of a template render (body, baseline, row, cell) has a pair for each branch.
  expect: Array<[selector: string, part: string]>
}

const month = (back: number) => {
  const now = new Date()
  return new Date(Date.UTC(now.getUTCFullYear(), now.getUTCMonth() - back)).toISOString().slice(0, 7)
}
const months = frame([['month', 'string'], ['amount', 'number']], [[month(1), 5], [month(0), 2]])

const tiles: Array<{ tag: string, component: Component, states: State[] }> = [
  {
    tag: 'dash-kpi',
    component: Kpi,
    states: [
      { name: 'value and label', options: { label: 'Calls' }, data: { main: { value: 42 } }, expect: [['p.dash-kpi__label', 'label'], ['p.dash-kpi__value', 'value']] },
      { name: 'value with no reading', options: { label: 'Calls' }, data: { main: { value: null } }, expect: [['p.dash-kpi__label', 'label'], ['p.dash-kpi__value--none', 'value']] },
      {
        name: 'previous value',
        options: { label: 'Calls' },
        fields: { previous: 'previous' },
        data: { main: { value: 42, previous: 21 } },
        expect: [['p.dash-kpi__label', 'label'], ['p.dash-kpi__value', 'value'], ['span.dash-kpi__delta', 'delta'], ['p.dash-kpi__baseline', 'baseline']],
      },
      {
        name: 'previous field without a previous reading',
        fields: { previous: 'previous' },
        data: { main: { value: 42, previous: null } },
        expect: [['p.dash-kpi__value', 'value'], ['span.dash-kpi__baseline', 'baseline'], ['p.dash-kpi__baseline', 'baseline']],
      },
      {
        name: 'caption and details',
        options: { eyebrow: 'Calls', caption: 'Since Monday', details: [{ field: 'errors', label: 'Errors' }] },
        data: { main: { value: 42, errors: 3 } },
        expect: [['p.dash-kpi__eyebrow', 'label'], ['p.dash-kpi__value', 'value'], ['p.dash-kpi__caption', 'caption'], ['dl.dash-kpi__details', 'details']],
      },
      {
        name: 'eyebrow above the label',
        options: { eyebrow: 'This week', label: 'Calls' },
        data: { main: { value: 42 } },
        expect: [['p.dash-kpi__eyebrow', 'eyebrow'], ['p.dash-kpi__label:not(.dash-kpi__eyebrow)', 'label'], ['p.dash-kpi__value', 'value']],
      },
      {
        name: 'trend',
        data: { main: { value: 42 }, trend: categories },
        expect: [['p.dash-kpi__value', 'value'], ['div.dash-kpi__trend', 'trend'], ['p.dash-kpi__trend-label', 'trend-label'], ['p.dash-kpi__trend-range', 'trend-range']],
      },
      {
        name: 'trend with an open period',
        width: 300,
        data: { main: { value: 42 }, trend: months },
        expect: [['p.dash-kpi__value', 'value'], ['div.dash-kpi__trend', 'trend'], ['p.dash-kpi__trend-label', 'trend-label'], ['p.dash-kpi__trend-range', 'trend-range'], ['.dash-kpi__trend-range span:last-child', 'open-period']],
      },
    ],
  },
  {
    tag: 'dash-stats',
    component: Stats,
    states: [
      { name: 'readings', options: { items: [{ field: 'calls', label: 'Calls' }, { field: 'errors', label: 'Errors' }] }, data: { main: { calls: 42, errors: 3 } },
        expect: [['dl.dash-stats', 'list'], ['div.dash-stats__item', 'item'], ['.dash-stats__item dt', 'label'], ['.dash-stats__item dd', 'value']],
      },
      { name: 'status', options: { items: [{ field: 'state', label: 'State', format: 'status', tones: { Late: 'bad' } }] }, data: { main: { state: 'Late' } },
        expect: [['dl.dash-stats', 'list'], ['div.dash-stats__item', 'item'], ['.dash-stats__item dt', 'label'], ['.dash-stats__item dd', 'value'], ['span.dash-table__status', 'status']],
      },
      { name: 'heading and change', options: { label: 'This month', items: [{ field: 'calls', label: 'Calls', previous: 'before' }] }, data: { main: { calls: 42, before: 40 } },
        expect: [['p.dash-stats__title', 'title'], ['dl.dash-stats', 'list'], ['div.dash-stats__item', 'item'], ['.dash-stats__item dt', 'label'], ['.dash-stats__item dd[part]', 'value'], ['span.dash-kpi__delta', 'delta']],
      },
    ],
  },
  {
    tag: 'dash-text',
    component: Text,
    states: [
      { name: 'markdown ready', data: { main: { text: 'Notes' } }, expect: [['wippy-markdown.dash-text__markdown', 'body']] },
      { name: 'label above the text', options: { label: 'State of my finances' }, data: { main: { text: 'Notes' } }, expect: [['p.dash-text__label', 'label'], ['wippy-markdown.dash-text__markdown', 'body']] },
      { name: 'markdown unavailable', markdown: 'failed', data: { main: { text: 'Notes' } }, expect: [['p.dash-text__plain', 'body']] },
      { name: 'missing text', markdown: 'failed', data: { main: { text: null } }, expect: [['p.dash-text__none', 'body']] },
    ],
  },
  {
    tag: 'dash-select',
    component: Select,
    states: [
      { name: 'choices', options: { label: 'Model' }, fields: { value: 'value', label: 'label' }, data: { main: frame([['value', 'string'], ['label', 'string']], [['a', 'A'], ['b', 'B']]) },
        expect: [['p.dash-select__label', 'label'], ['.dash-select__control', 'control']],
      },
    ],
  },
  {
    tag: 'dash-chart',
    component: Chart,
    states: [
      { name: 'one series', options: { kind: 'bar', label: 'Calls' }, fields: { x: 'x', y: ['y'] }, data: { main: categories }, expect: [['figcaption.dash-chart__title', 'title'], ['.dash-chart__plot', 'plot']] },
      {
        name: 'several series',
        options: { kind: 'bar', label: 'Calls' },
        fields: { x: 'x', y: ['y'], series: 'model' },
        data: { main: series },
        expect: [['figcaption.dash-chart__title', 'title'], ['.dash-chart__plot', 'plot'], ['ul.dash-chart__legend', 'legend'], ['.dash-chart__legend span.dash-chart__swatch', 'swatch']],
      },
      {
        name: 'open period',
        options: { kind: 'bar', label: 'Calls' },
        fields: { x: 'month', y: ['amount'] },
        data: { main: months },
        expect: [['figcaption.dash-chart__title', 'title'], ['.dash-chart__plot', 'plot'], ['ul.dash-chart__legend', 'legend'], ['.dash-chart__legend span.dash-chart__swatch', 'swatch'], ['.dash-chart__open > [part="open-period"]', 'open-period']],
      },
      {
        name: 'doughnut with values',
        options: { kind: 'doughnut', size: 'values', label: 'Calls', unit: ' calls' },
        fields: { x: 'x', y: ['y'] },
        data: { main: categories },
        expect: [['figcaption.dash-chart__title', 'title'], ['.dash-chart__plot', 'plot'], ['ul.dash-chart__legend', 'legend'], ['.dash-chart__legend span.dash-chart__swatch', 'swatch'], ['p.dash-ring__centre', 'total']],
      },
    ],
  },
  {
    tag: 'dash-echarts',
    component: ECharts,
    states: [
      { name: 'one series', options: { kind: 'bar', label: 'Calls' }, fields: { x: 'x', y: ['y'] }, data: { main: categories }, expect: [['figcaption.dash-chart__title', 'title'], ['.dash-chart__plot', 'plot']] },
      {
        name: 'several series',
        options: { kind: 'line', label: 'Calls' },
        fields: { x: 'day', y: ['amount'], series: 'model' },
        data: { main: days },
        expect: [['figcaption.dash-chart__title', 'title'], ['.dash-chart__plot', 'plot'], ['ul.dash-chart__legend', 'legend'], ['.dash-chart__legend span.dash-chart__swatch', 'swatch']],
      },
      {
        name: 'open period',
        options: { kind: 'bar', label: 'Calls' },
        fields: { x: 'month', y: ['amount'] },
        data: { main: months },
        expect: [['figcaption.dash-chart__title', 'title'], ['.dash-chart__plot', 'plot'], ['ul.dash-chart__legend', 'legend'], ['.dash-chart__legend span.dash-chart__swatch', 'swatch'], ['.dash-chart__open > [part="open-period"]', 'open-period']],
      },
      {
        name: 'doughnut',
        options: { kind: 'doughnut', label: 'Calls' },
        fields: { x: 'x', y: ['y'] },
        data: { main: categories },
        expect: [['figcaption.dash-chart__title', 'title'], ['.dash-chart__plot', 'plot'], ['ul.dash-chart__legend', 'legend'], ['.dash-chart__legend span.dash-chart__swatch', 'swatch'], ['p.dash-ring__centre', 'total']],
      },
      {
        name: 'context line',
        options: { kind: 'bar', label: 'Calls' },
        fields: { x: 'x', y: ['y'] },
        data: { main: categories, context: { text: 'Illustrative, not causal.' } },
        expect: [['figcaption.dash-chart__title', 'title'], ['.dash-chart__plot', 'plot'], ['p.dash-chart__context', 'context']],
      },
      {
        name: 'ring with caption',
        options: { kind: 'ring', label: 'Done', caption: 'Complete', value_label: 'done', total_label: 'planned' },
        data: { main: frame([['value', 'number'], ['total', 'number']], [[80, 100]]) },
        expect: [['figcaption.dash-chart__title', 'title'], ['.dash-chart__plot', 'plot'], ['strong.dash-ring__percentage', 'ring-value'], ['span.dash-ring__caption', 'ring-caption'], ['p.dash-ring__denominator', 'denominator']],
      },
    ],
  },
  {
    tag: 'dash-table',
    component: Table,
    states: [
      {
        name: 'caption and a status column',
        options: { label: 'Jobs', column_formats: { status: { format: 'status', tones: { Ready: 'good', Failed: 'bad' } } } },
        data: { main: frame([['job', 'string'], ['status', 'string']], [['one', 'Ready'], ['two', 'Failed']]) },
        expect: [
          ['caption.dash-table__caption', 'caption'], ['thead', 'head'], ['thead th', 'header-cell'],
          ['tbody tr', 'row'], ['tbody td', 'cell'], ['tbody span.dash-table__status', 'status'],
        ],
      },
      {
        name: 'a phone with narrow columns',
        options: { narrow_columns: ['job'] },
        width: 346,
        data: { main: frame([['job', 'string'], ['runs', 'number'], ['status', 'string']], [['one', 3, 'Ready']]) },
        expect: [
          ['caption.dash-table__caption', 'caption'], ['button.dash-table__more', 'columns-toggle'], ['thead', 'head'],
          ['thead th', 'header-cell'], ['tbody tr', 'row'], ['tbody td', 'cell'],
        ],
      },
      { name: 'no rows', data: { main: frame([['job', 'string'], ['status', 'string']], []) }, expect: [['thead', 'head'], ['thead th', 'header-cell'], ['tbody tr', 'row'], ['td.dash-table__none', 'cell']] },
    ],
  },
]

beforeEach(() => {
  // happy-dom does not resolve the colour probes of the chart tiles. Give them a colour, so that the legend draws.
  const native = window.getComputedStyle.bind(window)
  vi.spyOn(window, 'getComputedStyle').mockImplementation(element => (element as HTMLElement).classList?.contains('dash-probe')
    ? { color: 'rgb(20, 20, 20)', backgroundColor: 'rgb(200, 200, 200)', fontFamily: 'Figtree, sans-serif' } as CSSStyleDeclaration
    : native(element))
  vi.stubGlobal('matchMedia', () => ({ addEventListener: () => {}, removeEventListener: () => {} }))
})
afterEach(() => {
  vi.restoreAllMocks()
  vi.unstubAllGlobals()
})

async function settle() {
  await flushPromises()
  await new Promise(resolve => setTimeout(resolve, 20))
  await flushPromises()
}

async function render(component: Component, state: State) {
  host.responses = {}
  const sources: Record<string, unknown> = {}
  for (const [name, data] of Object.entries(state.data)) {
    host.responses[`/point/${name}`] = data
    sources[name] = { url: `/point/${name}`, args: {}, required: name === 'main' }
  }
  host.markdown = state.markdown ?? 'ready'
  const props = ref<Record<string, unknown>>({
    'tile-id': 'sample', 'request-id': 'r1:sample', 'data-sources': { main: sources.main }, 'options': state.options ?? {}, 'fields': state.fields ?? {},
  })
  host.props = props
  if (state.width !== undefined) {
    const width = state.width
    vi.spyOn(HTMLElement.prototype, 'clientWidth', 'get').mockReturnValue(width)
    vi.stubGlobal('ResizeObserver', class {
      constructor(private callback: (entries: unknown[]) => void) {}
      observe() { this.callback([{ contentRect: { width, height: 100 } }]) }
      disconnect() {}
    })
  }
  const wrapper = mount(component, { global: { plugins: [[PrimeVue, { unstyled: true }]] } })
  await settle()
  if (Object.keys(sources).length > 1) {
    // The board sends an optional input with a later request, as the ECharts test does.
    props.value = { ...props.value, 'data-sources': sources, 'request-id': 'r2:sample' }
    await settle()
  }
  // Direction one: each listed pair matches an element, and every element it matches carries that part.
  for (const [selector, part] of state.expect) {
    const nodes = [...wrapper.element.querySelectorAll(selector)]
    expect(nodes.length, `${selector} in ${state.name}`).toBeGreaterThan(0)
    for (const node of nodes)
      expect(node.getAttribute('part'), `${selector} in ${state.name}`).toBe(part)
  }
  // Direction two: each element with a part is listed with that part.
  for (const node of wrapper.element.querySelectorAll('[part]')) {
    const part = node.getAttribute('part')
    expect(state.expect.some(([selector, listed]) => listed === part && node.matches(selector)),
      `<${node.tagName.toLowerCase()} class="${node.getAttribute('class') ?? ''}" part="${part}"> in ${state.name} is not in the expected list`).toBe(true)
  }
  const markup = wrapper.html({ raw: true })
  const parts = [...new Set([...wrapper.element.querySelectorAll('[part]')].map(node => node.getAttribute('part') ?? ''))].sort()
  wrapper.unmount()
  if (state.width !== undefined) {
    vi.spyOn(HTMLElement.prototype, 'clientWidth', 'get').mockRestore()
    vi.stubGlobal('ResizeObserver', undefined)
  }
  return { markup, parts }
}

const rendered: Array<{ tag: string, state: string, markup: string, parts: string[] }> = []

describe('the parts of each tile and its css block', () => {
  for (const { tag, component, states } of tiles) {
    it(`${tag} renders exactly the parts that its component entry declares`, async () => {
      const names = declared(tag)
      expect(names.length, `${tag} declares no part`).toBeGreaterThan(0)
      const seen = new Set<string>()
      for (const state of states) {
        const { markup, parts } = await render(component, state)
        rendered.push({ tag, state: state.name, markup, parts })
        // Direction one: a part that a state renders is declared.
        const undeclared = parts.filter(part => !names.includes(part))
        expect(undeclared, `${tag} (${state.name}) renders parts that css.parts does not declare`).toEqual([])
        parts.forEach(part => seen.add(part))
      }
      // Direction two: a declared part is rendered in at least one state.
      const missing = names.filter(part => !seen.has(part))
      expect(missing, `${tag} declares parts that no state renders`).toEqual([])
    }, 30_000)
  }

  it('the artifact tile declares no part and renders none', () => {
    expect(declared('dash-artifact')).toEqual([])
    expect(readFileSync(resolve(process.cwd(), 'src/app/dash-artifact.vue'), 'utf8')).not.toMatch(/\spart=/)
  })

  it('keeps every part name inside the contract and every part off the frame content', () => {
    for (const { tag } of tiles) {
      for (const part of declared(tag))
        expect(part, tag).toMatch(/^[a-z][a-z0-9-]*$/)
    }
    for (const { markup } of rendered)
      expect(markup).not.toContain('frame__content')
  })

  it('repeats the dash-text block in the package.json of the bundle', () => {
    const pkg = JSON.parse(readFileSync(resolve(process.cwd(), 'package.json'), 'utf8')) as { wippy: { tagName: string, css: unknown } }
    const entry = registry.find(item => item.name === pkg.wippy.tagName)
    expect(entry?.meta?.css).toEqual(pkg.wippy.css)
  })
})

const chromium = it.skipIf(!process.env.DASHBOARDS_PLAYWRIGHT_PACKAGE)

chromium('reaches every rendered part from outside the shadow root with ::part()', async () => {
  expect(rendered.length).toBeGreaterThan(10)
  const { chromium: browserType } = createRequire(process.env.DASHBOARDS_PLAYWRIGHT_PACKAGE ?? import.meta.url)('@playwright/test')
  const browser = await browserType.launch({ headless: true })
  try {
    const page = await browser.newPage()
    const found: Record<string, string[]> = {}
    for (const { tag, state, markup, parts } of rendered) {
      // The rule is written the way page CSS writes it: a tile tag, then ::part(name).
      const rules = parts.map(part => `${tag}::part(${part}) { outline: 3px solid rgb(1, 2, 3); }`).join('\n')
      await page.setContent(`<style>${rules}</style><${tag}></${tag}>`)
      const reached = await page.evaluate(({ tag, markup }: { tag: string, markup: string }) => {
        const element = document.querySelector(tag)
        if (!element)
          throw new Error(`Missing ${tag}`)
        const root = element.attachShadow({ mode: 'open' })
        root.innerHTML = markup
        return [...root.querySelectorAll('[part]')]
          .filter(node => getComputedStyle(node).outlineColor === 'rgb(1, 2, 3)' && getComputedStyle(node).outlineStyle === 'solid')
          .map(node => node.getAttribute('part'))
      }, { tag, markup })
      const all = await page.evaluate(({ tag }: { tag: string }) => [...(document.querySelector(tag)?.shadowRoot?.querySelectorAll('[part]') ?? [])]
        .map(node => node.getAttribute('part')), { tag })
      expect(new Set(reached), `${tag} (${state})`).toEqual(new Set(all))
      expect(reached.length, `${tag} (${state})`).toBe(all.length)
      found[tag] = [...new Set([...(found[tag] ?? []), ...(reached as string[])])].sort()
    }
    for (const { tag } of tiles)
      expect(found[tag], tag).toEqual(declared(tag))
  }
  finally { await browser.close() }
}, 120_000)

// Page CSS can give the caption of a table another display, as a polish run once wrote `display: block`. The title must
// then still stand above the names of the columns, and the button for more columns on a phone inside the title.
chromium('keeps the title of a table above its columns against page CSS', async () => {
  const states = rendered.filter(item => item.tag === 'dash-table' && item.parts.includes('caption'))
  expect(states.map(item => item.state)).toContain('a phone with narrow columns')
  const { chromium: browserType } = createRequire(process.env.DASHBOARDS_PLAYWRIGHT_PACKAGE ?? import.meta.url)('@playwright/test')
  const css = readFileSync(resolve(process.cwd(), 'src/styles.css'), 'utf8').replace(/^@import[^\n]+\n/gm, '')
  const browser = await browserType.launch({ headless: true })
  try {
    const page = await browser.newPage({ viewport: { width: 346, height: 400 } })
    for (const { state, markup } of states) {
      for (const pageCss of ['', 'dash-table::part(caption) { display: block; }', 'dash-table::part(caption) { display: flex !important; }']) {
        await page.setContent(`<style>${pageCss}</style><dash-table></dash-table>`)
        const box = await page.evaluate(({ css, markup }: { css: string, markup: string }) => {
          const root = document.querySelector('dash-table')!.attachShadow({ mode: 'open' })
          root.innerHTML = `<style>${css}</style>${markup}`
          const caption = root.querySelector('caption')!
          const head = root.querySelector('thead')!
          const more = root.querySelector('.dash-table__more')
          const rect = (node: Element) => node.getBoundingClientRect()
          return {
            display: getComputedStyle(caption).display,
            captionBottom: rect(caption).bottom,
            headTop: rect(head).top,
            more: more && { top: rect(more).top, bottom: rect(more).bottom, left: rect(more).left, width: rect(more).width },
            captionBox: { top: rect(caption).top, left: rect(caption).left, right: rect(caption).right },
          }
        }, { css, markup })
        const label = `${state} with "${pageCss}"`
        expect(box.display, label).toBe('table-caption')
        expect(box.captionBottom, label).toBeLessThanOrEqual(box.headTop + 0.5)
        if (box.more) {
          expect(box.more.width, label).toBeGreaterThan(0)
          expect(box.more.top, label).toBeGreaterThanOrEqual(box.captionBox.top)
          expect(box.more.bottom, label).toBeLessThanOrEqual(box.captionBottom + 0.5)
          expect(box.more.left, label).toBeGreaterThanOrEqual(box.captionBox.left)
        }
        if (process.env.DASHBOARDS_TABLE_SHOTS && state === 'a phone with narrow columns')
          await page.screenshot({ path: `${process.env.DASHBOARDS_TABLE_SHOTS}/table-caption-${pageCss === '' ? 'plain' : pageCss.includes('flex') ? 'flex' : 'block'}.png` })
      }
    }
  }
  finally { await browser.close() }
}, 60_000)
