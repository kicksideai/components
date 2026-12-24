// SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
// @vitest-environment happy-dom
import { readFileSync } from 'node:fs'
import { createRequire } from 'node:module'
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import { ref } from 'vue'
import type { Ref } from 'vue'
import { DOMWrapper, flushPromises, mount } from '@vue/test-utils'
import PrimeVue from 'primevue/config'
import { createTileController, parseTileAttributes } from '../../../../packages/dash-tile-helper/package/index.ts'
import type { TileController } from '../../../../packages/dash-tile-helper/package/index.ts'
import type { ComponentProps } from '../types'

// Component tests of the refresh controls (RC2-07): the real board and the real tile frames, with a test tile
// element that runs the real tile helper on the attributes the board sets, and a mocked HTTP layer. A read is
// one GET of a point. Only the layout package (it needs a real canvas) and the Host proxy are replaced.

const hoisted = vi.hoisted(() => ({ props: null as unknown }))

vi.mock('@wippy-fe/webcomponent-vue', () => ({
  useProps: () => hoisted.props,
  useEvents: () => () => {},
  usePropsErrors: () => ref([]),
}))

vi.mock('@wippy-fe/proxy', () => ({
  loadByTagName: () => Promise.resolve(),
}))

// The layout package draws nothing here: its view renders the panel component of each tile id, as it does.
vi.mock('../../vendor/layout', async () => {
  const vue = await import('vue')
  class LayoutManager {
    activeBreakpoint = 'default'
    declaration: { panels: Record<string, { component: unknown, props: Record<string, unknown> }> }
    constructor(declaration: LayoutManager['declaration']) {
      this.declaration = declaration
    }

    setLayout(declaration: LayoutManager['declaration']) {
      this.declaration = declaration
    }

    on() {
      return () => {}
    }
  }
  class LayoutValidationError extends Error {
    issues: Array<{ message: string }> = []
  }
  const LayoutManagerView = vue.defineComponent({
    props: { manager: { type: Object, required: true } },
    setup(props) {
      return () => vue.h('div', Object.entries((props.manager as LayoutManager).declaration.panels).map(
        ([id, entry]) => vue.h(entry.component as never, { ...entry.props, key: id }),
      ))
    },
  })
  return { LayoutManager, LayoutManagerView, LayoutValidationError }
})

const { default: DashboardBoard } = await import('./dashboard-board.vue')

/** Every GET that a tile sent, and what the server answers. */
const reads: string[] = []
let answer: (url: string) => { status: number, data: unknown } = () => ({ status: 200, data: { state: 'ready', data: { rows: [[1]] } } })

const controllers = new Set<TileController>()

/** A tile element: it runs the tile helper on its own attributes, as a built-in tile does. */
class TestTile extends HTMLElement {
  static get observedAttributes() {
    return ['request-id']
  }

  private controller: TileController | null = null

  attributeChangedCallback(name: string, _old: string | null, value: string | null) {
    if (name !== 'request-id' || !value)
      return
    const attrs: Record<string, unknown> = {}
    for (const attr of Array.from(this.attributes))
      attrs[attr.name] = attr.value
    const config = parseTileAttributes(attrs)
    if (this.controller) {
      this.controller.reconfigure(config)
      return
    }
    this.controller = createTileController(config, {
      http: {
        get: (url) => {
          reads.push(url)
          return Promise.resolve(answer(url))
        },
        post: () => Promise.reject(new Error('unused')),
      },
      subscribe: () => () => {},
      confirm: async () => true,
      uuid: () => 'u',
      isVisible: () => true,
    }, (event, detail) => {
      this.dispatchEvent(new CustomEvent(event, { detail, bubbles: true, composed: true }))
    }, () => {})
    controllers.add(this.controller)
    this.controller.start()
  }

  disconnectedCallback() {
    this.controller?.dispose()
  }
}
customElements.define('test-tile', TestTile)

function pageProps(): ComponentProps {
  return {
    pageUrl: '/p/x',
    params: {},
    layout: {
      layouts: {
        default: { direction: 'vertical', children: [{ panel: 'a', size: '200px' }, { panel: 'b', size: '200px' }] },
      },
    },
    tiles: {
      a: { tag: 'test-tile', options: { label: 'Alpha' }, data: { main: { point: 'pa' }, extra: { point: 'pe', required: false } } },
      b: { tag: 'test-tile', data: { main: { point: 'pb' } } },
    },
  }
}

/** The points of the reads since `from`, sorted. */
const pointsSince = (from: number) => reads.slice(from).map(url => /\/points\/([^?]+)/.exec(url)?.[1] ?? '?').sort()

async function settle() {
  await flushPromises()
  await new Promise(resolve => setTimeout(resolve, 20))
  await flushPromises()
}

function mountBoard(props: ComponentProps = pageProps(), attachTo: HTMLElement = document.body) {
  hoisted.props = ref(props) as Ref<ComponentProps>
  const boardLayer = document.createElement('div')
  boardLayer.className = 'board-layer'
  attachTo.append(boardLayer)
  return mount(DashboardBoard, { props: { boardLayer }, attachTo, global: { plugins: [[PrimeVue, { unstyled: true }]] } })
}

beforeEach(() => {
  reads.length = 0
  answer = () => ({ status: 200, data: { state: 'ready', data: { rows: [[1]] } } })
})

afterEach(() => {
  for (const controller of controllers)
    controller.dispose()
  controllers.clear()
  document.body.replaceChildren()
})

describe('the refresh controls of the board', () => {
  it('consolidates routine times in report mode and retains per-tile source age and health', async () => {
    const props = pageProps()
    props.footer = 'report'
    props.header = { controls: ['picker'] }
    props.tiles = { ...props.tiles, picker: { tag: 'test-tile', data: { main: { point: 'choices' } } } }
    const oldest = new Date(Date.now() - 305_000).toISOString()
    const recent = new Date(Date.now() - 125_000).toISOString()
    answer = url => ({ status: 200, data: { state: 'ready', computed_at: url.includes('/pa') || url.includes('/pe') ? oldest : recent, source_title: 'Usage source', data: { rows: [[1]] } } })
    const wrapper = mountBoard(props)
    await settle()
    expect(wrapper.findAll('[data-report-updated]')).toHaveLength(1)
    expect(wrapper.get('[data-report-updated]').text()).toBe('Updated 5 min ago')
    expect(wrapper.findAll('[data-frame-updated]')).toHaveLength(0)
    for (const control of wrapper.findAll('[data-tile-refresh]')) {
      expect(control.attributes('title')).toContain('Source: Usage source')
      expect(control.attributes('title')).toContain('Data as of unknown')
      expect(control.attributes('aria-describedby')).toBeTruthy()
    }
    const refresh = wrapper.get('[data-tile-id="a"] [data-tile-refresh]')
    await refresh.trigger('focus')
    const details = new DOMWrapper(document.body).get(`.board-layer #${refresh.attributes('aria-describedby')}`)
    expect(details.isVisible()).toBe(true)
    expect(details.text()).toContain(`Computed: ${oldest}`)
    await refresh.trigger('keydown', { key: 'Escape' })
    expect(details.isVisible()).toBe(false)
    answer = () => ({ status: 200, data: { state: 'ready', computed_at: recent, data: { rows: [[1]] } } })
    const from = reads.length
    await refresh.trigger('click')
    await settle()
    expect(pointsSince(from)).toEqual(['pa', 'pe'])
    expect(wrapper.get('[data-report-updated]').text()).toBe('Updated 2 min ago')
    const tile = wrapper.get('[data-tile-id="a"] test-tile')
    await tile.trigger('render-state', { detail: { request_id: tile.attributes('request-id'), status: 'ready', has_data: true, computed_at: recent, stale: true, completeness: 'partial', missing_inputs: ['extra'] } })
    expect(wrapper.get('[data-tile-id="a"] [data-frame-footer]').text()).toContain('Stale')
    expect(wrapper.get('[data-tile-id="a"] [data-frame-footer]').text()).toContain('Partial')
    await tile.trigger('render-state', { detail: { request_id: tile.attributes('request-id'), status: 'error', has_data: true, error: { code: 'offline', message: 'Offline' } } })
    expect(wrapper.get('[data-tile-id="a"] [data-frame-mark]').text()).toContain('Could not refresh')
    wrapper.unmount()
  })

  it('reads every tile from the new page when only the page url changes', async () => {
    const props = pageProps()
    props.tiles!.a.actions = { save: { action: 'save_row' } } as never
    const wrapper = mountBoard(props)
    await settle()
    const tile = wrapper.get('[data-tile-id="a"] test-tile')
    const before = tile.attributes('request-id')
    const from = reads.length
    // the same tiles, layout and parameters, under another page
    ;(hoisted.props as Ref<ComponentProps>).value = { ...props, pageUrl: '/p/y' }
    await settle()
    expect(reads.slice(from).map(url => url.split('?')[0]).sort()).toEqual(['/p/y/points/pa', '/p/y/points/pb', '/p/y/points/pe'])
    expect(tile.attributes('request-id')).not.toBe(before)
    expect(tile.attributes('data-sources')).not.toContain('/p/x/')
    expect(tile.attributes('actions')).not.toContain('/p/x/')
    wrapper.unmount()
  })

  it('reports unknown if any content read time is missing', async () => {
    const props = pageProps()
    props.footer = 'report'
    const wrapper = mountBoard(props)
    await settle()
    expect(wrapper.get('[data-report-updated]').text()).toBe('Updated unknown')
    expect(wrapper.get('[data-tile-id="a"] [data-tile-refresh]').attributes('title')).toContain('Data as of unknown')
    wrapper.unmount()
  })
  it('mounts an ECharts tile beside a header control with emphasis, quiet freshness and versioned frame metrics', async () => {
    const props = pageProps()
    props.frame = { x: 44, y: 68, padding: 10 }
    props.footer = 'quiet'
    props.header = { controls: ['picker'] }
    props.params = { model: { type: 'select' } }
    props.tiles = {
      a: { tag: 'test-tile', tile: 'chart.echarts', emphasis: 'hero', data: { main: { point: 'usage', args: { model: { $param: 'model' } } } }, on: { select: { set: { model: { $event: 'series' } } } } },
      picker: { tag: 'test-tile', tile: 'control.select', param: 'model', data: { main: { point: 'choices' } } },
    }
    props.layout = { layouts: { default: { direction: 'vertical', children: [{ panel: 'a', size: '400px' }] } } }
    const wrapper = mountBoard(props)
    await settle()
    expect(wrapper.get('[data-board]').attributes('style')).toContain('--dash-frame-padding: 10px')
    expect(wrapper.get('[data-tile-id="a"]').classes()).toContain('frame--emphasis-hero')
    expect(wrapper.find('[data-tile-id="a"] [data-frame-updated]').exists()).toBe(true)
    const plot = wrapper.get('[data-tile-id="a"] test-tile')
    await plot.trigger('tile-event', { detail: { request_id: plot.attributes('request-id'), name: 'select', detail: { series: 'mini' } } })
    await settle()
    expect(wrapper.get('[data-header-controls] test-tile').attributes('params')).toBe('{"model":"mini"}')
    expect(pointsSince(0)).toEqual(['choices', 'usage', 'usage'])
    wrapper.unmount()
  })

  it('renders header context, interpolates selections, and places controls only in the header', async () => {
    const props = pageProps()
    props.pageTitle = 'Usage <demo>'
    props.params = { model: { type: 'select', label: 'Model', default: 'all' } }
    props.header = { eyebrow: 'AI usage', subtitle: 'Scope: {model}', badge: 'Demo data', badge_note: 'Illustrative figures', controls: ['picker'] }
    props.tiles = { ...props.tiles, picker: { tag: 'test-tile', param: 'model', data: { main: { point: 'choices' } } } }
    const wrapper = mountBoard(props)
    await settle()
    const header = wrapper.get('[data-board-header]')
    expect(header.element.tagName).toBe('HEADER')
    expect(header.get('h1').text()).toBe('Usage <demo>')
    expect(header.find('h1 demo').exists()).toBe(false)
    expect(header.text()).toContain('AI usage')
    expect(header.get('[data-header-badge]').text()).toBe('Demo data')
    expect(header.text()).toContain('Illustrative figures')
    expect(header.get('[data-header-subtitle]').text()).toBe('Scope: all')
    expect(header.find('[data-page-refresh]').exists()).toBe(true)
    const picker = header.get('[data-tile-id="picker"] test-tile')
    const control = header.get('[data-tile-id="picker"]')
    expect(control.classes()).not.toContain('p-card')
    expect(control.find('[data-frame-footer]').exists()).toBe(false)
    expect(control.find('[data-tile-refresh]').exists()).toBe(false)
    expect(wrapper.findAll('[data-tile-id="picker"]')).toHaveLength(1)
    expect(wrapper.get('[data-board-canvas]').find('[data-tile-id="picker"]').exists()).toBe(false)
    expect(pointsSince(0)).toEqual(['choices', 'pa', 'pb', 'pe'])
    await picker.trigger('tile-event', { detail: { request_id: picker.attributes('request-id'), name: 'change', detail: { value: 'mini' } } })
    await settle()
    expect(header.get('[data-header-subtitle]').text()).toBe('Scope: mini')
    expect(header.get('[data-selections]').text()).toContain('mini')
    const from = reads.length
    await header.get('[data-page-refresh]').trigger('click')
    await settle()
    expect(pointsSince(from)).toEqual(['choices', 'pa', 'pb', 'pe'])
    await header.get('[data-selections-clear-all]').trigger('click')
    await settle()
    expect(header.get('[data-header-subtitle]').text()).toBe('Scope: all')
    wrapper.unmount()
  })

  it('keeps header controls and badges when the host supplies the title and refresh button', async () => {
    const host = document.createElement('div')
    const mountPoint = document.createElement('div')
    host.attachShadow({ mode: 'open' }).append(mountPoint)
    document.body.append(host)
    const props = pageProps()
    props.pageTitle = 'Usage'
    props.header = { eyebrow: 'AI usage', subtitle: 'Scope', badge: 'Demo data', badge_note: 'Sample figures', controls: ['picker'] }
    props.params = { model: { type: 'select' } }
    props.tiles = { ...props.tiles, picker: { tag: 'test-tile', param: 'model', data: { main: { point: 'choices' } } } }
    const wrapper = mountBoard(props, mountPoint)
    try {
      await settle()
      const fromButton = reads.length
      await wrapper.get('[data-page-refresh]').trigger('click')
      await settle()
      const buttonReads = pointsSince(fromButton)
      expect(buttonReads).toEqual(['choices', 'pa', 'pb', 'pe'])

      ;(hoisted.props as Ref<ComponentProps>).value = { ...props, hostHeader: true }
      await settle()
      const header = wrapper.get('[data-board-header]')
      expect(header.find('h1').exists()).toBe(false)
      expect(header.find('[data-header-subtitle]').exists()).toBe(false)
      expect(header.find('[data-page-refresh]').exists()).toBe(false)
      // The small line belongs to the title. The host draws the title, so the line would stand alone here.
      expect(header.text()).not.toContain('AI usage')
      expect(header.get('[data-header-badge]').text()).toBe('Demo data')
      expect(header.text()).toContain('Sample figures')
      const picker = header.get('[data-header-controls] test-tile')
      await picker.trigger('tile-event', { detail: { request_id: picker.attributes('request-id'), name: 'change', detail: { value: 'mini' } } })
      await settle()
      expect(header.get('[data-selections]').text()).toContain('mini')

      const fromHost = reads.length
      host.dispatchEvent(new Event('dash-refresh-request'))
      await settle()
      expect(pointsSince(fromHost)).toEqual(buttonReads)
    }
    finally { wrapper.unmount() }
  })

  it('removes the host refresh listener on unmount', async () => {
    const host = document.createElement('div')
    const mountPoint = document.createElement('div')
    host.attachShadow({ mode: 'open' }).append(mountPoint)
    document.body.append(host)
    const add = vi.spyOn(host, 'addEventListener')
    const remove = vi.spyOn(host, 'removeEventListener')
    const wrapper = mountBoard(pageProps(), mountPoint)
    await settle()
    wrapper.unmount()

    const listener = add.mock.calls.find(([event]) => event === 'dash-refresh-request')?.[1]
    expect(listener).toBeTypeOf('function')
    expect(remove).toHaveBeenCalledWith('dash-refresh-request', listener)
  })

  it('labels restored and chart-selected IDs from current select options without a new point read', async () => {
    const props = pageProps()
    props.params = { model: { type: 'select', label: 'Model', from_path: 0 } }
    props.subPath = '/gpt-4-1-mini'
    props.header = { controls: ['picker'] }
    props.tiles = { ...props.tiles, picker: { tag: 'test-tile', tile: 'control.select', param: 'model', data: { main: { point: 'choices' } } } }
    const wrapper = mountBoard(props)
    await settle()
    const picker = wrapper.get('[data-tile-id="picker"] test-tile')
    const before = reads.length
    await picker.trigger('tile-event', { detail: { request_id: picker.attributes('request-id'), name: 'options', detail: { options: [{ value: 'gpt-4-1-mini', label: 'GPT-4.1 mini' }] } } })
    await settle()
    expect(wrapper.get('[data-selection-value]').text()).toBe('GPT-4.1 mini')
    expect(reads).toHaveLength(before)
    await wrapper.get('[data-selections-clear-all]').trigger('click')
    await settle()
    expect(wrapper.find('[data-selection-value]').exists()).toBe(false)
    expect(picker.attributes('params')).toBe('{"model":null}')
    const current = (hoisted.props as Ref<ComponentProps>).value
    if (current.tiles) current.tiles.a.on = { select: { set: { model: { $event: 'x' } } } }
    await settle()
    const chart = wrapper.get('[data-tile-id="a"] test-tile')
    await chart.trigger('tile-event', { detail: { request_id: chart.attributes('request-id'), name: 'select', detail: { x: 'gpt-4-1-mini' } } })
    await settle()
    expect(wrapper.get('[data-selection-value]').text()).toBe('GPT-4.1 mini')
    wrapper.unmount()
  })

  it('retains inline denied and error feedback without footer chrome', async () => {
    const props = pageProps()
    props.header = { controls: ['picker'] }
    props.tiles = { ...props.tiles, picker: { tag: 'test-tile', data: { main: { point: 'denied' } } } }
    answer = url => url.includes('/denied') ? { status: 403, data: { code: 'denied' } } : { status: 200, data: { state: 'ready', data: { value: 1 } } }
    const wrapper = mountBoard(props)
    await settle()
    const control = wrapper.get('[data-tile-id="picker"]')
    expect(control.text()).toContain('Access denied')
    expect(control.find('[data-frame-footer]').exists()).toBe(false)
    const tile = control.get('test-tile')
    await tile.trigger('render-state', { detail: { request_id: tile.attributes('request-id'), status: 'error', has_data: false, error: { code: 'failed', message: 'Try again' } } })
    await settle()
    expect(control.text()).toContain('Try again')
    expect(control.find('button').exists()).toBe(true)
    wrapper.unmount()
  })

  it('leaves the header absent by default and exposes all emphasis variants', async () => {
    const props = pageProps()
    props.tiles = { a: { ...props.tiles?.a, tile: 'kpi', tag: 'test-tile', emphasis: 'hero' }, b: { ...props.tiles?.b, tile: 'stats', tag: 'test-tile', emphasis: 'quiet' } }
    const wrapper = mountBoard(props)
    await settle()
    expect(wrapper.find('[data-board-header]').exists()).toBe(false)
    for (const [id, emphasis] of [['a', 'hero'], ['b', 'quiet']]) {
      expect(wrapper.get(`[data-tile-id="${id}"]`).classes()).toContain(`frame--emphasis-${emphasis}`)
      expect(wrapper.get(`[data-tile-id="${id}"]`).attributes('data-emphasis')).toBe(emphasis)
    }
    const current = (hoisted.props as Ref<ComponentProps>).value
    if (current.tiles)
      current.tiles.b.emphasis = undefined
    await settle()
    expect(wrapper.get('[data-tile-id="b"]').classes()).toContain('frame--emphasis-default')
    wrapper.unmount()
  })

  it('shows relative quiet footers and keeps exact freshness and unknown data age on refresh', async () => {
    const computedAt = new Date(Date.now() - 125_000).toISOString()
    const props = pageProps()
    props.footer = 'quiet'
    answer = () => ({ status: 200, data: { state: 'ready', computed_at: computedAt, source_title: 'Usage source', data: { rows: [[1]] } } })
    const wrapper = mountBoard(props)
    await settle()
    expect(wrapper.get('[data-tile-id="a"] [data-frame-updated]').text()).toBe('Updated 2 min ago')
    expect(wrapper.get('[data-tile-id="a"] [data-frame-footer]').text()).not.toContain('Usage source')
    const refresh = wrapper.get('[data-tile-id="a"] [data-tile-refresh]')
    expect(refresh.attributes('title')).toContain('Source: Usage source')
    expect(refresh.attributes('title')).toContain(`Computed: ${computedAt}`)
    expect(refresh.attributes('title')).toContain('Data as of unknown')
    expect(refresh.attributes('aria-label')).toBe('Refresh Alpha')
    const tips = new DOMWrapper(document.body).findAll('.board-layer [role="tooltip"]')
    expect(tips.length).toBeGreaterThan(0)
    expect(tips.every(tip => !tip.isVisible())).toBe(true)
    expect(refresh.attributes('aria-describedby')).toBeUndefined()
    await refresh.trigger('focus')
    const details = new DOMWrapper(document.body).get(`.board-layer #${refresh.attributes('aria-describedby')}`)
    expect(details.isVisible()).toBe(true)
    expect(refresh.attributes('aria-describedby')).toBe(details.attributes('id'))
    expect(details.text()).toContain('Source: Usage source')
    expect(details.text()).toContain(`Computed: ${computedAt}`)
    expect(details.text()).toContain('Data as of unknown')
    await refresh.trigger('blur')
    expect(details.isVisible()).toBe(false)
    expect(refresh.attributes('aria-describedby')).toBeUndefined()
    await refresh.trigger('focus')
    expect(details.isVisible()).toBe(true)
    await refresh.trigger('keydown', { key: 'Escape', code: 'Escape' })
    expect(details.isVisible()).toBe(false)
    expect(refresh.attributes('aria-describedby')).toBeUndefined()
    const asOf = '2026-08-28T12:00:00Z'
    answer = () => ({ status: 200, data: { state: 'ready', computed_at: computedAt, data_as_of: asOf, source_title: 'Usage source', data: { rows: [[1]] } } })
    await refresh.trigger('click')
    await settle()
    await refresh.trigger('focus')
    expect(details.isVisible()).toBe(true)
    expect(details.text()).toContain(`Data as of ${asOf}`)
    expect(refresh.attributes('aria-label')).toBe('Refresh Alpha')
    wrapper.unmount()
  })

  it('retains report refresh targets, source details and footer when controls are idle', async () => {
    const props = pageProps()
    props.footer = 'report'
    const wrapper = mountBoard(props)
    await settle()
    const frame = wrapper.get('[data-tile-id="a"]')
    expect(frame.classes()).toContain('frame--report')
    expect(wrapper.get('[data-tile-id="b"]').find('[data-tile-refresh]').exists()).toBe(false)
    expect(frame.find('[data-frame-footer]').exists()).toBe(true)
    const refresh = frame.get('[data-tile-refresh]')
    expect(refresh.attributes('aria-label')).toBe('Refresh Alpha')
    expect(refresh.attributes('tabindex')).not.toBe('-1')
    await refresh.trigger('focus')
    const details = new DOMWrapper(document.body).get(`.board-layer #${refresh.attributes('aria-describedby')}`)
    expect(details.isVisible()).toBe(true)
    expect(details.text()).toContain('Source:')
    const from = reads.length
    await refresh.trigger('click')
    await settle()
    expect(pointsSince(from)).toEqual(['pa', 'pe'])
    ;(hoisted.props as Ref<ComponentProps>).value.footer = 'quiet'
    await settle()
    expect(frame.classes()).not.toContain('frame--report')
    expect(frame.find('[data-frame-footer]').exists()).toBe(true)
    wrapper.unmount()
  })

  it('exposes the page URL as a theme boundary and updates it when the page changes', async () => {
    const props = pageProps()
    props.pageUrl = '/api/v1/dashboards/pages/demo_ultraviolet'
    const wrapper = mountBoard(props)
    await settle()
    expect(wrapper.get('[data-board]').attributes('data-page-url')).toBe(props.pageUrl)
    ;(hoisted.props as Ref<ComponentProps>).value.pageUrl = '/api/v1/dashboards/pages/another_page'
    await settle()
    expect(wrapper.get('[data-board]').attributes('data-page-url')).toBe('/api/v1/dashboards/pages/another_page')
    wrapper.unmount()
  })

  it('keeps text label metadata without a report refresh action and still refreshes it with the page', async () => {
    const props = pageProps()
    props.footer = 'report'
    props.tiles!.b = { ...props.tiles!.b, tile: 'text', options: { label: 'Methodology and source' } }
    const wrapper = mountBoard(props)
    await settle()
    const frame = wrapper.get('[data-tile-id="b"]')
    expect(frame.find('[data-tile-refresh]').exists()).toBe(false)
    expect(frame.classes()).not.toContain('frame--titled')
    expect(JSON.parse(frame.get('test-tile').attributes('options') ?? '{}').label).toBe('Methodology and source')
    const from = reads.length
    await wrapper.get('[data-page-refresh]').trigger('click')
    await settle()
    expect(pointsSince(from)).toEqual(['pa', 'pb', 'pe'])
    ;(hoisted.props as Ref<ComponentProps>).value.footer = 'quiet'
    await settle()
    expect(frame.get('[data-tile-refresh]').attributes('aria-label')).toBe('Refresh Methodology and source')
    wrapper.unmount()
  })

  it.skipIf(!process.env.DASHBOARDS_PLAYWRIGHT_PACKAGE)('keeps failing header control feedback in flow with a fully clickable Retry in Chromium', async () => {
    const require = createRequire(process.env.DASHBOARDS_PLAYWRIGHT_PACKAGE || import.meta.url)
    const { chromium } = require('@playwright/test')
    const browser = await chromium.launch({ headless: true, ignoreDefaultArgs: ['--hide-scrollbars'] })
    const props = pageProps()
    props.header = { controls: ['picker'] }
    props.tiles = { ...props.tiles, picker: { tag: 'test-tile', data: { main: { point: 'choices' } } } }
    answer = url => url.includes('/choices')
      ? { status: 500, data: { error: { code: 'unavailable', message: 'Choices could not load.' } } }
      : { status: 200, data: { state: 'ready', data: { rows: [[1]] } } }
    const wrapper = mountBoard(props)
    await settle()
    const css = readFileSync('src/styles.css', 'utf8').replace(/^@import[^\n]+\n/gm, '')
    try {
      const page = await browser.newPage()
      const control = wrapper.get('[data-tile-id="picker"]')
      const tile = control.get('test-tile')
      for (const status of ['loading', 'denied', 'error']) {
        await tile.trigger('render-state', { detail: { request_id: tile.attributes('request-id'), status, has_data: false } })
        await settle()
        await page.setContent(`<style>${css}.board{height:900px;width:700px}</style>${wrapper.html({ raw: true })}`)
        const frame = page.locator('[data-tile-id="picker"]')
        const panel = frame.locator('[data-frame-panel]')
        expect(await panel.evaluate((e: HTMLElement) => getComputedStyle(e).position), status).toBe('static')
        const outer = await frame.boundingBox()
        const feedback = await panel.boundingBox()
        expect(feedback.y + feedback.height, status).toBeLessThanOrEqual(outer.y + outer.height)
        if (status === 'error') {
          const retry = frame.getByRole('button', { name: 'Retry', exact: true })
          const bounds = await retry.boundingBox()
          expect(bounds.height).toBeGreaterThan(0)
          expect(bounds.y + bounds.height).toBeLessThanOrEqual(outer.y + outer.height)
          expect(bounds.x + bounds.width).toBeLessThanOrEqual(outer.x + outer.width)
          await retry.click({ trial: true })
        }
      }
      const from = reads.length
      answer = () => ({ status: 200, data: { state: 'ready', data: { rows: [[1]] } } })
      // Forward the browser click to the mounted component's real retry handler.
      await page.exposeFunction('retryHeaderControl', async () => {
        await control.get('[data-frame-panel] button').trigger('click')
        await settle()
      })
      await page.locator('[data-tile-id="picker"] [data-frame-panel] button').evaluate((e: HTMLElement) => {
        e.addEventListener('click', () => { void (window as unknown as { retryHeaderControl: () => Promise<void> }).retryHeaderControl() })
      })
      await page.getByRole('button', { name: 'Retry', exact: true }).click()
      await vi.waitFor(() => expect(control.attributes('data-frame-status')).toBe('ready'))
      expect(pointsSince(from)).toEqual(['choices'])
    }
    finally { wrapper.unmount(); await browser.close() }
  }, 30_000)

  // Supply a host's Playwright manifest when running make test-ui. No browser or
  // host connection is needed for the remaining component tests.
  it.skipIf(!process.env.DASHBOARDS_PLAYWRIGHT_PACKAGE)('checks report refresh reveal and fixed footer geometry in Chromium', async () => {
    const require = createRequire(process.env.DASHBOARDS_PLAYWRIGHT_PACKAGE || import.meta.url)
    const { chromium } = require('@playwright/test')
    const browser = await chromium.launch({ headless: true, ignoreDefaultArgs: ['--hide-scrollbars'] })
    const props = pageProps()
    props.footer = 'report'
    props.header = { badge: 'Read only context' }
    props.tiles!.b = { ...props.tiles!.b, tile: 'text', options: { label: 'Methodology and source' } }
    const wrapper = mountBoard(props)
    await settle()
    const css = readFileSync('src/styles.css', 'utf8').replace(/^@import[^\n]+\n/gm, '')
    const style = `<style>${css} .frame { width:320px; height:240px; } button { --p-focus-ring-width:2px; --p-focus-ring-style:solid; --p-focus-ring-color:blue; }</style>`
    const html = `${style}<button id="start">Start</button>${wrapper.html({ raw: true })}`
    try {
      const context = await browser.newContext()
      const page = await context.newPage()
      await page.setContent(html)
      expect(await page.locator('[data-tile-id="b"] [data-tile-refresh]').count()).toBe(0)
      const frame = page.locator('[data-tile-id="a"]')
      const refresh = frame.locator('[data-tile-refresh]')
      const height = () => frame.locator('[data-frame-footer]').evaluate((e: HTMLElement) => e.getBoundingClientRect().height)
      await page.mouse.move(0, 0)
      const rest = await height()
      expect(rest).toBe(24)
      const badge = page.locator('[data-header-badge]')
      expect(await badge.evaluate((e: HTMLElement) => {
        const s = getComputedStyle(e)
        return { tag: e.tagName, role: e.getAttribute('role'), border: s.borderTopWidth, background: s.backgroundColor, padding: s.padding, cursor: s.cursor, tabIndex: e.tabIndex }
      })).toEqual({ tag: 'SPAN', role: null, border: '0px', background: 'rgba(0, 0, 0, 0)', padding: '0px', cursor: 'default', tabIndex: -1 })
      const bounds = await frame.boundingBox()
      const action = await refresh.boundingBox()
      expect(action.y).toBeLessThan(bounds.y + 48)
      expect(action.x + action.width).toBeLessThanOrEqual(bounds.x + bounds.width)
      expect(await refresh.evaluate((e: HTMLElement) => getComputedStyle(e).opacity)).toBe('0')
      await frame.hover()
      expect(await refresh.evaluate((e: HTMLElement) => getComputedStyle(e).opacity)).toBe('1')
      expect(await height()).toBe(rest)
      expect(await refresh.boundingBox()).toEqual(action)
      expect(await frame.boundingBox()).toEqual(bounds)
      await page.mouse.move(0, 0)
      // Keyboard focus on another tile control must reveal refresh too.
      await frame.locator('test-tile').first().evaluate((e: HTMLElement) => { e.innerHTML = '<button id="tile-control">Tile control</button>' })
      await page.locator('#start').focus()
      for (let i = 0; i < 12 && !await page.locator('#tile-control').evaluate((e: HTMLElement) => e === document.activeElement); i++)
        await page.keyboard.press('Tab')
      expect(await page.locator('#tile-control').evaluate((e: HTMLElement) => e === document.activeElement)).toBe(true)
      expect(await refresh.evaluate((e: HTMLElement) => getComputedStyle(e).opacity)).toBe('1')
      expect(await height()).toBe(rest)
      for (const mode of ['full', 'quiet'] as const) {
        const variant = pageProps()
        variant.footer = mode
        const rendered = mountBoard(variant)
        await settle()
        await page.setContent(`${style}<button id="start">Start</button>${rendered.html({ raw: true })}`)
        rendered.unmount()
        await page.locator('#start').focus()
        expect(await refresh.evaluate((e: HTMLElement) => getComputedStyle(e).opacity), mode).toBe('1')
        expect(await height()).toBe(rest)
        expect(await page.locator('[data-tile-id="b"] [data-tile-refresh]').count()).toBe(1)
      }
      await context.close()
      const touch = await browser.newContext({ hasTouch: true, isMobile: true })
      const touchPage = await touch.newPage()
      await touchPage.setContent(html)
      expect(await touchPage.locator('[data-tile-id="b"] [data-tile-refresh]').count()).toBe(0)
      expect(await touchPage.evaluate(() => matchMedia('(hover: none)').matches)).toBe(true)
      expect(await touchPage.locator('[data-tile-id="a"] [data-tile-refresh]').evaluate((e: HTMLElement) => getComputedStyle(e).opacity)).toBe('1')
      expect(await touchPage.locator('[data-tile-id="a"] [data-frame-footer]').evaluate((e: HTMLElement) => e.getBoundingClientRect().height)).toBe(rest)
      await touch.close()
    }
    finally {
      wrapper.unmount()
      await browser.close()
    }
  }, 30_000)

  it.skipIf(!process.env.DASHBOARDS_PLAYWRIGHT_PACKAGE)('keeps tile rectangles fixed through a model change and update states in Chromium', async () => {
    const require = createRequire(process.env.DASHBOARDS_PLAYWRIGHT_PACKAGE || import.meta.url)
    const { chromium } = require('@playwright/test')
    const browser = await chromium.launch({ headless: true, ignoreDefaultArgs: ['--hide-scrollbars'] })
    const props = pageProps()
    props.header = { controls: ['picker'] }
    props.params = { model: { type: 'select', label: 'Model' } }
    props.tiles = { ...props.tiles, picker: { tag: 'test-tile', param: 'model' } }
    const wrapper = mountBoard(props)
    await settle()
    const css = readFileSync('src/styles.css', 'utf8').replace(/^@import[^\n]+\n/gm, '')
    try {
      const page = await browser.newPage()
      const rects = async () => {
        await page.setContent(`<style>${css}.board{width:700px;height:900px}.frame:not(.frame--inline){height:240px;width:320px}</style>${wrapper.html({ raw: true })}`)
        return page.locator('[data-tile-id]').evaluateAll((elements: HTMLElement[]) => elements.map(e => {
          const r = e.getBoundingClientRect()
          return { id: e.dataset.tileId, x: r.x, y: r.y, w: r.width, h: r.height }
        }))
      }
      const before = await rects()
      const picker = wrapper.get('[data-tile-id="picker"] test-tile')
      await picker.trigger('tile-event', { detail: { request_id: picker.attributes('request-id'), name: 'change', detail: { value: 'mini' } } })
      await settle()
      const tile = wrapper.get('[data-tile-id="a"] test-tile')
      for (const status of ['loading', 'refreshing', 'computing', 'ready']) {
        await tile.trigger('render-state', { detail: { request_id: tile.attributes('request-id'), status, has_data: true } })
        await settle()
        expect(await rects(), status).toEqual(before)
      }
      await wrapper.get('[data-selections-clear-all]').trigger('click')
      await settle()
      expect(await rects()).toEqual(before)
    }
    finally { wrapper.unmount(); await browser.close() }
  }, 30_000)

  it.each(['frame', 'self'] as const)('keeps updating out of layout and supports %s feedback ownership', async (refreshing) => {
    const props = pageProps()
    if (props.tiles) {
      props.tiles.a.refreshing = refreshing
      props.tiles.a.state_display = { refreshing: 'replace', computing: 'replace' }
    }
    const wrapper = mountBoard(props)
    await settle()
    const frame = wrapper.get('[data-tile-id="a"]')
    const tile = frame.get('test-tile')
    const request_id = tile.attributes('request-id')
    await tile.trigger('render-state', { detail: { request_id, status: 'refreshing', has_data: true } })
    await settle()
    expect(tile.attributes('refreshing')).toBe('true')
    expect(frame.find('.frame__tile--covered').exists()).toBe(false)
    expect(frame.find('.frame__tile--updating').exists()).toBe(refreshing === 'frame')
    expect(frame.find('[data-frame-mark="refreshing"]').exists()).toBe(refreshing === 'frame')
    expect(frame.find('[role="progressbar"]').exists()).toBe(refreshing === 'frame')
    await tile.trigger('render-state', { detail: { request_id, status: 'computing', has_data: true } })
    await settle()
    expect(tile.attributes('refreshing')).toBe('true')
    expect(frame.find('[data-frame-panel]').exists()).toBe(false)
    expect(frame.find('[role="progressbar"]').exists()).toBe(refreshing === 'frame')
    await tile.trigger('render-state', { detail: { request_id, status: 'ready', has_data: true } })
    await settle()
    expect(tile.attributes('refreshing')).toBe('false')
    await tile.trigger('render-state', { detail: { request_id, status: 'error', has_data: true } })
    await settle()
    expect(frame.find('[data-frame-mark="error"]').exists()).toBe(true)
    wrapper.unmount()
  })

  it('shows a control for each tile and one for the page, with accessible names', async () => {
    const wrapper = mountBoard()
    await settle()
    const tileControls = wrapper.findAll('[data-tile-refresh]')
    expect(tileControls.map(c => c.element.tagName)).toEqual(['BUTTON', 'BUTTON'])
    // The name is the label of the tile, else its id.
    expect(tileControls.map(c => c.attributes('aria-label'))).toEqual(['Refresh Alpha', 'Refresh b'])
    const page = wrapper.find('[data-page-refresh]')
    expect(page.element.tagName).toBe('BUTTON')
    expect(page.text()).toBe('Refresh page')
    wrapper.unmount()
  })

  it('the refresh control of a tile reads only its inputs', async () => {
    const wrapper = mountBoard()
    await settle()
    expect(pointsSince(0)).toEqual(['pa', 'pb', 'pe'])
    const from = reads.length
    await wrapper.find('[data-tile-id="a"] [data-tile-refresh]').trigger('click')
    await settle()
    // Both inputs of tile a read once; tile b reads nothing.
    expect(pointsSince(from)).toEqual(['pa', 'pe'])
    const second = reads.length
    await wrapper.find('[data-tile-id="b"] [data-tile-refresh]').trigger('click')
    await settle()
    expect(pointsSince(second)).toEqual(['pb'])
    wrapper.unmount()
  })

  it('the page refresh reads each input once', async () => {
    const wrapper = mountBoard()
    await settle()
    const from = reads.length
    await wrapper.find('[data-page-refresh]').trigger('click')
    await settle()
    expect(pointsSince(from)).toEqual(['pa', 'pb', 'pe'])
    // A second page refresh is one more read for each input, not an accumulation.
    const second = reads.length
    await wrapper.find('[data-page-refresh]').trigger('click')
    await settle()
    expect(pointsSince(second)).toEqual(['pa', 'pb', 'pe'])
    wrapper.unmount()
  })

  it('shows rate_limited through the error path and keeps the data on screen', async () => {
    const wrapper = mountBoard()
    await settle()
    const frame = () => wrapper.find('[data-tile-id="b"]')
    expect(frame().attributes('data-frame-status')).toBe('ready')
    answer = () => ({ status: 429, data: { error: { code: 'rate_limited', message: 'Too many reads.' } } })
    await wrapper.find('[data-tile-id="b"] [data-tile-refresh]').trigger('click')
    await settle()
    expect(frame().attributes('data-frame-status')).toBe('error')
    expect(frame().attributes('data-frame-error-code')).toBe('rate_limited')
    // The Retry button stays.
    expect(wrapper.find('[data-tile-id="b"]').text()).toContain('Retry')
    // Retry reads again, and the tile recovers.
    answer = () => ({ status: 200, data: { state: 'ready', data: { rows: [[1]] } } })
    const from = reads.length
    const retry = wrapper.find('[data-tile-id="b"]').findAll('button').find(b => b.text() === 'Retry')
    await retry?.trigger('click')
    await settle()
    expect(pointsSince(from)).toEqual(['pb'])
    expect(frame().attributes('data-frame-status')).toBe('ready')
    wrapper.unmount()
  })

  it('shows no page control for a page without tiles', async () => {
    const wrapper = mountBoard({ ...pageProps(), tiles: {} })
    await settle()
    expect(wrapper.find('[data-page-refresh]').exists()).toBe(false)
    wrapper.unmount()
  })
})

// Gap G-G: the full footer label follows `data_as_of_basis` (data point contract section 4.2), never a guess from equal times.
describe('the tile footer and the data age basis', () => {
  const clock = (hours: number, minutes: number) => new Date(2026, 11, 14, hours, minutes).toISOString()
  const at0930 = clock(9, 30)
  const at1005 = clock(10, 5)

  /** Sends one `render-state` of tile `id` and returns its frame. */
  async function send(wrapper: ReturnType<typeof mountBoard>, id: string, detail: Record<string, unknown>) {
    const tile = wrapper.get(`[data-tile-id="${id}"] test-tile`)
    await tile.trigger('render-state', { detail: { request_id: tile.attributes('request-id'), status: 'ready', has_data: true, source_title: 'Usage source', ...detail } })
    return wrapper.get(`[data-tile-id="${id}"]`)
  }

  type Found = Pick<DOMWrapper<Element>, 'get'>
  const footerText = (frame: Found) => frame.get('[data-frame-footer]').text()
  const tooltip = (frame: Found) => frame.get('[data-tile-refresh]').attributes('title') ?? ''

  it('says "Data as of" for the basis source, with both times in the tooltip', async () => {
    const wrapper = mountBoard()
    await settle()
    const frame = await send(wrapper, 'a', { computed_at: at1005, data_as_of: at0930, data_as_of_basis: 'source' })
    expect(footerText(frame)).toContain('Data as of 09:30')
    expect(footerText(frame)).not.toContain('Computed')
    expect(footerText(frame)).not.toContain('unknown')
    expect(footerText(frame)).not.toContain('Live data')
    expect(tooltip(frame)).toContain(`Computed: ${at1005}`)
    expect(tooltip(frame)).toContain(`Data as of ${at0930}`)
    expect(tooltip(frame)).toContain('Data time basis: source')
    wrapper.unmount()
  })

  it('says "Live data, read" for the basis live_read', async () => {
    const wrapper = mountBoard()
    await settle()
    const frame = await send(wrapper, 'a', { computed_at: at1005, data_as_of: at1005, data_as_of_basis: 'live_read' })
    expect(footerText(frame)).toContain('Live data, read 10:05')
    expect(tooltip(frame)).toContain('Data time basis: live_read')
    wrapper.unmount()
  })

  it('says "Updated" for the basis fetched, and never "Live data" when the two times are equal', async () => {
    const wrapper = mountBoard()
    await settle()
    const frame = await send(wrapper, 'a', { computed_at: at1005, data_as_of: at1005, data_as_of_basis: 'fetched' })
    expect(footerText(frame)).toContain('Updated 10:05')
    expect(footerText(frame)).not.toContain('Live data')
    expect(footerText(frame)).not.toContain('Data as of')
    expect(tooltip(frame)).toContain('Data time basis: fetched')
    wrapper.unmount()
  })

  it('says "Updated" with the time for a detail with no basis (an older tile package)', async () => {
    const wrapper = mountBoard()
    await settle()
    const frame = await send(wrapper, 'a', { computed_at: at1005, data_as_of: at1005 })
    expect(footerText(frame)).toContain('Updated 10:05')
    expect(footerText(frame)).not.toContain('Live data')
    expect(footerText(frame)).not.toContain('Computed')
    expect(tooltip(frame)).not.toContain('Data time basis')
    // A basis that the board does not know counts as no basis.
    const odd = await send(wrapper, 'a', { computed_at: at1005, data_as_of: at1005, data_as_of_basis: 'guess' })
    expect(footerText(odd)).toContain('Updated 10:05')
    wrapper.unmount()
  })

  it('shows the warning messages after "Partial" and in the tooltip', async () => {
    const wrapper = mountBoard()
    await settle()
    const frame = await send(wrapper, 'a', {
      computed_at: at1005,
      data_as_of: at0930,
      data_as_of_basis: 'source',
      completeness: 'partial',
      missing_inputs: ['extra'],
      warnings: [
        { code: 'row_cap', message: 'Only the first 500 rows were read.' },
        { code: 'slow', message: 'The source answered late.' },
      ],
    })
    const text = footerText(frame)
    expect(text).toContain('Partial: extra missing; Only the first 500 rows were read.; The source answered late.')
    expect(text.indexOf('Partial')).toBeLessThan(text.indexOf('Only the first 500 rows'))
    expect(tooltip(frame)).toContain('Warning: Only the first 500 rows were read.')
    expect(tooltip(frame)).toContain('Warning: The source answered late.')
    // Without partial data the footer stays short and the tooltip still has the messages.
    const complete = await send(wrapper, 'a', {
      computed_at: at1005,
      data_as_of: at0930,
      data_as_of_basis: 'source',
      completeness: 'complete',
      warnings: [{ code: 'slow', message: 'The source answered late.' }],
    })
    expect(footerText(complete)).not.toContain('Partial')
    expect(footerText(complete)).not.toContain('The source answered late.')
    expect(tooltip(complete)).toContain('Warning: The source answered late.')
    wrapper.unmount()
  })

  it('ignores a malformed warning and keeps at most ten', async () => {
    const wrapper = mountBoard()
    await settle()
    const many = Array.from({ length: 14 }, (_, i) => ({ code: 'w', message: `Message ${i + 1}` }))
    const frame = await send(wrapper, 'a', {
      computed_at: at1005,
      data_as_of: at1005,
      data_as_of_basis: 'fetched',
      warnings: [null, 'text', { code: 'x' }, { message: 42 }, ...many],
    })
    const shown = tooltip(frame)
    expect(shown).toContain('Warning: Message 1.')
    expect(shown).toContain('Warning: Message 10.')
    expect(shown).not.toContain('Message 11')
    wrapper.unmount()
  })

  it('shows a relative time from data_as_of in the quiet footer, and from computed_at only when data_as_of is missing', async () => {
    const props = pageProps()
    props.footer = 'quiet'
    const wrapper = mountBoard(props)
    await settle()
    const read = new Date(Date.now() - 90_000).toISOString()
    const older = new Date(Date.now() - 630_000).toISOString()
    const frame = await send(wrapper, 'a', { computed_at: read, data_as_of: older, data_as_of_basis: 'source' })
    expect(frame.get('[data-frame-updated]').text()).toBe('Updated 10 min ago')
    const fallback = await send(wrapper, 'b', { computed_at: read })
    expect(fallback.get('[data-frame-updated]').text()).toBe('Updated 1 min ago')
    expect(frame.get('[data-frame-footer]').text()).not.toContain('Data as of')
    expect(tooltip(frame)).toContain('Source: Usage source')
    wrapper.unmount()
  })

  it('counts the oldest data_as_of of the content tiles in the report line', async () => {
    const props = pageProps()
    props.footer = 'report'
    const wrapper = mountBoard(props)
    await settle()
    const read = new Date(Date.now() - 30_000).toISOString()
    await send(wrapper, 'a', { computed_at: read, data_as_of: new Date(Date.now() - 3 * 60_000 - 30_000).toISOString(), data_as_of_basis: 'source' })
    await send(wrapper, 'b', { computed_at: read, data_as_of: new Date(Date.now() - 2 * 60_000 - 30_000).toISOString(), data_as_of_basis: 'live_read' })
    expect(wrapper.findAll('[data-report-updated]')).toHaveLength(1)
    // The source of tile a is older than that, but the page read it half a minute ago.
    expect(wrapper.get('[data-report-updated]').text()).toBe('Updated 2 min ago')
    wrapper.unmount()
  })

  it('leaves the time of a tile out of the report line when the tile loses its data, and counts another tile then', async () => {
    const props = pageProps()
    props.footer = 'report'
    const wrapper = mountBoard(props)
    await settle()
    const read = new Date(Date.now() - 30_000).toISOString()
    await send(wrapper, 'a', { computed_at: read, data_as_of: new Date(Date.now() - 3 * 60_000 - 30_000).toISOString(), data_as_of_basis: 'live_read' })
    await send(wrapper, 'b', { computed_at: read, data_as_of: new Date(Date.now() - 60_000 - 30_000).toISOString(), data_as_of_basis: 'live_read' })
    expect(wrapper.get('[data-report-updated]').text()).toBe('Updated 3 min ago')
    // The next read of tile a is denied. The frame keeps its old times, but the tile shows no data.
    const denied = await send(wrapper, 'a', { status: 'denied', has_data: false, error: { code: 'permission_denied', message: 'No access.' } })
    expect(denied.attributes('data-frame-status')).toBe('denied')
    expect(wrapper.get('[data-report-updated]').text()).toBe('Updated 1 min ago')
    // Data comes back: the time of tile a counts again.
    await send(wrapper, 'a', { computed_at: read, data_as_of: new Date(Date.now() - 4 * 60_000 - 30_000).toISOString(), data_as_of_basis: 'live_read' })
    expect(wrapper.get('[data-report-updated]').text()).toBe('Updated 4 min ago')
    wrapper.unmount()
  })

  it('counts a tile with an old source by the time of its last read, and writes hours from 60 minutes on', async () => {
    const props = pageProps()
    props.footer = 'report'
    const wrapper = mountBoard(props)
    await settle()
    const ago = (minutes: number) => new Date(Date.now() - minutes * 60_000 - 5000).toISOString()
    const line = () => wrapper.get('[data-report-updated]').text()
    // The service wrote its file in the morning, and its result was computed an hour ago. The tile read it just now.
    const file = ago(284)
    const frame = await send(wrapper, 'a', { computed_at: ago(70), data_as_of: file, data_as_of_basis: 'source', updated_at: ago(0) })
    await send(wrapper, 'b', { computed_at: ago(1), data_as_of: ago(1), data_as_of_basis: 'live_read' })
    expect(line()).toBe('Updated 1 min ago')
    // The age of the file stays in the refresh control.
    expect(tooltip(frame)).toContain(file)
    for (const [minutes, text] of [[59, 'Updated 59 min ago'], [60, 'Updated 1 h ago'], [215, 'Updated 3 h ago']] as const) {
      await send(wrapper, 'b', { computed_at: ago(minutes), data_as_of: ago(minutes), data_as_of_basis: 'live_read' })
      expect(line()).toBe(text)
    }
    wrapper.unmount()
  })

  it('tells the host when the page got its data, whether it is live and how many tiles failed, at most once a second', async () => {
    const props = pageProps()
    props.hostHeader = true
    const seen: Array<{ updated_at: string | null, live: boolean, failed: number }> = []
    const listen = (event: Event) => {
      expect([event.bubbles, event.composed]).toEqual([true, true])
      seen.push((event as CustomEvent).detail)
    }
    document.addEventListener('dashboard-status', listen)
    const wrapper = mountBoard(props)
    await settle()
    // The wait after the first event runs on the real clock.
    await new Promise(resolve => setTimeout(resolve, 1100))
    vi.useFakeTimers()
    try {
      await vi.advanceTimersByTimeAsync(1000)
      seen.length = 0
      const [old, fresh] = [new Date(Date.now() - 60_000).toISOString(), new Date(Date.now() - 1000).toISOString()]
      const read = (at: string, more: Record<string, unknown> = {}) => ({ computed_at: at, data_as_of: at, data_as_of_basis: 'live_read', ...more })
      await send(wrapper, 'a', read(old, { live: true }))
      await send(wrapper, 'b', read(fresh))
      await vi.advanceTimersByTimeAsync(1000)
      // Tile b offers no subscription, so it does not count.
      expect(seen[seen.length - 1]).toEqual({ updated_at: old, live: true, failed: 0 })
      const before = seen.length
      // Many changes in one second give one event, with the last state.
      for (const at of [old, fresh, old, fresh])
        await send(wrapper, 'a', read(at, { live: true }))
      await send(wrapper, 'b', { ...read(fresh, { live: false }), status: 'error', stale: true, error: { code: 'source_error', message: 'No.' } })
      await vi.advanceTimersByTimeAsync(1000)
      expect(seen.length - before).toBeLessThanOrEqual(2)
      expect(seen[seen.length - 1]).toEqual({ updated_at: fresh, live: false, failed: 1 })
      // A new try keeps the failure until it has an answer, and a denied tile did not fail.
      const after = seen.length
      await send(wrapper, 'b', { ...read(fresh, { live: false }), status: 'refreshing' })
      await vi.advanceTimersByTimeAsync(3000)
      expect(seen).toHaveLength(after)
      await send(wrapper, 'b', { status: 'denied', has_data: false, error: { code: 'permission_denied', message: 'No access.' } })
      await vi.advanceTimersByTimeAsync(1000)
      expect(seen[seen.length - 1]).toEqual({ updated_at: fresh, live: true, failed: 0 })
      // A host that draws the header again gets the status again.
      const shown = seen.length
      const board = hoisted.props as Ref<ComponentProps>
      board.value = { ...board.value, hostHeader: false }
      await vi.advanceTimersByTimeAsync(1000)
      board.value = { ...board.value, hostHeader: true }
      await vi.advanceTimersByTimeAsync(1000)
      expect(seen).toHaveLength(shown + 1)
      wrapper.unmount()
      const end = seen.length
      await vi.advanceTimersByTimeAsync(5000)
      expect(seen).toHaveLength(end)
    }
    finally {
      vi.useRealTimers()
      document.removeEventListener('dashboard-status', listen)
    }
  })

  it('sends no status event when the board draws its own header', async () => {
    const listen = vi.fn()
    document.addEventListener('dashboard-status', listen)
    const wrapper = mountBoard(pageProps())
    await settle()
    document.removeEventListener('dashboard-status', listen)
    expect(listen).not.toHaveBeenCalled()
    wrapper.unmount()
  })

  it('counts a tile that sends no data_as_of by its computed_at in the report line', async () => {
    const props = pageProps()
    props.footer = 'report'
    const wrapper = mountBoard(props)
    await settle()
    const old = new Date(Date.now() - 2 * 60_000 - 30_000).toISOString()
    await send(wrapper, 'a', { computed_at: old })
    await send(wrapper, 'b', { computed_at: new Date(Date.now() - 30_000).toISOString(), data_as_of: new Date(Date.now() - 30_000).toISOString(), data_as_of_basis: 'fetched' })
    expect(wrapper.get('[data-report-updated]').text()).toBe('Updated 2 min ago')
    wrapper.unmount()
  })
})
