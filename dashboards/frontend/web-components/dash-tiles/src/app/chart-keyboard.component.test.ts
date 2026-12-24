// SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
// @vitest-environment happy-dom
import { beforeEach, describe, expect, it, vi } from 'vitest'
import { nextTick, ref } from 'vue'
import type { Ref } from 'vue'
import { flushPromises, mount } from '@vue/test-utils'
import PrimeVue from 'primevue/config'

const host = vi.hoisted(() => ({
  props: null as unknown,
  events: [] as Array<{ name: string, detail: Record<string, unknown> }>,
  data: null as unknown,
}))
vi.mock('@wippy-fe/webcomponent-vue', () => ({
  useProps: () => host.props,
  useEvents: () => (name: string, detail: Record<string, unknown>) => host.events.push({ name, detail }),
}))
vi.mock('@wippy-fe/proxy', () => ({
  api: { get: async () => ({ status: 200, data: { state: 'ready', data: host.data } }), post: vi.fn() },
  on: () => () => {},
  loadByTagName: async () => {},
}))
vi.mock('../use-theme-colors', () => ({
  useThemeColors: () => ref({ text: 'text', muted: 'muted', grid: 'grid', surface: 'surface', palette: ['purple'], fills: ['purple'] }),
}))
const { default: DashChart } = await import('./dash-chart.vue')
const { default: DashECharts } = await import('./dash-echarts.vue')
const decimal = '12345678901234567890.123456789'
const selections = () => host.events.filter(event => event.name === 'tile-event').map(event => event.detail)
const selection = (offset = 1) => selections()[selections().length - offset]

beforeEach(() => {
  host.events.length = 0
  host.data = {
    fields: [{ name: 'day', type: 'date' }, { name: 'amount', type: 'decimal' }, { name: 'calls', type: 'number' }],
    rows: [['2026-11-01', decimal, 0], ['2026-11-03', '4.00', null]],
  }
})

describe.each([
  { name: 'Chart.js', component: DashChart, plot: 'wippy-chartjs' },
  { name: 'ECharts', component: DashECharts, plot: 'wippy-echarts' },
])('$name keyboard selection', ({ component, plot }) => {
  async function render(bindings?: unknown, camel = false) {
    host.props = ref({
      tileId: 'plot', requestId: 'r1:plot',
      dataSources: { main: { url: '/points/main', args: {} } },
      fields: { x: 'day', y: ['amount', 'calls'] }, options: { kind: 'bar', label: 'Usage' },
      [camel ? 'eventBindings' : 'event-bindings']: bindings,
    })
    const wrapper = mount(component, { attachTo: document.body, global: { plugins: [[PrimeVue, { unstyled: true }]] } })
    await flushPromises()
    if (wrapper.find('wippy-echarts').exists())
      wrapper.get('wippy-echarts').element.dispatchEvent(new CustomEvent('chart-rendered'))
    await flushPromises()
    return wrapper
  }

  it.each([undefined, {}, { select: true }, { select: false }, { select: 'true' }, { select: [] }, { select: [1] }, { other: ['x'] }, []])('keeps unwired data text only (%j)', async (bindings) => {
    const wrapper = await render(bindings)
    expect(wrapper.findAll('table button')).toHaveLength(0)
    expect(wrapper.findAll('tbody tr')).toHaveLength(2)
    expect(wrapper.get('td span').text().replace(/[^\d]/g, '')).toBe(decimal.replace('.', ''))
    wrapper.unmount()
  })

  it.each([false, true])('emits the same exact selection as a click, including zero (camel props %j)', async (camel) => {
    const wrapper = await render({ select: ['x', 'series'] }, camel)
    const buttons = wrapper.findAll('table button')
    expect(buttons).toHaveLength(3) // Null gaps have no chart element and no action.
    expect(buttons.map(button => button.text())).toEqual([
      'Filter by 2026-11-01, amount', 'Filter by 2026-11-01, calls', 'Filter by 2026-11-03, amount',
    ])
    for (const [label, series, value, dataIndex, datasetIndex] of [
      ['2026-11-01', 'amount', decimal, 0, 0],
      ['2026-11-01', 'calls', 0, 0, 1],
      ['2026-11-03', 'amount', '4.00', 1, 0],
    ] as const) {
      wrapper.get(plot).element.dispatchEvent(new CustomEvent('chart-click', {
        detail: { label, datasetLabel: series, value: Number(value), dataIndex, datasetIndex },
      }))
      const click = selection()
      await wrapper.get(`tbody tr:nth-child(${dataIndex + 1}) td:nth-of-type(${datasetIndex + 1}) button`).trigger('click')
      expect(selection()).toEqual(click)
      expect(click).toEqual({ request_id: 'r1:plot', name: 'select', detail: { x: label, series, value } })
    }
    wrapper.unmount()
  })

  it('returns focus to the chart on Escape and keeps buttons in native tab order', async () => {
    const wrapper = await render({ select: ['series'] })
    const buttons = wrapper.findAll<HTMLButtonElement>('table button')
    const first = wrapper.get<HTMLButtonElement>('table button')
    const second = wrapper.get<HTMLButtonElement>('thead th:nth-child(3) button')
    expect(buttons.every(button => button.element.tabIndex === 0)).toBe(true)
    first.element.focus()
    await nextTick()
    expect(document.activeElement).toBe(first.element)
    second.element.focus()
    await nextTick()
    expect(document.activeElement).toBe(second.element)
    await second.trigger('keydown', { key: 'Escape' })
    expect(document.activeElement).toBe(wrapper.get('figure').element)
    first.element.focus()
    await nextTick()
    first.element.blur()
    await nextTick()
    expect(document.activeElement).not.toBe(first.element)
    wrapper.unmount()
  })

  it('names a single-series action by x and preserves its series in the event', async () => {
    const wrapper = await render({ select: ['x'] })
    const props = host.props as Ref<Record<string, unknown>>
    props.value = { ...props.value, fields: { x: 'day', y: ['amount'] }, requestId: 'r2:plot' }
    await flushPromises()
    const button = wrapper.get('table button')
    expect(button.text()).toBe('Filter by 2026-11-01')
    await button.trigger('click')
    expect(selection()?.detail).toEqual({ x: '2026-11-01', series: 'amount', value: decimal })
    wrapper.unmount()
  })

  it('uses the series key in the payload and responds to binding removal', async () => {
    host.data = {
      fields: [{ name: 'day', type: 'date' }, { name: 'amount', type: 'decimal' }, { name: 'model', type: 'string' }],
      rows: [['2026-11-01', decimal, 'Model A'], ['2026-11-01', '2.50', 'Model B']],
    }
    const wrapper = await render({ select: ['series'] })
    const props = host.props as Ref<Record<string, unknown>>
    props.value = { ...props.value, fields: { x: 'day', y: ['amount'], series: 'model' }, requestId: 'r2:plot' }
    await flushPromises()
    const button = wrapper.get('thead th:nth-child(3) button')
    expect(button.text()).toBe('Filter by Model B')
    wrapper.get(plot).element.dispatchEvent(new CustomEvent('chart-click', {
      detail: { label: '2026-11-01', datasetLabel: 'Model B', value: 2.5, dataIndex: 0, datasetIndex: 1 },
    }))
    await button.trigger('click')
    expect(selection()).toEqual(selection(2))
    expect(selection()?.detail).toEqual({ x: '2026-11-01', series: 'Model B', value: '2.50' })
    props.value = { ...props.value, 'event-bindings': {} }
    await nextTick()
    expect(wrapper.findAll('table button')).toHaveLength(0)
    wrapper.unmount()
  })

  it.each([
    { fields: ['series'], selector: 'thead th button', labels: ['amount', 'calls'], points: [[0, 0], [1, 1]] },
    { fields: ['x'], selector: 'tbody th button', labels: ['2026-11-01', '2026-11-03'], points: [[0, 0], [1, 0]] },
  ])('groups $fields actions using the first observed exact cell', async ({ fields, selector, labels, points }) => {
    host.data = {
      fields: [{ name: 'day', type: 'date' }, { name: 'amount', type: 'decimal' }, { name: 'calls', type: 'number' }],
      rows: [['2026-11-01', decimal, null], ['2026-11-03', '4.00', 0], ['2026-11-04', null, null]],
    }
    const wrapper = await render({ select: fields })
    const buttons = wrapper.findAll(selector)
    expect(buttons.map(button => button.text())).toEqual(labels.map(label => `Filter by ${label}`))
    expect(wrapper.findAll('table button')).toHaveLength(2)
    for (const [index, [dataIndex, datasetIndex]] of points.entries()) {
      const label = ['2026-11-01', '2026-11-03'][dataIndex]
      const series = ['amount', 'calls'][datasetIndex]
      const value = datasetIndex === 1 ? 0 : dataIndex === 0 ? decimal : '4.00'
      wrapper.get(plot).element.dispatchEvent(new CustomEvent('chart-click', {
        detail: { label, datasetLabel: series, value: Number(value), dataIndex, datasetIndex },
      }))
      const click = selection()
      const button = buttons[index]
      if (!button)
        throw new Error(`Missing keyboard filter button ${index}`)
      await button.trigger('click')
      expect(selection()).toEqual(click)
      expect(selection()?.detail).toEqual({ x: label, series, value })
    }
    const props = host.props as Ref<Record<string, unknown>>
    props.value = { ...props.value, eventBindings: { select: fields[0] === 'x' ? ['series'] : ['x'] } }
    await nextTick()
    expect(wrapper.findAll(fields[0] === 'x' ? 'thead button' : 'tbody th button')).toHaveLength(2)
    wrapper.unmount()
  })
})
