// SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
// @vitest-environment happy-dom
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import { nextTick, ref } from 'vue'
import { flushPromises, mount } from '@vue/test-utils'
import type { VueWrapper } from '@vue/test-utils'

// The scroll cue of the table tile. happy-dom has no layout, so each test gives the scroll box its sizes and
// calls the resize observer by hand. The Chromium check of the same cue is in the dashboard-layout package
// (scroll-cue.browser.test.ts).

const host = vi.hoisted(() => ({ props: null as unknown, data: null as unknown }))
vi.mock('@wippy-fe/webcomponent-vue', () => ({
  useProps: () => host.props,
  useEvents: () => () => {},
}))
vi.mock('@wippy-fe/proxy', () => ({
  api: { get: () => Promise.resolve({ status: 200, data: { state: 'ready', data: host.data } }) },
  on: () => () => {},
  loadByTagName: () => Promise.resolve(),
}))
const { default: Table } = await import('./dash-table.vue')

const observers: Array<() => void> = []
const wrappers: VueWrapper[] = []

beforeEach(() => {
  observers.length = 0
  vi.stubGlobal('ResizeObserver', class {
    constructor(callback: () => void) { observers.push(callback) }
    observe() {}
    disconnect() {}
  })
})
afterEach(() => {
  wrappers.splice(0).forEach(w => w.unmount())
  vi.unstubAllGlobals()
})

const frame = {
  schema: 'kickside.dashboard_frame',
  fields: [{ name: 'model', type: 'string' }, { name: 'calls', type: 'number' }],
  rows: Array.from({ length: 8 }, (_, i) => [`model-${i}`, i]),
}

interface Box { scrollHeight: number, clientHeight: number, scrollWidth: number, clientWidth: number, scrollTop: number, scrollLeft: number }

async function render(options = {}, data: unknown = frame) {
  host.data = data
  host.props = ref({ 'tile-id': 'usage', 'request-id': 'r1', 'data-sources': { main: { url: '/point', args: {} } }, 'options': { label: 'Usage', ...options }, 'fields': {} })
  const wrapper = mount(Table, { attachTo: document.body })
  wrappers.push(wrapper)
  await flushPromises()
  return wrapper
}

/** Gives the scroll box its measured sizes, runs the observer, and waits for the redraw. */
async function measure(wrapper: VueWrapper, box: Partial<Box>) {
  const sizes: Box = { scrollHeight: 252, clientHeight: 252, scrollWidth: 346, clientWidth: 346, scrollTop: 0, scrollLeft: 0, ...box }
  const viewport = wrapper.get('.dash-table').element
  for (const [name, value] of Object.entries(sizes))
    Object.defineProperty(viewport, name, { value, configurable: true, writable: true })
  observers.forEach(callback => callback())
  await nextTick()
}

const cues = (wrapper: VueWrapper) => wrapper.findAll('[data-table-scroll-cue]')

it('draws a quiet dash for an empty cell, and tells a screen reader that it is not set', async () => {
  const w = await render({}, { fields: [{ name: 'region', type: 'string' }, { name: 'states', type: 'string' }, { name: 'calls', type: 'number' }], rows: [[null, null, null]] })
  const cells = w.findAll('td[data-missing]')
  expect(cells.map(cell => cell.text())).toEqual(['No region', '–Not set', '–Not set'])
  expect(cells[1]!.get('[aria-hidden="true"]').text()).toBe('–')
  expect(cells[1]!.get('.dash-sr-only').text()).toBe('Not set')
})

describe('table scroll cue', () => {
  it('shows no cue when every row fits', async () => {
    const w = await render()
    await measure(w, { scrollHeight: 252, clientHeight: 252 })
    expect(cues(w)).toHaveLength(0)
    expect(w.get('.dash-table').attributes('data-table-scroll')).toBeUndefined()
  })

  it('shows one cue when rows are out of sight, at any width', async () => {
    for (const width of [1440, 390]) {
      const w = await render()
      // usage-by-model: a 252 px scroll box with 379 px of content.
      await measure(w, { scrollHeight: 379, clientHeight: 252, clientWidth: width - 44, scrollWidth: width - 44 })
      expect(cues(w), `${width} px`).toHaveLength(1)
      expect(cues(w)[0].text()).toBe('Scroll to see more rows')
      expect(cues(w)[0].classes()).not.toContain('dash-table__scroll-cue--idle')
      // It stands at the lower edge of the table, where the rows go on.
      expect(w.get('.dash-table').element.nextElementSibling).toBe(cues(w)[0].element)
      expect(w.get('.dash-table').attributes('data-table-scroll')).toBe('')
    }
  })

  it('does not count a pixel of rounding as hidden rows', async () => {
    const w = await render()
    await measure(w, { scrollHeight: 253, clientHeight: 252 })
    expect(cues(w)).toHaveLength(0)
  })

  it('keeps the sideways cue for a wide table', async () => {
    const w = await render()
    await measure(w, { scrollWidth: 526, clientWidth: 346 })
    expect(cues(w)).toHaveLength(1)
    expect(cues(w)[0].text()).toBe('Scroll horizontally to see all columns')
    expect(w.get('.dash-table').attributes('data-table-scroll')).toBeUndefined()
  })

  it('shows no sideways cue while 8 px or less of a column is out of sight', async () => {
    const w = await render()
    await measure(w, { scrollWidth: 354, clientWidth: 346 })
    expect(cues(w)).toHaveLength(0)
    expect(w.get('.dash-table').attributes('data-table-horizontal-scroll')).toBeUndefined()
    await measure(w, { scrollWidth: 355, clientWidth: 346 })
    expect(cues(w)[0].text()).toBe('Scroll horizontally to see all columns')
    expect(w.get('.dash-table').attributes('data-table-horizontal-scroll')).toBe('')
  })

  it('moves the columns together when a few pixels are missing, and only then', async () => {
    const tight = (w: VueWrapper) => w.get('.dash-table__grid').classes().includes('dash-table__grid--tight')
    const w = await render()
    await measure(w, { scrollWidth: 346, clientWidth: 346 })
    expect(tight(w)).toBe(false)
    await measure(w, { scrollWidth: 360, clientWidth: 346 })
    expect(tight(w)).toBe(true)
    // The table fits now. It stays so at this width, or the columns would move without an end.
    await measure(w, { scrollWidth: 346, clientWidth: 346 })
    expect(tight(w)).toBe(true)
    await measure(w, { scrollWidth: 420, clientWidth: 420 })
    expect(tight(w)).toBe(false)
    const far = await render()
    await measure(far, { scrollWidth: 526, clientWidth: 346 })
    expect(tight(far)).toBe(false)
  })

  it('names both directions in one cue, hidden from a screen reader and linked to the scroll region', async () => {
    const w = await render()
    await measure(w, { scrollHeight: 379, clientHeight: 252, scrollWidth: 526, clientWidth: 346 })
    expect(cues(w)).toHaveLength(1)
    expect(cues(w)[0].text()).toBe('Scroll to see more rows and columns')
    // The paragraph is not read in the page flow. The region that a viewer tabs into carries it as its description.
    expect(cues(w)[0].attributes('aria-hidden')).toBe('true')
    expect(cues(w)[0].attributes('id')).toBeTruthy()
    expect(w.get('.dash-table').attributes('aria-describedby')).toBe(cues(w)[0].attributes('id'))
  })

  it('describes no region when nothing is out of sight', async () => {
    const w = await render()
    await measure(w, {})
    expect(w.get('.dash-table').attributes('aria-describedby')).toBeUndefined()
  })

  const scrollTo = async (w: VueWrapper, top: number, left: number) => {
    const element = w.get('.dash-table').element
    Object.defineProperty(element, 'scrollTop', { value: top, configurable: true, writable: true })
    Object.defineProperty(element, 'scrollLeft', { value: left, configurable: true, writable: true })
    element.dispatchEvent(new Event('scroll'))
    await nextTick()
  }
  const idle = (w: VueWrapper) => cues(w)[0].classes().includes('dash-table__scroll-cue--idle')

  it('hides the cue, and keeps its room, at the last row of a table that scrolls down only', async () => {
    const w = await render()
    await measure(w, { scrollHeight: 379, clientHeight: 252 })
    expect(idle(w)).toBe(false)
    await scrollTo(w, 127, 0)
    expect(cues(w)).toHaveLength(1)
    expect(idle(w)).toBe(true)
    expect(w.get('.dash-table').attributes('aria-describedby')).toBeUndefined()
    // The viewer scrolls back up, and the cue returns.
    await scrollTo(w, 10, 0)
    expect(idle(w)).toBe(false)
  })

  it('hides the cue at the last column of a table that scrolls sideways only', async () => {
    const w = await render()
    await measure(w, { scrollWidth: 526, clientWidth: 346 })
    expect(cues(w)[0].text()).toBe('Scroll horizontally to see all columns')
    expect(idle(w)).toBe(false)
    await scrollTo(w, 0, 180)
    expect(idle(w)).toBe(true)
    await scrollTo(w, 0, 100)
    expect(idle(w)).toBe(false)
  })

  it('names what is left when a table scrolls both ways', async () => {
    const w = await render()
    await measure(w, { scrollHeight: 379, clientHeight: 252, scrollWidth: 526, clientWidth: 346 })
    expect(cues(w)[0].text()).toBe('Scroll to see more rows and columns')
    // At the last row, the columns are still out of sight.
    await scrollTo(w, 127, 0)
    expect(cues(w)[0].text()).toBe('Scroll horizontally to see all columns')
    expect(idle(w)).toBe(false)
    // At the last column, the rows are still out of sight.
    await scrollTo(w, 0, 180)
    expect(cues(w)[0].text()).toBe('Scroll to see more rows')
    expect(idle(w)).toBe(false)
    // At the bottom right corner, the cue is idle.
    await scrollTo(w, 127, 180)
    expect(idle(w)).toBe(true)
  })

  it('removes the cue when the box grows to hold every row', async () => {
    const w = await render()
    await measure(w, { scrollHeight: 379, clientHeight: 252 })
    expect(cues(w)).toHaveLength(1)
    await measure(w, { scrollHeight: 379, clientHeight: 379 })
    expect(cues(w)).toHaveLength(0)
  })

  it('does not count the height of the cue as hidden rows, also when columns still overflow', async () => {
    const w = await render()
    await measure(w, { scrollHeight: 379, clientHeight: 252, scrollWidth: 526, clientWidth: 346 })
    expect(w.get('.dash-table').attributes('data-table-scroll')).toBe('')
    // The tile is resized. The cue (22 px) now takes the room that the last rows need: 250 px of rows in a box of
    // 230 px beside a cue of 22 px. The rows fit when the cue gives its room back, so they are not hidden.
    Object.defineProperty(cues(w)[0].element, 'offsetHeight', { value: 22, configurable: true })
    await measure(w, { scrollHeight: 250, clientHeight: 230, scrollWidth: 526, clientWidth: 346 })
    expect(w.get('.dash-table').attributes('data-table-scroll')).toBeUndefined()
    expect(cues(w)).toHaveLength(1)
    expect(cues(w)[0].text()).toBe('Scroll horizontally to see all columns')
    // Rows that need more than the cue gives back are still hidden.
    await measure(w, { scrollHeight: 300, clientHeight: 230, scrollWidth: 526, clientWidth: 346 })
    expect(w.get('.dash-table').attributes('data-table-scroll')).toBe('')
    expect(cues(w)[0].text()).toBe('Scroll to see more rows and columns')
  })

  it('keeps the same answer for the rows with or without a cue that sits there for the columns', async () => {
    const w = await render()
    await measure(w, { scrollHeight: 252, clientHeight: 252, scrollWidth: 526, clientWidth: 346 })
    expect(w.get('.dash-table').attributes('data-table-scroll')).toBeUndefined()
    Object.defineProperty(cues(w)[0].element, 'offsetHeight', { value: 22, configurable: true })
    // The cue now holds 22 px, and the box is 230 px for the same 252 px of rows.
    await measure(w, { scrollHeight: 252, clientHeight: 230, scrollWidth: 526, clientWidth: 346 })
    expect(w.get('.dash-table').attributes('data-table-scroll')).toBeUndefined()
  })
})

describe('a table on a phone', () => {
  const wide = {
    schema: 'kickside.dashboard_frame',
    fields: ['product', 'units', 'revenue', 'share', 'growth'].map((name, i) => ({ name, type: i ? 'number' : 'string' })),
    rows: [['Lamp', 12, 440, 33, 5], ['Chair', 9, 310, 23, 2]],
  }
  const heads = (w: VueWrapper) => w.findAll('th').map(th => th.text())
  const options = { narrow_columns: ['product', 'revenue', 'missing'] }

  it('shows the narrow columns first, and a button opens and closes the others', async () => {
    const w = await render(options, wide)
    await measure(w, {})
    expect(heads(w)).toEqual(['Product', 'Revenue'])
    expect(w.findAll('tbody tr')[0].findAll('td').map(td => td.text())).toEqual(['Lamp', '440'])
    const button = w.get('.dash-table__more')
    expect(button.text()).toBe('Show 3 more columns')
    expect(button.attributes('aria-expanded')).toBe('false')
    await button.trigger('click')
    expect(heads(w)).toHaveLength(5)
    expect(button.text()).toBe('Show fewer columns')
    await button.trigger('click')
    expect(heads(w)).toEqual(['Product', 'Revenue'])
  })

  it('shows every column, and no button, when the tile is wide enough, without the option, or when the option leaves none out', async () => {
    const w = await render(options, wide)
    await measure(w, { clientWidth: 700, scrollWidth: 700 })
    expect(heads(w)).toHaveLength(5)
    expect(w.find('.dash-table__more').exists()).toBe(false)
    for (const given of [{}, { narrow_columns: wide.fields.map(f => f.name) }, { narrow_columns: ['missing'] }]) {
      const other = await render(given, wide)
      await measure(other, {})
      expect(heads(other)).toHaveLength(5)
      expect(other.find('.dash-table__more').exists()).toBe(false)
    }
  })
})
