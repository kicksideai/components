// SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
// @vitest-environment happy-dom
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import { ref } from 'vue'
import type { Ref } from 'vue'
import { flushPromises, mount } from '@vue/test-utils'
import type { VueWrapper } from '@vue/test-utils'

const host = vi.hoisted(() => ({ props: null as unknown, answers: {} as Record<string, unknown>, events: [] as Record<string, unknown>[] }))
vi.mock('@wippy-fe/webcomponent-vue', () => ({
  useProps: () => host.props,
  useEvents: () => (name: string, detail: Record<string, unknown>) => { if (name === 'render-state') host.events.push(detail) },
}))
vi.mock('@wippy-fe/proxy', () => ({
  // The tile adds the arguments as a query string. A source without an answer never ends.
  api: { get: (url: string) => {
    const data = host.answers[url.split('?')[0] ?? '']
    return data === undefined ? new Promise(() => {}) : Promise.resolve({ status: 200, data })
  } },
  on: () => () => {},
  loadByTagName: () => Promise.resolve(),
}))
const { default: Kpi } = await import('./dash-kpi.vue')
const ready = (data: unknown) => ({ state: 'ready', data })
const failed = { state: 'failed', error: { code: 'source_error', message: 'The source is down.' } }
const line = (values: Array<number | null>) => ready({ fields: [{ name: 'month', type: 'string' }, { name: 'revenue', type: 'number' }], rows: values.map((value, i) => [`2026-0${i + 1}`, value]) })
let wrapper: VueWrapper | undefined

async function render(trend: unknown, options: Record<string, unknown> = {}) {
  host.answers = { '/main': ready({ value: 2900000 }), ...(trend === undefined ? {} : { '/trend': trend }) }
  // The trend comes with the second configuration: Vitest gives the mock to one of two dynamic imports at the same time.
  const main = { url: '/main', args: {} }
  const props = ref<Record<string, unknown>>({ 'tile-id': 'revenue', 'request-id': 'r1', 'data-sources': { main }, 'options': { label: 'Revenue', format: 'compact', currency: 'USD', ...options }, 'fields': {} })
  host.props = props
  wrapper = mount(Kpi)
  await flushPromises()
  props.value = { ...props.value, 'data-sources': { main, trend: { url: '/trend', args: {} } }, 'request-id': 'r2' }
  await flushPromises()
  return wrapper
}
const last = () => host.events[host.events.length - 1]

beforeEach(() => { host.events.length = 0 })
afterEach(() => wrapper?.unmount())

describe('the trend input of a number card', () => {
  it('draws a small line below the value, with its last point and a text for a screen reader', async () => {
    const card = await render(line([3300000, 2500000, 2900000]))
    const trend = card.get('[part="trend"]')
    expect(trend.attributes()).toMatchObject({ 'role': 'img', 'aria-label': 'Trend of 3 months, from $3.3M to $2.9M' })
    expect(trend.find('.dash-kpi__trend-point').exists()).toBe(true)
    expect(card.get('.dash-kpi__value').text()).toBe('$2.9M')
    expect(last()).not.toHaveProperty('missing_inputs')
  })

  it('says what the line shows, and where it starts and ends', async () => {
    const texts = (card: VueWrapper) => ({ label: card.get('[part="trend-label"]').text(), ends: card.get('[part="trend-range"]').findAll('span').map(end => end.text()) })
    expect(texts(await render(line([3300000, 2500000, 2900000]), { trend_label: 'Revenue per month, this year' }))).toEqual({ label: 'Revenue per month, this year', ends: ['Jan 2026', 'Mar 2026'] })
    const named = { fields: [{ name: 'day', type: 'date' }, { name: 'net_revenue', type: 'number' }], rows: [['2025-12-01', 1], ['2025-12-02', 2]] }
    expect(texts(await render(ready(named)))).toEqual({ label: 'Net revenue', ends: ['Dec 1', 'Dec 2'] })
  })

  it('keeps the number, and the room of the line, while the trend is slow', async () => {
    const card = await render(undefined)
    expect(card.get('.dash-kpi__value').text()).toBe('$2.9M')
    expect(card.find('.dash-kpi__trend').exists()).toBe(true)
    expect(card.find('[role="img"]').exists()).toBe(false)
    expect(last()).toMatchObject({ status: 'ready' })
  })

  it.each([['failed', failed], ['of another shape', ready({ value: 1 })]])('keeps the number and draws no line for a trend that is %s', async (_name, answer) => {
    const card = await render(answer)
    expect(card.get('.dash-kpi__value').text()).toBe('$2.9M')
    expect(card.find('.dash-kpi__trend').exists()).toBe(false)
    expect(last()).toMatchObject({ status: 'ready', completeness: 'partial', missing_inputs: ['trend'] })
  })

  it('draws no line for fewer than two readings', async () => {
    const card = await render(line([1, null]))
    expect(card.find('.dash-kpi__trend').exists()).toBe(false)
    expect(last()).not.toHaveProperty('missing_inputs')
  })

  it('follows new data', async () => {
    const card = await render(line([1, 2]))
    host.answers['/trend'] = line([1, 2, 5])
    const props = host.props as Ref<Record<string, unknown>>
    props.value = { ...props.value, 'data-sources': { main: { url: '/main', args: {} }, trend: { url: '/trend', args: {}, refresh: 1 } }, 'request-id': 'r3' }
    await flushPromises()
    expect(card.get('[part="trend"]').attributes('aria-label')).toBe('Trend of 3 months, from $1 to $5')
  })

  it('draws the end of the line open while its last period is not over', async () => {
    vi.useFakeTimers({ now: new Date('2026-12-15T12:00:00Z'), toFake: ['Date'] })
    try {
      const months = ready({ fields: [{ name: 'month', type: 'string' }, { name: 'v', type: 'number' }], rows: [['2026-10', 5], ['2026-11', 8], ['2026-12', 3]] })
      const w = await render(months)
      // No line goes to the open point. Its text is the last label below the line, and nothing stands in the plot.
      expect(w.get('.dash-kpi__trend-line').attributes('d')).not.toContain('100,')
      expect(w.findAll('[part="trend-range"] span').map(item => item.text())).toEqual(['Oct 2026', 'Dec so far'])
      expect(w.get('[part="trend-range"] [part="open-period"]').text()).toBe('Dec so far')
      expect(w.get('.dash-kpi__trend').text()).toBe('')
      expect(w.get('.dash-kpi__trend-point').classes()).toContain('dash-kpi__trend-point--open')
      expect(w.get('.dash-kpi__trend').attributes('aria-label')).toContain('Dec so far')
      const closed = await render(months, { open_period: false })
      expect(closed.find('[part="open-period"]').exists()).toBe(false)
      expect(closed.get('.dash-kpi__trend-line').attributes('d')).toContain('100,')
      expect(closed.findAll('[part="trend-range"] span').map(item => item.text())).toEqual(['Oct 2026', 'Dec 2026'])
    }
    finally { vi.useRealTimers() }
  })
})
