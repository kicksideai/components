// SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
// @vitest-environment happy-dom
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import { readFileSync } from 'node:fs'
import { createRequire } from 'node:module'
import { ref } from 'vue'
import { flushPromises, mount } from '@vue/test-utils'
import { DEFAULT_CHART_PALETTE } from '../lib/chart'
import chartTemplate from './dash-chart.vue?raw'

const mocks = vi.hoisted(() => ({ props: null as unknown, response: null as unknown, events: [] as Array<{ name: string, detail: Record<string, unknown> }> }))
vi.mock('@wippy-fe/webcomponent-vue', () => ({
  useProps: () => mocks.props,
  useEvents: () => (name: string, detail: Record<string, unknown>) => mocks.events.push({ name, detail }),
}))
vi.mock('@wippy-fe/proxy', () => ({
  api: {
    get: () => Promise.resolve({ status: 200, data: { state: 'ready', data: mocks.response ?? {
      fields: [{ name: 'x', type: 'string' }, { name: 'y', type: 'decimal' }],
      rows: [['big', '12345678901234567890'], ['small', '-0.10']],
    } } }),
  },
  on: () => () => {},
  loadByTagName: () => Promise.resolve(),
}))

const { default: DashChart } = await import('./dash-chart.vue')
let theme: Record<string, string>
let fillOpacity: number
let mediaChange: (() => void) | undefined
let mediaRemove: ReturnType<typeof vi.fn>

beforeEach(() => {
  mocks.events.length = 0
  mocks.response = null
  theme = {}
  fillOpacity = 0.16
  mediaRemove = vi.fn()
  vi.stubGlobal('matchMedia', () => ({ addEventListener: (_: string, cb: () => void) => { mediaChange = cb }, removeEventListener: mediaRemove }))
  // happy-dom does not compute color-mix. Model the browser's resolved probe colours here,
  // and assert the authored CSS hooks separately below. The real canvas remains a browser check.
  vi.spyOn(window, 'getComputedStyle').mockImplementation((el) => {
    const probe = el as HTMLElement
    const series = /dash-probe--series-(\d+)/.exec(probe.className)
    const n = series ? Number(series[1]) : 0
    const tone = probe.dataset.tone
    const color = (tone && theme[`--dash-status-${tone}`]) || (n ? (n === 1 && theme['--dash-chart-accent']) || theme[`--dash-chart-${n}`] || DEFAULT_CHART_PALETTE[n - 1] : 'rgb(20, 20, 20)')
    return { color, fontFamily: theme.fontFamily || 'Figtree, sans-serif', backgroundColor: `resolved-fill(${color}, ${fillOpacity})` } as CSSStyleDeclaration
  })
})
afterEach(() => {
  vi.restoreAllMocks()
  vi.unstubAllGlobals()
  document.body.replaceChildren()
})

function mountChart(options: Record<string, unknown> = { kind: 'line', label: 'Usage' }, target: HTMLElement = document.body, fields = {}) {
  mocks.props = ref({ 'tile-id': 'chart', 'request-id': 'r1:chart', 'options': options, fields, 'data-sources': { main: { url: '/point', args: {}, refresh_ms: null, live_topic: null, required: true } } })
  return mount(DashChart, { attachTo: target })
}

async function settle() {
  await flushPromises()
  await new Promise(resolve => requestAnimationFrame(resolve))
  await flushPromises()
}

describe('chart theme probes and wrapper integration', () => {
  it('refreshes the plot input when the board signals removal of a page CSS accent', async () => {
    const board = document.createElement('div')
    document.body.append(board)
    const boardRoot = board.attachShadow({ mode: 'open' })
    const tile = document.createElement('div')
    boardRoot.append(tile)
    const target = document.createElement('div')
    tile.attachShadow({ mode: 'open' }).append(target)
    theme['--dash-chart-accent'] = 'rgb(255, 0, 0)'
    const wrapper = mountChart({ kind: 'line' }, target)
    const color = () => JSON.parse(wrapper.get('wippy-chartjs').attributes('data') ?? '{}').datasets[0].borderColor
    try {
      await settle()
      expect(color()).toBe('rgb(255, 0, 0)')
      delete theme['--dash-chart-accent']
      boardRoot.dispatchEvent(new Event('dash-page-colors'))
      await settle()
      expect(color()).toBe(DEFAULT_CHART_PALETTE[0])
    }
    finally {
      wrapper.unmount()
    }
  })

  it('updates mapped doughnut colours with the theme and keeps the unmapped palette slot', async () => {
    mocks.response = {
      fields: [{ name: 'x', type: 'string' }, { name: 'y', type: 'number' }],
      rows: [['Active', 3], ['Other', 2]],
    }
    theme['--dash-status-good'] = 'rgb(0, 80, 0)'
    const wrapper = mountChart({ kind: 'doughnut', tones: { Active: 'good' } })
    const fills = () => JSON.parse(wrapper.get('wippy-chartjs').attributes('data') ?? '{}').datasets[0].backgroundColor
    try {
      await settle()
      expect(fills()).toEqual(['rgb(0, 80, 0)', DEFAULT_CHART_PALETTE[1]])
      theme['--dash-status-good'] = 'rgb(150, 255, 150)'
      expect(mediaChange).toBeTypeOf('function')
      mediaChange?.()
      await settle()
      expect(fills()).toEqual(['rgb(150, 255, 150)', DEFAULT_CHART_PALETTE[1]])
    }
    finally {
      wrapper.unmount()
    }
  })

  it.skipIf(!process.env.DASHBOARDS_PLAYWRIGHT_PACKAGE)('fits the 240 by 360 values legend with decimals, zero and missing readings in both themes in Chromium', async () => {
    const require = createRequire(process.env.DASHBOARDS_PLAYWRIGHT_PACKAGE || import.meta.url)
    const { chromium } = require('@playwright/test')
    const browser = await chromium.launch({ headless: true, ignoreDefaultArgs: ['--hide-scrollbars'] })
    const css = readFileSync('src/styles.css', 'utf8').replace(/^@import[^\n]+\n/gm, '')
    try {
      const page = await browser.newPage({ locale: 'en-US' })
      for (const mode of ['light', 'dark']) {
        for (const cells of [['12.50', '0.25', 0, '100.00'], [0, 0, 0, 0], ['12.50', 0, null, '1.20']]) {
          mocks.response = { fields: [{ name: 'x', type: 'string' }, { name: 'y', type: 'decimal' }], rows: ['Prompt', 'Completion', 'Cache read', 'Cache write'].map((label, i) => [label, cells[i]]) }
          const wrapper = mountChart({ kind: 'doughnut', label: 'Token mix', size: 'values', unit: ' tokens' })
          await settle()
          await page.setContent(`<style>${css}body{font:14px/1.5 Arial,sans-serif;--p-text-color:${mode === 'light' ? '#25163d' : '#f7efff'};--p-text-muted-color:${mode === 'light' ? '#5b4675' : '#c6b4dc'};--p-content-background:${mode === 'light' ? '#fcfaff' : '#19132c'};background:var(--p-content-background);color:var(--p-text-color)}.sample{width:240px;height:360px}</style><section class="sample">${wrapper.html({ raw: true })}</section>`)
          expect(await page.locator('.dash-chart__legend strong').allTextContents()).toEqual(cells.map(value => value === null ? 'No value' : String(value)))
          expect(await page.locator('.dash-tile-scroll').evaluate((e: HTMLElement) => e.scrollWidth <= e.clientWidth && e.scrollHeight <= e.clientHeight)).toBe(true)
          expect(await page.locator('.sample').evaluate((e: HTMLElement) => {
            const bounds = e.getBoundingClientRect()
            return [...e.querySelectorAll('.dash-chart__legend li, [part="total"]')].every(node => {
              const r = node.getBoundingClientRect()
              return r.left >= bounds.left && r.right <= bounds.right && r.bottom <= bounds.bottom
            }) && [...e.querySelectorAll('.dash-chart__legend li')].every(node => {
              const labelNode = node.querySelector('span:last-of-type')
              const valueNode = node.querySelector('strong')
              if (!labelNode || !valueNode) return false
              const [label, value] = [labelNode, valueNode].map(n => n.getBoundingClientRect())
              return label.right <= value.left
            })
          })).toBe(true)
          expect(await page.locator('.dash-ring__caption').evaluate((e: HTMLElement) => getComputedStyle(e).color)).toBe(mode === 'light' ? 'rgb(91, 70, 117)' : 'rgb(198, 180, 220)')
          wrapper.unmount()
        }
      }
    }
    finally { await browser.close() }
  }, 30_000)

  it('draws the series of options.compare quiet, in the plot and in the legend', async () => {
    mocks.response = { fields: [{ name: 'region', type: 'string' }, { name: 'plan', type: 'number' }, { name: 'sales', type: 'number' }], rows: [['East', 4, 5], ['West', 6, 7]] }
    const wrapper = mountChart({ kind: 'bar', label: 'Sales', compare: 'plan' }, document.body, { x: 'region', y: ['plan', 'sales'] })
    await settle()
    const { datasets } = JSON.parse(wrapper.get('wippy-chartjs').attributes('data') ?? '{}')
    expect(datasets[1].backgroundColor).toBe(DEFAULT_CHART_PALETTE[0])
    expect(datasets[0].backgroundColor).not.toBe(DEFAULT_CHART_PALETTE[1])
    const swatches = wrapper.findAll('.dash-chart__swatch').map(item => item.attributes('style'))
    expect(swatches).toEqual(datasets.map((dataset: { backgroundColor: string }) => `--dash-legend-color: ${dataset.backgroundColor};`))
    // A bar has no dashes.
    expect(wrapper.find('.dash-chart__swatch--dashed').exists()).toBe(false)
    wrapper.unmount()
    const lines = mountChart({ kind: 'line', label: 'Sales', compare: 'plan' }, document.body, { x: 'region', y: ['plan', 'sales'] })
    await settle()
    expect(lines.findAll('.dash-chart__swatch').map(item => item.classes('dash-chart__swatch--dashed'))).toEqual([true, false])
    lines.unmount()
  })

  it('keeps exact values and their total inside the chart, and updates them after filtering', async () => {
    const data = { fields: [{ name: 'x', type: 'string' }, { name: 'y', type: 'decimal' }], rows: [['Prompt', '1200000000'], ['Completion', '480000000'], ['Cache read', '720000000'], ['Cache write', '80000000']] }
    mocks.response = data
    const wrapper = mountChart({ kind: 'doughnut', label: 'Tokens', size: 'values', unit: ' tokens' })
    await settle()
    expect(wrapper.get('.dash-chart__legend--values').findAll('strong').map(item => item.text())).toEqual(['1,200,000,000', '480,000,000', '720,000,000', '80,000,000'])
    // The ring has the total in its middle, and no second one below it.
    expect(wrapper.get('[part="total"]').text()).toBe('2,480,000,000 Total tokens')
    expect(wrapper.get('[part="total"]').element.closest('.dash-chart__plot')).not.toBeNull()
    expect(wrapper.findAll('[part="total"]')).toHaveLength(1)
    data.rows = [['Prompt', '48000000'], ['Completion', '19200000'], ['Cache read', '28800000'], ['Cache write', '3200000']]
    ;(mocks.props as { value: Record<string, unknown> }).value['request-id'] = 'r2:chart'
    await settle()
    expect(wrapper.get('[part="total"]').text()).toBe('99,200,000 Total tokens')
    wrapper.unmount()
  })
  it('gives the short readings of a legend and their total one style', async () => {
    mocks.response = { fields: [{ name: 'x', type: 'string' }, { name: 'y', type: 'number' }], rows: [['A', 1240000], ['B', 880000], ['C', 99800]] }
    const wrapper = mountChart({ kind: 'doughnut', size: 'values', format: 'compact', currency: 'USD' })
    await settle()
    expect(wrapper.findAll('.dash-chart__legend strong').map(item => item.text())).toEqual(['$1.2M', '$880K', '$100K'])
    expect(wrapper.get('.dash-ring__percentage').text()).toBe('$2.2M')
    expect(wrapper.get('.dash-chart__legend strong').attributes('title')).toBe('$1,240,000')
    wrapper.unmount()
  })
  it('keeps the total below a pie, which has no middle', async () => {
    mocks.response = { fields: [{ name: 'x', type: 'string' }, { name: 'y', type: 'number' }], rows: [['A', 1], ['B', 2]] }
    const wrapper = mountChart({ kind: 'pie', size: 'values', unit: ' tokens' })
    await settle()
    expect(wrapper.get('p.dash-chart__total').text()).toBe('Total 3 tokens')
    wrapper.unmount()
  })
  it('puts the total in the middle of a ring without options, in the format of the readings', async () => {
    mocks.response = { fields: [{ name: 'x', type: 'string' }, { name: 'y', type: 'number' }], rows: [['A', 1200000], ['B', 800000]] }
    const wrapper = mountChart({ kind: 'doughnut', format: 'compact', currency: 'USD', unit: '/h' })
    await settle()
    expect(wrapper.get('[part="total"]').text()).toBe('$2M/h Total')
    expect(wrapper.get('[part="total"]').attributes('title')).toContain('2,000,000')
    wrapper.unmount()
  })
  it('draws no total where a sum says nothing: shares, a measure that does not add up, an unknown part', async () => {
    const cells = (y: object, rows: unknown[][]) => ({ fields: [{ name: 'x', type: 'string' }, { name: 'y', type: 'number', ...y }], rows })
    for (const [response, options] of [
      [cells({}, [['A', 0.4], ['B', 0.6]]), { format: 'percent' }],
      [cells({ additive: false }, [['A', 4], ['B', 6]]), {}],
      [cells({}, [['A', 4], ['B', null]]), {}],
      [cells({}, []), {}],
    ] as const) {
      mocks.response = response
      const wrapper = mountChart({ kind: 'doughnut', ...options })
      await settle()
      expect(wrapper.find('[part="total"]').exists()).toBe(false)
      wrapper.unmount()
    }
  })
  it('orders the slices of a severity from the worst to the least and keeps their tones', async () => {
    Object.assign(theme, { '--dash-status-bad': 'rgb(150, 0, 0)', '--dash-status-warning': 'rgb(150, 90, 0)' })
    mocks.response = { fields: [{ name: 'x', type: 'string' }, { name: 'y', type: 'number' }], rows: [['low', 9], ['urgent', 2], ['normal', 12], ['high', 5]] }
    const wrapper = mountChart({ kind: 'doughnut', tones: { urgent: 'bad', high: 'warning' } })
    await settle()
    const data = JSON.parse(wrapper.get('wippy-chartjs').attributes('data') ?? '{}')
    expect(data.labels).toEqual(['urgent', 'high', 'normal', 'low'])
    expect(data.datasets[0].data).toEqual([2, 5, 12, 9])
    expect(data.datasets[0].backgroundColor.slice(0, 2)).toEqual(['rgb(150, 0, 0)', 'rgb(150, 90, 0)'])
    expect(wrapper.findAll('.dash-chart__legend li').map(item => item.text())).toEqual(['urgent', 'high', 'normal', 'low'])
    wrapper.unmount()
  })
  it('orders the bars of a severity, and gives each one its tone', async () => {
    Object.assign(theme, { '--dash-status-routine': 'rgb(60, 80, 100)', '--dash-status-bad': 'rgb(150, 0, 0)', '--dash-status-warning': 'rgb(150, 90, 0)', '--dash-status-neutral': 'rgb(90, 90, 90)', '--dash-status-info': 'rgb(0, 0, 150)' })
    mocks.response = { fields: [{ name: 'x', type: 'string' }, { name: 'y', type: 'number' }], rows: [['low', 9], ['urgent', 2], ['normal', 12], ['high', 5]] }
    const draw = async (options = {}) => {
      const wrapper = mountChart({ kind: 'bar', ...options })
      await settle()
      const data = JSON.parse(wrapper.get('wippy-chartjs').attributes('data') ?? '{}')
      wrapper.unmount()
      return [data.labels, data.datasets[0].data, data.datasets[0].backgroundColor]
    }
    expect(await draw()).toEqual([['urgent', 'high', 'normal', 'low'], [2, 5, 12, 9], ['rgb(150, 0, 0)', 'rgb(150, 90, 0)', 'rgb(60, 80, 100)', 'rgb(90, 90, 90)']])
    expect((await draw({ tones: { urgent: 'bad', normal: 'info' } }))[2]).toEqual(['rgb(150, 0, 0)', 'rgb(150, 90, 0)', 'rgb(60, 80, 100)', 'rgb(90, 90, 90)'])
    expect(await draw({ order: ['low', 'normal'], tones: { urgent: 'info' } })).toEqual([['low', 'normal', 'urgent', 'high'], [9, 12, 2, 5], ['rgb(90, 90, 90)', 'rgb(60, 80, 100)', 'rgb(0, 0, 150)', 'rgb(150, 90, 0)']])
  })
  it('keeps the colour and the legend place of every series when it orders the bars', async () => {
    mocks.response = { fields: [{ name: 'x', type: 'string' }, { name: 'team', type: 'string' }, { name: 'y', type: 'number' }], rows: [['low', 'North', 1], ['low', 'South', 2], ['high', 'South', 3]] }
    const wrapper = mountChart({ kind: 'bar' }, document.body, { x: 'x', y: ['y'], series: 'team' })
    await settle()
    const data = JSON.parse(wrapper.get('wippy-chartjs').attributes('data') ?? '{}')
    expect(data.labels).toEqual(['high', 'low'])
    expect(data.datasets.map((item: { label: string, data: unknown, backgroundColor: string }) => [item.label, item.data, item.backgroundColor])).toEqual([
      ['North', [null, 1], DEFAULT_CHART_PALETTE[0]], ['South', [3, 2], DEFAULT_CHART_PALETTE[1]]])
    wrapper.unmount()
  })
  it('draws the month that is not over as a hollow point, and keeps its value for a click', async () => {
    vi.useFakeTimers({ now: new Date('2026-12-15T12:00:00Z'), toFake: ['Date'] })
    try {
      mocks.response = { fields: [{ name: 'x', type: 'string' }, { name: 'y', type: 'number' }], rows: [['2026-10', 5], ['2026-11', 8], ['2026-12', 3]] }
      const wrapper = mountChart({ kind: 'line' })
      await settle()
      expect(wrapper.findAll('.dash-chart__legend li').map(item => item.text())).toEqual([])
      expect(wrapper.get('p.dash-sr-only').text()).toBe('Dec so far')
      expect(JSON.parse(wrapper.get('wippy-chartjs').attributes('data') ?? '{}').datasets).toHaveLength(2)
      wrapper.get('wippy-chartjs').element.dispatchEvent(new CustomEvent('chart-click', { detail: { label: 'Dec 2026', datasetLabel: 'y', value: 3 } }))
      expect(mocks.events.find(event => event.name === 'tile-event')?.detail).toMatchObject({ detail: { x: '2026-12', series: 'y', value: 3 } })
      wrapper.unmount()
      const closed = mountChart({ kind: 'line', open_period: false })
      await settle()
      expect(closed.find('.dash-chart__legend').exists()).toBe(false)
      closed.unmount()
    }
    finally { vi.useRealTimers() }
  })
  it('refuses a value legend with multiple measures instead of inventing a total', async () => {
    mocks.response = { fields: [{ name: 'x', type: 'string' }, { name: 'y', type: 'number' }, { name: 'other', type: 'number' }], rows: [['A', 1, 2]] }
    const wrapper = mountChart({ kind: 'doughnut', size: 'values' }, document.body, { x: 'x', y: ['y', 'other'] })
    await settle()
    expect(wrapper.find('[part="total"]').exists()).toBe(false)
    wrapper.unmount()
  })
  it('renders singleton x and series mappings with separate series', async () => {
    mocks.response = { fields: [{ name: 'day', type: 'date' }, { name: 'amount', type: 'number' }, { name: 'model', type: 'string' }], rows: [['2026-11-01', 3.5, 'A'], ['2026-11-01', 2, 'B']] }
    mocks.props = ref({ 'tile-id': 'chart', 'request-id': 'r1:chart', 'options': { kind: 'line' }, 'fields': { x: ['day'], y: ['amount'], series: ['model'] }, 'data-sources': { main: { url: '/point', args: {} } } })
    const wrapper = mount(DashChart)
    await settle()
    const data = JSON.parse(wrapper.get('wippy-chartjs').attributes('data') ?? '{}')
    expect(data.labels).toEqual(['Nov 1'])
    expect(data.datasets.map((item: { label: string, data: number[] }) => [item.label, item.data])).toEqual([['A', [3.5]], ['B', [2]]])
    wrapper.unmount()
  })
  it('keeps all four category labels outside the plot and follows the computed host font', async () => {
    mocks.response = { fields: [{ name: 'x', type: 'string' }, { name: 'y', type: 'number' }], rows: [['Prompt', 120], ['Completion', 48], ['Cache read', 72], ['Cache write', 8]] }
    const host = document.createElement('div')
    document.body.append(host)
    const target = document.createElement('div')
    host.attachShadow({ mode: 'open' }).append(target)
    const wrapper = mountChart({ kind: 'doughnut', label: 'Tokens' }, target)
    await settle()
    expect(getComputedStyle).toHaveBeenCalledWith(host)
    expect(wrapper.get('.dash-chart__legend').findAll('li').map(item => item.text())).toEqual(['Prompt', 'Completion', 'Cache read', 'Cache write'])
    expect(wrapper.get('.dash-chart__viewport').find('.dash-chart__legend').exists()).toBe(false)
    const options = () => JSON.parse(wrapper.get('wippy-chartjs').attributes('options') ?? '{}')
    expect(options().plugins.legend.display).toBe(false)
    expect(options().plugins.tooltip.bodyFont.family).toBe('Figtree, sans-serif')
    theme.fontFamily = 'Arial, sans-serif'
    mediaChange?.()
    await settle()
    expect(options().plugins.tooltip.bodyFont.family).toBe('Arial, sans-serif')
    expect(wrapper.findAll('.dash-chart__swatch').map(item => item.attributes('style'))).toEqual(DEFAULT_CHART_PALETTE.slice(0, 4).map(color => `--dash-legend-color: ${color};`))
    wrapper.unmount()
  })
  it('uses all eight defaults when the theme defines no chart variables', async () => {
    const wrapper = mountChart()
    await settle()
    expect(DEFAULT_CHART_PALETTE).toHaveLength(8)
    expect(new Set(DEFAULT_CHART_PALETTE).size).toBe(8)
    for (let n = 1; n <= 8; n++) {
      const style = wrapper.get(`.dash-probe--series-${n}`).attributes('style')
      expect(style).toContain(`var(--dash-chart-${n}, var(--wippy-chart-${n}, var(--p-`)
      expect(style).toContain(DEFAULT_CHART_PALETTE[n - 1])
    }
    expect(chartTemplate).toContain('--dash-chart-fill-opacity, 0.16')
    const data = JSON.parse(wrapper.get('wippy-chartjs').attributes().data)
    expect(data.datasets[0].borderColor).toBe(DEFAULT_CHART_PALETTE[0])
    expect(data.datasets[0].backgroundColor).toBe(`resolved-fill(${DEFAULT_CHART_PALETTE[0]}, 0.16)`)
    wrapper.unmount()
  })

  it('reads the page accent, then the hero accent, then slot 1 for the first series only', async () => {
    const wrapper = mountChart()
    await settle()
    const slot = (n: number, semantic: string) => `var(--dash-chart-${n}, var(--wippy-chart-${n}, var(${semantic}, ${DEFAULT_CHART_PALETTE[n - 1]})))`
    expect(wrapper.get('.dash-probe--series-1').attributes('style')).toContain(`color: var(--dash-chart-accent, var(--dash-hero-accent, ${slot(1, '--p-primary-color')}))`)
    expect(wrapper.get('.dash-probe--series-2').attributes('style')).toContain(`color: ${slot(2, '--p-accent-color')}`)
    expect(wrapper.get('.dash-probe--series-2').attributes('style')).not.toContain('--dash-hero-accent')
    wrapper.unmount()
  })

  it('reads theme overrides and refreshes palette-only and opacity-only changes', async () => {
    for (let n = 1; n <= 8; n++)
      theme[`--dash-chart-${n}`] = `rgb(${n}, 50, 100)`
    const wrapper = mountChart()
    await settle()
    const data = () => JSON.parse(wrapper.get('wippy-chartjs').attributes().data)
    expect(data().datasets[0].borderColor).toBe('rgb(1, 50, 100)')
    theme['--dash-chart-1'] = 'rgb(150, 100, 200)'
    document.documentElement.setAttribute('data-test-theme', 'dark')
    await settle()
    expect(data().datasets[0].borderColor).toBe('rgb(150, 100, 200)')
    fillOpacity = 0.25
    mediaChange?.()
    await settle()
    expect(data().datasets[0].backgroundColor).toBe('resolved-fill(rgb(150, 100, 200), 0.25)')
    wrapper.unmount()
    expect(mediaRemove).toHaveBeenCalledWith('change', expect.any(Function))
    document.documentElement.removeAttribute('data-test-theme')
  })

  it('names the months of the axis, and a click still gives the month of the data', async () => {
    mocks.response = { fields: [{ name: 'x', type: 'string' }, { name: 'y', type: 'number' }], rows: [['2025-12', 1], ['2026-01', 2]] }
    const wrapper = mountChart()
    await settle()
    const chart = wrapper.get('wippy-chartjs')
    const labels = JSON.parse(chart.attributes().data).labels
    expect(labels).toEqual(['Dec 2025', 'Jan 2026'])
    chart.element.dispatchEvent(new CustomEvent('chart-click', { detail: { label: 'Jan 2026', datasetLabel: 'y', value: 2 } }))
    expect(mocks.events.find(e => e.name === 'tile-event')?.detail).toMatchObject({ name: 'select', detail: { x: '2026-01', series: 'y', value: 2 } })
    wrapper.unmount()
  })

  it('reads float sums in the data table and the ring total without float noise', async () => {
    mocks.response = { fields: [{ name: 'x', type: 'string' }, { name: 'y', type: 'number' }], rows: [['Groceries', 7220.2300000000005], ['Fees', 0.1 + 0.2]] }
    const wrapper = mountChart({ kind: 'doughnut', label: 'By category' })
    await settle()
    const table = wrapper.get('.dash-chart-data table').text()
    expect(table).toContain('7,220.23')
    expect(table).toContain('0.3')
    expect(wrapper.get('.dash-ring__total').text()).toContain('7,220.53')
    // Only the plot data for the canvas keeps the float; no text that a person reads has its noise.
    expect(wrapper.text()).not.toContain('0000000')
    expect(wrapper.findAll('[title]').map(node => node.attributes('title')).join(' ')).not.toContain('0000000')
    wrapper.unmount()
  })

  it('passes presets as JSON and keeps exact accessible values and click events', async () => {
    const wrapper = mountChart()
    await settle()
    const chart = wrapper.get('wippy-chartjs')
    const options = JSON.parse(chart.attributes().options)
    expect(options.animation).toBe(false)
    expect(options.scales.names.grid.display).toBe(false)
    expect(JSON.parse(chart.attributes().data).datasets[0].pointHitRadius).toBe(10)
    expect(wrapper.get('.dash-chart-data').classes()).toContain('dash-sr-only')
    expect(wrapper.get('table').text()).toContain('12,345,678,901,234,567,890')
    chart.element.dispatchEvent(new CustomEvent('chart-click', { detail: { label: 'big', datasetLabel: 'y', value: Number('12345678901234567890') } }))
    expect(mocks.events.find(e => e.name === 'tile-event')?.detail).toMatchObject({ name: 'select', detail: { x: 'big', series: 'y', value: '12345678901234567890' } })
    wrapper.unmount()
  })
})
