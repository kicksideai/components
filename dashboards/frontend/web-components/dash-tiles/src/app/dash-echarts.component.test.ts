// SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
// @vitest-environment happy-dom
import { readFileSync } from 'node:fs'
import { createRequire } from 'node:module'
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import { ref } from 'vue'
import type { Ref } from 'vue'
import { flushPromises, mount } from '@vue/test-utils'

const host = vi.hoisted(() => ({
  props: null as unknown,
  events: [] as Array<{ name: string, detail: Record<string, unknown> }>,
  response: null as unknown,
  load: vi.fn(),
  get: vi.fn(),
  listeners: new Map<string, Set<() => void>>(),
}))
vi.mock('@wippy-fe/webcomponent-vue', () => ({
  useProps: () => host.props,
  useEvents: () => (name: string, detail: Record<string, unknown>) => host.events.push({ name, detail }),
}))
vi.mock('@wippy-fe/proxy', () => ({
  api: { get: (...args: unknown[]) => host.get(...args), post: vi.fn() },
  on: (name: string, fn: () => void) => {
    const listeners = host.listeners.get(name) ?? new Set()
    listeners.add(fn)
    host.listeners.set(name, listeners)
    return () => listeners.delete(fn)
  },
  loadByTagName: (...args: unknown[]) => host.load(...args),
}))
const { quietTone } = await import('../lib/compare')
const { default: DashECharts } = await import('./dash-echarts.vue')
const frame = {
  fields: [{ name: 'day', type: 'date' }, { name: 'amount', type: 'decimal' }],
  rows: [['2026-11-01', '12345678901234567890.12'], ['2026-11-20', null]],
}
const states = () => host.events.filter(e => e.name === 'render-state').map(e => e.detail)
const lastState = () => states()[states().length - 1]
function mountTile(options: Record<string, unknown> = { kind: 'area', label: 'Usage' }) {
  host.props = ref({
    'tile-id': 'plot', 'request-id': 'r1:plot',
    'data-sources': { main: { url: '/pts/main', args: {} } },
    'fields': { x: 'day', y: ['amount'] }, options,
  })
  return mount(DashECharts)
}
async function settle() {
  await flushPromises()
  await new Promise(resolve => setTimeout(resolve, 20))
  await flushPromises()
}

beforeEach(() => {
  host.listeners.clear()
  host.events.length = 0
  host.response = { status: 200, data: { state: 'ready', data: frame } }
  host.get.mockReset().mockImplementation(() => Promise.resolve(host.response))
  host.load.mockReset().mockResolvedValue(undefined)
})
afterEach(() => vi.restoreAllMocks())

describe('the ECharts tile', () => {
  it('keeps a filtered context record inside the chart and reports malformed optional context', async () => {
    host.get.mockImplementation((url: string) => Promise.resolve(url.includes('context')
      ? { status: 200, data: { state: 'ready', data: { text: '90/90 active days / Selected model. Illustrative, not causal.' } } }
      : host.response))
    const wrapper = mountTile()
    const props = host.props as Ref<Record<string, unknown>>
    props.value = { ...props.value, 'data-sources': { main: { url: '/pts/main' }, context: { url: '/pts/context' } }, 'request-id': 'r2:plot' }
    await settle()
    expect(wrapper.get('[data-chart-context]').text()).toContain('Selected model')
    expect(JSON.parse(wrapper.get('wippy-echarts').attributes('options') || '{}').grid.bottom).toBe(18)
    wrapper.get('wippy-echarts').element.dispatchEvent(new CustomEvent('chart-rendered'))
    await settle()
    host.get.mockImplementation((url: string) => Promise.resolve(url.includes('context')
      ? { status: 200, data: { state: 'ready', data: { text: 12 } } } : host.response))
    props.value = { ...props.value, 'data-sources': { main: { url: '/pts/main' }, context: { url: '/pts/context-bad' } }, 'request-id': 'r3:plot' }
    await settle()
    expect(lastState()).toMatchObject({ status: 'ready', completeness: 'partial', missing_inputs: ['context'] })
    expect(wrapper.find('[data-chart-context]').exists()).toBe(false)
    wrapper.unmount()
  })
  it('reads the page accent, then the hero accent, then slot 1 for the first series only', async () => {
    const wrapper = mountTile({ kind: 'line', label: 'Usage' })
    await settle()
    const first = wrapper.get('.dash-probe--series-1').attributes('style') ?? ''
    expect(first).toContain('color: var(--dash-chart-accent, var(--dash-hero-accent, var(--dash-chart-1, var(--wippy-chart-1, var(--p-primary-color, #2563EB)))))')
    const second = wrapper.get('.dash-probe--series-2').attributes('style') ?? ''
    expect(second).toContain('color: var(--dash-chart-2, var(--wippy-chart-2, var(--p-accent-color, #0D9488)))')
    expect(second).not.toContain('--dash-hero-accent')
    wrapper.unmount()
  })
  it('resolves mapped doughnut categories again on a theme change and keeps unmapped colours', async () => {
    let tone = 'rgb(0, 80, 0)'
    const style = window.getComputedStyle.bind(window)
    vi.spyOn(window, 'getComputedStyle').mockImplementation(element => element.matches('.dash-probe')
      ? { color: (element as HTMLElement).dataset.tone === 'good' ? tone : 'rgb(40, 50, 60)' } as CSSStyleDeclaration
      : style(element))
    const wrapper = mountTile({ kind: 'doughnut', tones: { '2026-11-01': 'good' } })
    const palette = () => JSON.parse(wrapper.get('wippy-echarts').attributes('palette') ?? '[]')
    try {
      await settle()
      expect(palette()).toEqual([tone, 'rgb(40, 50, 60)'])
      tone = 'rgb(150, 255, 150)'
      for (const notify of host.listeners.get('@theme') ?? [])
        notify()
      await settle()
      expect(palette()).toEqual([tone, 'rgb(40, 50, 60)'])
    }
    finally {
      wrapper.unmount()
    }
  })

  it('orders the bars of a severity and colours them by tone', async () => {
    const style = window.getComputedStyle.bind(window)
    vi.spyOn(window, 'getComputedStyle').mockImplementation(element => element.matches('.dash-probe')
      ? { color: `tone(${(element as HTMLElement).dataset.tone ?? 'none'})` } as CSSStyleDeclaration
      : style(element))
    host.response = { status: 200, data: { state: 'ready', data: { fields: [{ name: 'priority', type: 'string' }, { name: 'n', type: 'number' }], rows: [['low', 9], ['urgent', 2], ['high', 5]] } } }
    const wrapper = mountTile({ kind: 'bar' })
    const props = host.props as Ref<Record<string, unknown>>
    props.value = { ...props.value, fields: { x: 'priority', y: ['n'] }, 'request-id': 'r2:plot' }
    try {
      await settle()
      const [series] = JSON.parse(wrapper.get('wippy-echarts').attributes('options') ?? '{}').series
      expect(series.data).toEqual([
        { value: ['urgent', 2], itemStyle: { color: 'tone(bad)' } }, { value: ['high', 5], itemStyle: { color: 'tone(warning)' } }, { value: ['low', 9], itemStyle: { color: 'tone(neutral)' } }])
      wrapper.get('wippy-echarts').element.dispatchEvent(new CustomEvent('chart-click', { detail: { label: 'urgent', datasetLabel: 'n', datasetIndex: 0, dataIndex: 0, value: 2 } }))
      expect(host.events.find(event => event.name === 'tile-event')?.detail).toMatchObject({ detail: { x: 'urgent', value: 2 } })
    }
    finally {
      wrapper.unmount()
    }
  })

  it('gives the present period the first colour and the earlier one a quiet line, also while a filter hides one', async () => {
    const style = window.getComputedStyle.bind(window)
    vi.spyOn(window, 'getComputedStyle').mockImplementation(element => element.matches('.dash-probe')
      ? { color: element.matches('.dash-probe--surface') ? 'rgb(255, 255, 255)' : element.matches('.dash-probe--series-1') ? 'rgb(185, 52, 31)' : 'rgb(40, 50, 60)' } as CSSStyleDeclaration
      : style(element))
    const answer = (names: string[]) => ({ status: 200, data: { state: 'ready', data: {
      fields: [{ name: 'region', type: 'string' }, { name: 'sales', type: 'number' }, { name: 'period', type: 'string' }],
      rows: names.flatMap((name, i) => [['East', 4 + i, name], ['West', 6 + i, name]]),
    } } })
    const quiet = quietTone('rgb(185, 52, 31)', 'rgb(255, 255, 255)')
    host.response = answer(['Last month', 'This month'])
    const wrapper = mountTile({ kind: 'line' })
    const props = host.props as Ref<Record<string, unknown>>
    props.value = { ...props.value, fields: { x: 'region', y: ['sales'], series: 'period' }, 'request-id': 'r2:plot' }
    try {
      await settle()
      const plot = () => ({ palette: JSON.parse(wrapper.get('wippy-echarts').attributes('palette') ?? '[]').slice(0, 2), series: JSON.parse(wrapper.get('wippy-echarts').attributes('options') ?? '{}').series })
      expect(plot().palette).toEqual([quiet.line, 'rgb(185, 52, 31)'])
      expect(plot().series[0]).toMatchObject({ lineStyle: { width: 2, type: [6, 4] }, z: 1 })
      expect(plot().series[1].lineStyle).toEqual({ width: 3 })
      expect(wrapper.findAll('.dash-chart__swatch').map(item => item.classes('dash-chart__swatch--dashed'))).toEqual([true, false])
      expect(wrapper.findAll('.dash-chart__swatch').map(item => item.attributes('style'))).toEqual([`--dash-legend-color: ${quiet.line};`, '--dash-legend-color: rgb(185, 52, 31);'])
      host.response = answer(['This month'])
      props.value = { ...props.value, 'data-sources': { main: { url: '/pts/filtered' } }, 'request-id': 'r3:plot' }
      await settle()
      expect(plot().palette[1]).toBe('rgb(185, 52, 31)')
    }
    finally {
      wrapper.unmount()
    }
  })

  it('renders singleton x and series mappings with separate series', async () => {
    host.response = { status: 200, data: { state: 'ready', data: { fields: [...frame.fields, { name: 'model', type: 'string' }], rows: [['2026-11-01', '3.50', 'A'], ['2026-11-01', '2.00', 'B']] } } }
    const wrapper = mountTile({ kind: 'line', missing: 'observed' })
    const props = host.props as Ref<Record<string, unknown>>
    props.value = { ...props.value, fields: { x: ['day'], y: ['amount'], series: ['model'] }, 'request-id': 'r2:plot' }
    await settle()
    const plot = wrapper.get('wippy-echarts')
    const options = JSON.parse(plot.attributes('options') ?? '{}')
    expect(options.dataset.source).toEqual([['2026-11-01', 3.5, 2]])
    expect(wrapper.findAll('.dash-chart__legend li').map(item => item.text())).toEqual(['A', 'B'])
    plot.element.dispatchEvent(new CustomEvent('chart-rendered'))
    await settle()
    expect(lastState()?.status).toBe('ready')
    wrapper.unmount()
  })

  it('retries a failed component load on the next board request and reaches ready', async () => {
    host.load.mockRejectedValueOnce(new Error('temporary load failure')).mockResolvedValue(undefined)
    const wrapper = mountTile()
    await settle()
    expect(lastState()).toMatchObject({ status: 'error', error: { code: 'plotter_unavailable' } })
    expect(host.load).toHaveBeenCalledTimes(1)
    const props = host.props as Ref<Record<string, unknown>>
    props.value = { ...props.value, 'request-id': 'r2:plot' }
    await settle()
    expect(host.load).toHaveBeenCalledTimes(2)
    expect(lastState()?.status).toBe('loading')
    wrapper.get('wippy-echarts').element.dispatchEvent(new CustomEvent('chart-rendered'))
    await settle()
    expect(lastState()?.status).toBe('ready')
    props.value = { ...props.value, 'request-id': 'r3:plot' }
    await settle()
    expect(host.load).toHaveBeenCalledTimes(2)
    wrapper.unmount()
  })
  it.each([{ grain: 'week', missing: 'zero' }, { missing: 'observed' }])('keeps exactly 12 weekly plot and accessible table rows with %j', async (policy) => {
    const rows = Array.from({ length: 12 }, (_, i) => [new Date(Date.UTC(2026, 0, 1 + i * 7)).toISOString().slice(0, 10), `${i + 1}.00`])
    host.response = { status: 200, data: { state: 'ready', data: { ...frame, rows } } }
    const wrapper = mountTile({ kind: 'stacked_area', ...policy, annotations: [{ x: rows[4]?.[0], label: 'Illustrative timing' }] })
    await settle()
    const options = JSON.parse(wrapper.get('wippy-echarts').attributes('options') ?? '{}')
    expect(options.dataset.source).toHaveLength(12)
    expect(options.dataset.source.reduce((sum: number, row: [string, number]) => sum + row[1], 0)).toBe(78)
    expect(wrapper.findAll('tbody tr')).toHaveLength(12)
    expect(wrapper.findAll('tbody td').map(td => td.text())).toEqual(rows.map(row => row[1]))
    expect(options.series[0].markLine.data).toEqual([{ xAxis: rows[4]?.[0], name: 'Illustrative timing' }])
    wrapper.unmount()
  })

  it.each(['area', 'ring'])('delivers and refreshes semantic colors for %s through Light, Dark and Light', async (kind) => {
    let dark = false
    const nativeStyle = getComputedStyle
    vi.spyOn(globalThis, 'getComputedStyle').mockImplementation((element) => {
      const role = ['text', 'muted', 'grid', 'surface'].find(role => element.classList.contains(`dash-probe--${role}`))
      return role ? { color: `${dark ? 'dark' : 'light'}-${role}` } as CSSStyleDeclaration : { ...nativeStyle(element), fontFamily: dark ? 'Figtree, sans-serif' : 'Arial, sans-serif' } as CSSStyleDeclaration
    })
    if (kind === 'ring')
      host.response = { status: 200, data: { state: 'ready', data: { fields: [{ name: 'value', type: 'number' }, { name: 'total', type: 'number' }], rows: [[80, 100]] } } }
    const wrapper = mountTile({ kind })
    await settle()
    for (const mode of ['light', 'dark', 'light']) {
      dark = mode === 'dark'
      host.listeners.get('@theme')?.forEach(fn => fn())
      await settle()
      const plot = wrapper.get('wippy-echarts')
      const options = JSON.parse(plot.attributes('options') ?? '{}')
      expect(options.tooltip).toMatchObject({ textStyle: { color: `${mode}-text` }, borderColor: `${mode}-grid`, backgroundColor: `${mode}-surface` })
      expect(options.textStyle.fontFamily).toBe(dark ? 'Figtree, sans-serif' : 'Arial, sans-serif')
      expect(options.tooltip.textStyle.fontFamily).toBe(options.textStyle.fontFamily)
      expect(plot.attributes('style')).toContain(`--p-text-muted-color: ${mode}-muted`)
      if (kind === 'ring')
        expect(options.series[0].data[1].itemStyle.color).toBe(`${mode}-grid`)
      else {
        expect(options.xAxis.axisLabel.color).toBe(`${mode}-muted`)
        expect(options.xAxis.axisLabel.fontFamily).toBe(options.textStyle.fontFamily)
        expect(options.yAxis.splitLine).toMatchObject({ show: true, lineStyle: { color: `${mode}-grid` } })
      }
    }
    wrapper.unmount()
    expect(host.listeners.get('@theme')?.size).toBe(0)
  })
  it('keeps six complete series names and matching colors outside the horizontal scroller', async () => {
    const names = ['Claude Sonnet', 'GPT-4.1', 'Gemini Pro', 'Claude Haiku', 'DeepSeek', 'GPT-4.1 mini']
    host.response = { status: 200, data: { state: 'ready', data: { fields: [...frame.fields, { name: 'model', type: 'string' }], rows: names.map((name, i) => ['2026-11-02', String(i + 1), name]) } } }
    const wrapper = mountTile({ kind: 'stacked_area', grain: 'week', missing: 'observed' })
    const props = host.props as Ref<Record<string, unknown>>
    props.value = { ...props.value, fields: { x: 'day', y: ['amount'], series: 'model' }, 'request-id': 'r2:plot' }
    await settle()
    const plot = wrapper.get('wippy-echarts')
    const options = JSON.parse(plot.attributes('options') ?? '{}')
    expect(options.legend.show).toBe(false)
    expect(wrapper.get('.dash-chart__legend').findAll('li').map(item => item.text())).toEqual(names)
    expect(wrapper.get('.dash-chart__viewport').find('.dash-chart__legend').exists()).toBe(false)
    const palette = JSON.parse(plot.attributes('palette') ?? '[]')
    expect(wrapper.findAll('.dash-chart__swatch').map(item => item.attributes('style'))).toEqual(palette.slice(0, 6).map((color: string) => `--dash-legend-color: ${color};`))
    expect(options.dataset.source).toHaveLength(1)
    wrapper.unmount()
  })
  it('uses zero-filled dates in the chart, accessible table and keyboard and chart events', async () => {
    host.response = { status: 200, data: { state: 'ready', data: { ...frame, rows: [['2026-11-01', '2.50'], ['2026-11-03', null]] } } }
    const wrapper = mountTile({ kind: 'area', missing: 'zero' })
    const props = host.props as Ref<Record<string, unknown>>
    props.value = { ...props.value, 'event-bindings': { select: ['x'] } }
    await settle()
    const plot = wrapper.get('wippy-echarts')
    expect(JSON.parse(plot.attributes('options') ?? '{}').dataset.source).toEqual([['2026-11-01', 2.5], ['2026-11-02', 0], ['2026-11-03', null]])
    expect(wrapper.findAll('tbody td').map(cell => cell.text())).toEqual(['2.50', '0', 'No value'])
    await wrapper.findAll('tbody button')[1]?.trigger('click')
    expect(host.events.find(e => e.name === 'tile-event')?.detail).toMatchObject({ detail: { x: '2026-11-02', value: 0 } })
    plot.element.dispatchEvent(new CustomEvent('chart-click', { detail: { datasetIndex: 0, dataIndex: 1, value: null } }))
    expect(host.events.filter(e => e.name === 'tile-event')).toHaveLength(2)
    wrapper.unmount()
  })

  it('keeps the exact readings of a ring with compact numbers', async () => {
    host.response = { status: 200, data: { state: 'ready', data: {
      fields: [{ name: 'value', type: 'number' }, { name: 'total', type: 'number' }], rows: [[2876912, 4000000]],
    } } }
    const wrapper = mountTile({ kind: 'ring', format: 'compact' })
    await settle()
    expect(wrapper.get('.dash-ring__denominator').text()).toMatch(/2\.88M.*4M/)
    expect(wrapper.get('.dash-ring__denominator').attributes('title')).toBe('2,876,912 / 4,000,000')
    expect(wrapper.findAll('.dash-sr-only td').map(cell => cell.text())).toEqual(['2,876,912', '4,000,000', '72%'])
  })

  it('shows a ring percentage, caption and denominator with an accessible table', async () => {
    host.response = { status: 200, data: { state: 'ready', data: {
      fields: [{ name: 'value', type: 'number' }, { name: 'total', type: 'number' }], rows: [[384, 480]],
    } } }
    const wrapper = mountTile({ kind: 'ring', label: 'Adoption', caption: 'seats active', value_label: 'active', total_label: 'licensed' })
    await settle()
    expect(wrapper.get('.dash-ring__percentage').text()).toBe('80%')
    expect(wrapper.get('.dash-ring__caption').text()).toBe('seats active')
    expect(wrapper.get('.dash-chart__plot').classes()).toContain('dash-chart__plot--ring')
    expect(wrapper.get('.dash-ring__denominator').text()).toBe('384 active / 480 licensed')
    expect(wrapper.findAll('tbody td').map(cell => cell.text())).toEqual(['384', '480', '80%'])
    const plot = wrapper.get('wippy-echarts')
    plot.element.dispatchEvent(new CustomEvent('chart-rendered'))
    await settle()
    expect(lastState()?.status).toBe('ready')
    plot.element.dispatchEvent(new CustomEvent('chart-click', { detail: { dataIndex: 1 } }))
    expect(host.events.filter(e => e.name === 'tile-event')).toHaveLength(0)
    wrapper.unmount()
  })

  it.skipIf(!process.env.DASHBOARDS_PLAYWRIGHT_PACKAGE)('fits the U ring reading at desktop and phone slot widths', async () => {
    const require = createRequire(process.env.DASHBOARDS_PLAYWRIGHT_PACKAGE || import.meta.url)
    const { chromium } = require('@playwright/test')
    host.response = { status: 200, data: { state: 'ready', data: {
      fields: [{ name: 'value', type: 'number' }, { name: 'total', type: 'number' }], rows: [[384, 480]],
    } } }
    const browser = await chromium.launch({ headless: true })
    try {
      const css = readFileSync('src/styles.css', 'utf8').replace(/^@import[^\n]+\n/gm, '')
      for (const [boardWidth, width, height] of [[1440, 240, 309], [390, 346, 320]]) {
        const page = await browser.newPage({ viewport: { width: boardWidth, height: 900 } })
        for (const [caption, valueLabel] of [['Selected period · All models', 'Active users'], ['Selected 90-day period', 'Active seats']]) {
          const wrapper = mountTile({ kind: 'ring', label: 'Seat adoption · All models', caption, value_label: valueLabel, total_label: 'Licensed seats' })
          await settle()
          await page.setContent(`<style>${css}
            body { font: 14px/1.5 Arial,sans-serif; }
            section { width: ${width}px; height: ${height}px; overflow: auto; }
          </style><section>${wrapper.html({ raw: true })}</section>`)
          expect(await page.locator('section').evaluate((box: HTMLElement) => {
            const reading = box.querySelector('.dash-ring__denominator')?.getBoundingClientRect()
            const frame = box.getBoundingClientRect()
            return { horizontal: box.scrollWidth - box.clientWidth, bottom: reading !== undefined && reading.bottom <= frame.bottom + 1 }
          })).toEqual({ horizontal: 0, bottom: true })
          wrapper.unmount()
        }
        await page.close()
      }
    }
    finally { await browser.close() }
  }, 30_000)

  it.each([
    [undefined, 'failed'],
    ['Jobs', 'Jobs (failed)'],
  ])('names the ring category in the denominator, tooltip and accessible table with value_label %s', async (valueLabel, expectedLabel) => {
    host.response = { status: 200, data: { state: 'ready', data: {
      fields: [{ name: 'value', type: 'number' }, { name: 'total', type: 'number' }, { name: 'status', type: 'string' }],
      rows: [[20, 100, 'failed']],
    } } }
    const wrapper = mountTile({ kind: 'ring', tones: { failed: 'bad' }, value_label: valueLabel })
    const props = host.props as Ref<Record<string, unknown>>
    props.value = { ...props.value, fields: { x: 'status' } }
    await settle()
    expect(wrapper.get('.dash-ring__denominator').text()).toBe(`20 ${expectedLabel} / 100`)
    expect(wrapper.get('thead th').text()).toBe(expectedLabel)
    const options = JSON.parse(wrapper.get('wippy-echarts').attributes('options') ?? '{}')
    expect(options.tooltip.trigger).toBe('item')
    expect(options.series[0].data[0].name).toBe(expectedLabel)
    wrapper.unmount()
  })

  it('keeps ribbon filtering available through the keyboard table', async () => {
    const wrapper = mountTile({ kind: 'stacked_area' })
    const props = host.props as Ref<Record<string, unknown>>
    props.value = { ...props.value, 'event-bindings': { select: ['x'] } }
    await settle()
    expect(wrapper.get('.dash-chart__plot').classes()).not.toContain('dash-chart__plot--ring')
    const button = wrapper.get('tbody button')
    expect(button.attributes('type')).toBe('button')
    await button.trigger('click')
    expect(host.events.find(e => e.name === 'tile-event')?.detail).toMatchObject({ detail: { x: '2026-11-01', value: '12345678901234567890.12' } })
    wrapper.unmount()
  })
  it('emits exact observed selections after inserted days and keeps synthetic rows out of the accessible table', async () => {
    host.response = { status: 200, data: { state: 'ready', data: { ...frame, rows: [...frame.rows, ['2026-11-23', '4.00']] } } }
    const wrapper = mountTile()
    await settle()
    const plot = wrapper.get('wippy-echarts')
    const options = JSON.parse(plot.attributes('options') ?? '{}')
    expect(options.dataset.source).toHaveLength(23)
    expect(wrapper.findAll('tbody tr')).toHaveLength(3)
    plot.element.dispatchEvent(new CustomEvent('chart-click', {
      detail: { label: 'Nov 23', datasetLabel: 'amount', datasetIndex: 0, dataIndex: 22, value: 4 },
    }))
    expect(host.events.find(e => e.name === 'tile-event')?.detail).toMatchObject({ detail: { x: '2026-11-23', value: '4.00' } })
    const count = host.events.length
    plot.element.dispatchEvent(new CustomEvent('chart-click', {
      detail: { label: 'Nov 2', datasetLabel: 'amount', datasetIndex: 0, dataIndex: 1, value: null },
    }))
    expect(host.events).toHaveLength(count)
    wrapper.unmount()
  })

  it('keeps series palette indices across filter, refresh and re-render within one tile', async () => {
    const haiku = 'claude-haiku-4-5'
    const sonnet = 'claude-sonnet-4-6'
    const input = (models: string[]) => ({ ...frame,
      fields: [...frame.fields, { name: 'model', type: 'string' }],
      rows: models.map(model => ['2026-11-01', '2.50', model]),
    })
    host.response = { status: 200, data: { state: 'ready', data: input([haiku, sonnet]) } }
    const wrapper = mountTile()
    const props = host.props as Ref<Record<string, unknown>>
    props.value = { ...props.value, fields: { x: 'day', y: ['amount'], series: 'model' }, 'request-id': 'r2:plot' }
    await settle()
    const positions = () => {
      const options = JSON.parse(wrapper.get('wippy-echarts').attributes('options') ?? '{}')
      expect(JSON.stringify(options)).not.toContain('"color":')
      expect(options.series.map((s: { name: string }) => s.name)).toEqual([haiku, sonnet])
      return options
    }
    expect(positions().legend.selected).toEqual({ [haiku]: true, [sonnet]: true })
    host.response = { status: 200, data: { state: 'ready', data: input([sonnet]) } }
    props.value = { ...props.value, 'request-id': 'r3:plot', 'data-sources': { main: { url: '/pts/main', args: { model: sonnet } } } }
    await settle()
    expect(positions().series[0].data).toEqual([])
    expect(positions().legend.selected).toEqual({ [haiku]: false, [sonnet]: true })
    wrapper.get('wippy-echarts').element.dispatchEvent(new CustomEvent('chart-click', {
      detail: { label: 'Nov 1', datasetLabel: sonnet, datasetIndex: 1, dataIndex: 0, value: 2.5 },
    }))
    expect(host.events.find(e => e.name === 'tile-event')?.detail).toMatchObject({ detail: { series: sonnet, value: '2.50' } })
    props.value = { ...props.value, 'request-id': 'r4:plot', 'data-sources': { main: { url: '/pts/main', args: { model: sonnet }, refresh: 1 } } }
    await settle()
    expect(host.get).toHaveBeenCalledTimes(3)
    expect(positions().series[0].data).toEqual([])
    props.value = { ...props.value, options: { kind: 'line', label: 'Re-rendered' } }
    await settle()
    expect(positions().series[0].data).toEqual([])
    host.response = { status: 200, data: { state: 'ready', data: input([sonnet, haiku]) } }
    props.value = { ...props.value, 'request-id': 'r5:plot', 'data-sources': { main: { url: '/pts/main', args: {} } } }
    await settle()
    expect(positions().legend.selected).toEqual({ [haiku]: true, [sonnet]: true })
    expect(positions().series.map((s: { encode: { y: number } }) => s.encode.y)).toEqual([2, 1])
    wrapper.unmount()
  })

  it('reports chart-error through the helper and clears it only after chart-rendered', async () => {
    const wrapper = mountTile()
    await settle()
    const plot = wrapper.get('wippy-echarts')
    plot.element.dispatchEvent(new CustomEvent('chart-error', { detail: { message: 'Engine download failed' } }))
    await settle()
    expect(lastState()).toMatchObject({ status: 'error', error: { code: 'chart_error', message: 'Engine download failed' } })
    expect(wrapper.find('wippy-echarts').exists()).toBe(true)
    const props = host.props as Ref<Record<string, unknown>>
    props.value = { ...props.value, 'request-id': 'r2:plot', 'data-sources': { main: { url: '/pts/main', args: {}, refresh: 1 } } }
    await settle()
    expect(host.get).toHaveBeenCalledTimes(2)
    expect(lastState()).toMatchObject({ status: 'error', error: { code: 'chart_error' } })
    plot.element.dispatchEvent(new Event('pointerover'))
    await settle()
    expect(lastState()?.status).toBe('error')
    plot.element.dispatchEvent(new CustomEvent('chart-rendered', { detail: {} }))
    await settle()
    expect(lastState()?.status).toBe('ready')
    expect(lastState()?.error).toBeUndefined()
    wrapper.unmount()
  })

  it('loads the host element, supplies JSON options and an exact accessible table, and emits select', async () => {
    const wrapper = mountTile()
    await settle()
    expect(host.load).toHaveBeenCalledWith('wippy-echarts')
    expect(host.get).toHaveBeenCalledTimes(1)
    expect(lastState()?.status).toBe('loading')
    const plot = wrapper.get('wippy-echarts')
    plot.element.dispatchEvent(new CustomEvent('chart-rendered'))
    await settle()
    expect(lastState()?.status).toBe('ready')
    const options = JSON.parse(plot.attributes('options') ?? '{}')
    expect(options.xAxis.type).toBe('time')
    expect(options.dataset.source[0][1]).toBe(Number('12345678901234567890.12'))
    expect(wrapper.get('.dash-chart-data').classes()).toContain('dash-sr-only')
    expect(wrapper.get('td').text().replace(/[^\d]/g, '')).toBe('1234567890123456789012')
    expect(wrapper.get('figcaption').text()).toBe('Usage')
    expect(plot.attributes('label')).toBe('Usage')
    expect(options.tooltip.valueFormatter).toEqual({ $format: 'number' })
    expect(options.xAxis.axisPointer.label.formatter).toEqual({ $format: 'date' })
    expect(plot.attributes('aria-hidden')).toBeUndefined()
    plot.element.dispatchEvent(new CustomEvent('chart-click', {
      bubbles: true, composed: true,
      detail: { label: 'Nov 1', datasetLabel: 'amount', datasetIndex: 0, dataIndex: 0, value: Number('12345678901234567890.12') },
    }))
    expect(host.events.find(e => e.name === 'tile-event')?.detail).toEqual({
      request_id: 'r1:plot', name: 'select', detail: { x: '2026-11-01', series: 'amount', value: '12345678901234567890.12' },
    })
    wrapper.unmount()
  })

  it.each([undefined, '', 42])('uses field names for the accessible name without a title (%j)', async (label) => {
    const wrapper = mountTile({ kind: 'bar', label })
    await settle()
    expect(wrapper.get('wippy-echarts').attributes('label')).toBe('amount by day')
    expect(wrapper.get('figcaption').text()).toBe('amount by day')
    expect(wrapper.get('caption').text()).toBe('amount by day')
    wrapper.unmount()
  })

  it('stays loading through registration until the first requested render completes', async () => {
    let loaded = () => {}
    host.load.mockImplementation(() => new Promise<void>((resolve) => { loaded = resolve }))
    const wrapper = mountTile()
    await settle()
    expect(lastState()?.status).toBe('loading')
    expect(wrapper.find('wippy-echarts').exists()).toBe(false)
    loaded()
    await settle()
    expect(lastState()?.status).toBe('loading')
    expect(wrapper.find('wippy-echarts').exists()).toBe(true)
    expect(states().some(s => s.status === 'ready')).toBe(false)
    wrapper.get('wippy-echarts').element.dispatchEvent(new CustomEvent('chart-rendered'))
    await settle()
    expect(lastState()?.status).toBe('ready')
    wrapper.unmount()
  })

  it('reports an absent host dependency as an error', async () => {
    host.load.mockRejectedValue(new Error('not installed'))
    const wrapper = mountTile()
    await settle()
    expect(lastState()).toMatchObject({ status: 'error', error: { code: 'plotter_unavailable' } })
    expect(wrapper.find('wippy-echarts').exists()).toBe(false)
    wrapper.unmount()
  })

  it('reports empty data through the helper', async () => {
    host.response = { status: 200, data: { state: 'empty', data: null } }
    const wrapper = mountTile()
    await settle()
    expect(lastState()?.status).toBe('empty')
    expect(wrapper.find('table').exists()).toBe(false)
    wrapper.unmount()
  })

  it.each([
    { kind: 'radar' },
    { kind: 'line', badField: true },
  ])('reports invalid kind or missing mapped fields before ready (%j)', async (options) => {
    if (options.badField)
      host.response = { status: 200, data: { state: 'ready', data: { ...frame, fields: [{ name: 'other' }] } } }
    const wrapper = mountTile(options)
    await settle()
    expect(lastState()?.status).toBe('error')
    expect(states().some(s => s.status === 'ready')).toBe(false)
    wrapper.unmount()
  })

  it('reports input failures through the helper', async () => {
    host.response = { status: 200, data: { state: 'failed', error: { code: 'format_mismatch', message: 'Bad frame' } } }
    const wrapper = mountTile()
    await settle()
    expect(lastState()).toMatchObject({ status: 'error', error: { code: 'format_mismatch' } })
    wrapper.unmount()
  })
})
