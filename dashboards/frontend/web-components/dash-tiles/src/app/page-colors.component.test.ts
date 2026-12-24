// SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
// @vitest-environment happy-dom
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import { ref } from 'vue'
import { flushPromises, mount } from '@vue/test-utils'
import type { VueWrapper } from '@vue/test-utils'

// A name from the data has one colour on a page, in dash-chart and in dash-echarts, in the bars, the slices and the legend.
// The probes of the theme answer `S1` to `S8`, so a colour tells its slot.

const mocks = vi.hoisted(() => ({
  props: null as unknown,
  /** The answer for each data URL. A promise holds the answer back until the test resolves it. */
  answers: {} as Record<string, unknown>,
}))
vi.mock('@wippy-fe/webcomponent-vue', () => ({
  useProps: () => mocks.props,
  useEvents: () => () => {},
}))
vi.mock('@wippy-fe/proxy', () => ({
  api: { get: async (url: string) => ({ status: 200, data: { state: 'ready', data: await mocks.answers[url.split('?')[0] ?? ''] } }) },
  on: () => () => {},
  loadByTagName: () => Promise.resolve(),
}))

const { default: DashChart } = await import('./dash-chart.vue')
const { default: DashECharts } = await import('./dash-echarts.vue')


beforeEach(() => {
  mocks.answers = {}
  vi.stubGlobal('matchMedia', () => ({ addEventListener: () => {}, removeEventListener: () => {} }))
  vi.spyOn(window, 'getComputedStyle').mockImplementation((element) => {
    const probe = element as HTMLElement
    const slot = /dash-probe--series-(\d+)/.exec(probe.className)?.[1]
    const tone = probe.dataset.tone
    const color = slot ? `S${slot}` : tone ? `tone-${tone}` : 'rgb(20, 20, 20)'
    return { color, fontFamily: 'Figtree, sans-serif', backgroundColor: `fill-${color}` } as CSSStyleDeclaration
  })
})
afterEach(() => {
  vi.restoreAllMocks()
  vi.unstubAllGlobals()
  document.body.replaceChildren()
})

const settle = async () => {
  await flushPromises()
  await new Promise(resolve => setTimeout(resolve, 10))
  await flushPromises()
}

/** Rows of a bar chart: two months, one row for each name, in the order of `names`. */
const barRows = (names: string[]) => ({
  fields: [{ name: 'month', type: 'string' }, { name: 'amount', type: 'number' }, { name: 'type', type: 'string' }],
  rows: ['Jul', 'Aug'].flatMap(month => names.map((name, i) => [month, 10 + i, name])),
})
const barFields = { x: 'month', y: ['amount'], series: 'type' }
/** Rows of a ring: one row for each name. */
const ringRows = (names: string[]) => ({
  fields: [{ name: 'type', type: 'string' }, { name: 'amount', type: 'number' }],
  rows: names.map((name, i) => [name, 10 + i]),
})
const ringFields = { x: 'type', y: ['amount'] }

interface Place { id: string, parent: Node, target: HTMLElement }

/** A tile slot: a host element with a shadow root of its own, as the board makes it. */
function slot(id: string, parent: Node = document.body): Place {
  const host = document.createElement('div')
  parent.appendChild(host)
  const target = document.createElement('div')
  host.attachShadow({ mode: 'open' }).append(target)
  return { id, parent, target }
}
/** A board with a shadow root of its own. */
function board(): ShadowRoot {
  const host = document.createElement('section')
  document.body.appendChild(host)
  return host.attachShadow({ mode: 'open' })
}

interface Spec {
  place: Place
  tile?: 'chart' | 'echarts'
  kind?: string
  options?: Record<string, unknown>
  names?: string[]
  fields?: Record<string, unknown>
  data?: unknown
  /** An answer that arrives later: the data stays back until the promise is settled. */
  hold?: Promise<unknown>
}

interface Tile { spec: Spec, wrapper: VueWrapper, url: string, props: { value: Record<string, unknown> } }

let urls = 0
/** Mounts a tile. The tiles of one page start one after the other: a tile that starts in the same tick as another one misses its first read in this mock. */
async function show(spec: Spec): Promise<Tile> {
  const tile = spec.tile ?? 'chart'
  const kind = spec.kind ?? 'bar'
  const ring = kind === 'doughnut' || kind === 'pie'
  const url = `/point/${spec.place.id}-${urls++}`
  mocks.answers[url] = spec.hold ?? spec.data ?? (ring ? ringRows(spec.names ?? []) : barRows(spec.names ?? []))
  const props = ref({
    'tile-id': spec.place.id, 'request-id': `r1:${spec.place.id}`, 'options': { kind, label: spec.place.id, ...spec.options },
    'fields': spec.fields ?? (ring ? ringFields : barFields), 'data-sources': { main: { url, args: {} } },
  })
  mocks.props = props
  const wrapper = mount(tile === 'chart' ? DashChart : DashECharts, { attachTo: spec.place.target })
  await settle()
  return { spec, wrapper, url, props }
}

/** The colour of each name, as the plot draws it. */
function plotColors({ spec, wrapper }: Tile): Record<string, string> {
  const echarts = (spec.tile ?? 'chart') === 'echarts'
  const kind = spec.kind ?? 'bar'
  const ring = kind === 'doughnut' || kind === 'pie'
  if (!echarts) {
    const { labels, datasets } = JSON.parse(wrapper.get('wippy-chartjs').attributes('data') ?? '{}')
    if (ring)
      return Object.fromEntries(labels.map((name: string, i: number) => [name, datasets[0].backgroundColor[i]]))
    return Object.fromEntries(datasets.map((d: { label: string, backgroundColor: string, borderColor: string }) => [d.label, kind === 'bar' ? d.backgroundColor : d.borderColor]))
  }
  const palette = JSON.parse(wrapper.get('wippy-echarts').attributes('palette') ?? '[]') as string[]
  if (ring)
    return Object.fromEntries((spec.names ?? []).map((name, i) => [name, palette[i] as string]))
  const series = JSON.parse(wrapper.get('wippy-echarts').attributes('options') ?? '{}').series as Array<{ name: string }>
  return Object.fromEntries(series.map((s, i) => [s.name, palette[i] as string]))
}
/** The colour of each name in the legend. */
function legendColors({ wrapper }: Tile): Record<string, string> {
  return Object.fromEntries(wrapper.findAll('.dash-chart__legend li:not(.dash-chart__open)').map(item => [
    item.findAll('span').slice(-1)[0]?.text() ?? '',
    /--dash-legend-color: ([^;]+);/.exec(item.get('.dash-chart__swatch').attributes('style') ?? '')?.[1] ?? '',
  ]))
}
/** The names that the chart draws with the slot, by the check of the plot and the legend together. */
function colors(tile: Tile): Record<string, string> {
  const plot = plotColors(tile)
  const legend = legendColors(tile)
  for (const [name, color] of Object.entries(legend))
    expect(plot[name], `legend and plot agree on ${name}`).toBe(color)
  return plot
}

const only = <T extends Record<string, string>>(slots: T, names: string[]) => Object.fromEntries(names.map(name => [name, slots[name]]))

const all = (...tiles: Tile[]) => tiles.forEach(tile => tile.wrapper.unmount())

describe('one colour for a name on a page', () => {
  it.each([['chart', 'chart'], ['echarts', 'echarts'], ['chart', 'echarts'], ['echarts', 'chart']] as const)('gives Food and Hotel the same colour in the bars and in the ring of the three rows of a page (%s bars, %s rings)', async (barTile, ringTile) => {
    // The bars of the second and third row list Hotel before Food. The rings list Food first.
    const bars = [['Flight', 'Food', 'Hotel', 'Taxi'], ['Flight', 'Hotel', 'Food', 'Taxi'], ['Flight', 'Hotel', 'Food', 'Taxi']]
    const tiles: Tile[] = []
    for (const [i, names] of bars.entries()) {
      tiles.push(await show({ place: slot(`bars-${i}`), tile: barTile, names }))
      tiles.push(await show({ place: slot(`ring-${i}`), tile: ringTile, kind: 'doughnut', names: ['Flight', 'Food', 'Hotel', 'Taxi'] }))
    }
    await settle()
    for (const tile of tiles)
      expect(only(colors(tile), ['Flight', 'Food', 'Hotel', 'Taxi']), tile.spec.place.id).toEqual({ Flight: 'S1', Food: 'S2', Hotel: 'S3', Taxi: 'S4' })
    all(...tiles)
  })

  it('gives the same colours whichever chart gets its data first', async () => {
    const a = slot('a')
    const b = slot('b')
    const c = slot('c')
    let release = () => {}
    const held = new Promise<unknown>((resolve) => { release = () => resolve(barRows(['Food', 'Hotel'])) })
    // The first chart on the page answers last.
    const one = await show({ place: a, names: ['Food', 'Hotel'], hold: held })
    const two = await show({ place: b, tile: 'echarts', names: ['Hotel', 'Food', 'Taxi'] })
    const three = await show({ place: c, names: ['Taxi', 'Gym', 'Food'] })
    await settle()
    // Until then the others draw with their own order.
    expect(only(colors(two), ['Hotel', 'Food', 'Taxi'])).toEqual({ Hotel: 'S1', Food: 'S2', Taxi: 'S3' })
    const palette = two.wrapper.get('wippy-echarts')
    let changes = 0
    const observer = new MutationObserver((records) => { changes += records.length })
    observer.observe(palette.element, { attributes: true })
    release()
    await settle()
    // The order of the page now decides, as if the data had come in the order of the page.
    expect(only(colors(one), ['Food', 'Hotel'])).toEqual({ Food: 'S1', Hotel: 'S2' })
    expect(only(colors(two), ['Hotel', 'Food', 'Taxi'])).toEqual({ Hotel: 'S2', Food: 'S1', Taxi: 'S3' })
    expect(only(colors(three), ['Taxi', 'Gym', 'Food'])).toEqual({ Taxi: 'S3', Gym: 'S2', Food: 'S1' })
    // One change of colour, and then rest.
    const once = changes
    expect(once).toBeGreaterThan(0)
    await settle()
    expect(changes).toBe(once)
    observer.disconnect()
    all(one, two, three)

    // The same page with every answer at once gives the same colours.
    document.body.replaceChildren()
    const plain = [
      await show({ place: slot('a'), names: ['Food', 'Hotel'] }),
      await show({ place: slot('b'), tile: 'echarts', names: ['Hotel', 'Food', 'Taxi'] }),
      await show({ place: slot('c'), names: ['Taxi', 'Gym', 'Food'] }),
    ]
    await settle()
    expect(only(colors(plain[1] as Tile), ['Hotel', 'Food', 'Taxi'])).toEqual({ Hotel: 'S2', Food: 'S1', Taxi: 'S3' })
    expect(only(colors(plain[2] as Tile), ['Taxi', 'Gym', 'Food'])).toEqual({ Taxi: 'S3', Gym: 'S2', Food: 'S1' })
    all(...plain)
  })

  it('orders the charts through the hosts of the shadow roots, not the order of mounting', async () => {
    const first = board()
    const second = board()
    // The chart in the second board mounts first, but it stands later in the document.
    const later = await show({ place: slot('later', second), names: ['Taxi', 'Food'] })
    const earlier = await show({ place: slot('earlier', first), tile: 'echarts', names: ['Food', 'Gym', 'Taxi'] })
    await settle()
    expect(only(colors(earlier), ['Food', 'Gym', 'Taxi'])).toEqual({ Food: 'S1', Gym: 'S2', Taxi: 'S3' })
    expect(only(colors(later), ['Taxi', 'Food'])).toEqual({ Taxi: 'S3', Food: 'S1' })
    all(later, earlier)
  })

  it('orders a chart of the light tree before a chart in a shadow root that mounted earlier', async () => {
    const shadowed = await show({ place: slot('shadowed', board()), names: ['Gym', 'Food'] })
    const plain = document.createElement('div')
    document.body.prepend(plain)
    const light = await show({ place: { id: 'light', parent: document.body, target: plain }, names: ['Food', 'Tea'] })
    await settle()
    expect(only(colors(light), ['Food', 'Tea'])).toEqual({ Food: 'S1', Tea: 'S2' })
    expect(only(colors(shadowed), ['Gym', 'Food'])).toEqual({ Gym: 'S2', Food: 'S1' })
    all(light, shadowed)
  })

  it('keeps the slot of a name that a filter hides, and of a name that comes back', async () => {
    const a = await show({ place: slot('a'), names: ['Food', 'Hotel', 'Taxi'] })
    const b = await show({ place: slot('b'), tile: 'echarts', names: ['Taxi', 'Hotel', 'Food'] })
    await settle()
    const before = only(colors(b), ['Taxi', 'Hotel', 'Food'])
    expect(before).toEqual({ Taxi: 'S3', Hotel: 'S2', Food: 'S1' })
    // The filter takes Hotel from the data of both charts.
    for (const tile of [a, b]) {
      mocks.answers[tile.url] = barRows(['Food', 'Taxi'])
      tile.props.value = { ...tile.props.value, 'request-id': `r2:${tile.spec.place.id}` }
    }
    await settle()
    expect(only(colors(a), ['Food', 'Taxi'])).toEqual({ Food: 'S1', Taxi: 'S3' })
    expect(only(colors(b), ['Taxi', 'Food'])).toEqual({ Taxi: 'S3', Food: 'S1' })
    for (const tile of [a, b]) {
      mocks.answers[tile.url] = barRows(['Food', 'Hotel', 'Taxi'])
      tile.props.value = { ...tile.props.value, 'request-id': `r3:${tile.spec.place.id}` }
    }
    await settle()
    expect(only(colors(a), ['Food', 'Hotel', 'Taxi'])).toEqual({ Food: 'S1', Hotel: 'S2', Taxi: 'S3' })
    expect(only(colors(b), ['Taxi', 'Hotel', 'Food'])).toEqual(before)
    all(a, b)
  })

  it('gives up the names of a chart that leaves the page', async () => {
    const a = await show({ place: slot('a'), names: ['Flight', 'Food'] })
    const b = await show({ place: slot('b'), tile: 'echarts', names: ['Food', 'Hotel'] })
    await settle()
    // Food comes from the first chart (slot 2). Hotel takes the lowest slot that Food does not use (slot 1).
    expect(only(colors(b), ['Food', 'Hotel'])).toEqual({ Food: 'S2', Hotel: 'S1' })
    a.wrapper.unmount()
    await settle()
    expect(only(colors(b), ['Food', 'Hotel'])).toEqual({ Food: 'S1', Hotel: 'S2' })
    b.wrapper.unmount()
  })

  it('draws a page with one such chart as before', async () => {
    const one = await show({ place: slot('only'), tile: 'echarts', names: ['Taxi', 'Food', 'Hotel'] })
    await settle()
    expect(only(colors(one), ['Taxi', 'Food', 'Hotel'])).toEqual({ Taxi: 'S1', Food: 'S2', Hotel: 'S3' })
    expect(JSON.parse(one.wrapper.get('wippy-echarts').attributes('palette') ?? '[]')).toEqual(['S1', 'S2', 'S3', 'S4', 'S5', 'S6', 'S7', 'S8'])
    one.wrapper.unmount()
    const ring = await show({ place: slot('ring'), kind: 'doughnut', names: ['Taxi', 'Food', 'Hotel'] })
    await settle()
    expect(only(colors(ring), ['Taxi', 'Food', 'Hotel'])).toEqual({ Taxi: 'S1', Food: 'S2', Hotel: 'S3' })
    ring.wrapper.unmount()
  })

  it('wraps after eight names as before', async () => {
    const names = ['n1', 'n2', 'n3', 'n4', 'n5', 'n6', 'n7', 'n8', 'n9', 'n10']
    const one = await show({ place: slot('many'), names })
    const two = await show({ place: slot('many-too'), tile: 'echarts', names })
    await settle()
    for (const tile of [one, two])
      expect(Object.values(colors(tile))).toEqual(['S1', 'S2', 'S3', 'S4', 'S5', 'S6', 'S7', 'S8', 'S1', 'S2'])
    all(one, two)
  })

  it('leaves a chart with one series alone, and charts of measures', async () => {
    const lead = await show({ place: slot('lead'), names: ['Food', 'Hotel'] })
    // One series: the first slot, whatever the page holds.
    const lone = await show({ place: slot('lone'), names: ['Hotel'] })
    // Several measures: the slots of their places, and no name on the page.
    const measures = await show({
      place: slot('measures'), tile: 'echarts', fields: { x: 'month', y: ['Taxi', 'Hotel', 'Food'] },
      data: { fields: [{ name: 'month', type: 'string' }, ...['Taxi', 'Hotel', 'Food'].map(name => ({ name, type: 'number' }))], rows: [['Jul', 1, 2, 3], ['Aug', 4, 5, 6]] },
    })
    const after = await show({ place: slot('after'), tile: 'echarts', names: ['Taxi', 'Hotel', 'Food'] })
    await settle()
    expect(Object.values(colors(lone))).toEqual(['S1'])
    expect(only(colors(measures), ['Taxi', 'Hotel', 'Food'])).toEqual({ Taxi: 'S1', Hotel: 'S2', Food: 'S3' })
    // The measures took no slot. The later chart follows the first one, and Taxi takes the lowest slot that the others do not use.
    expect(only(colors(after), ['Taxi', 'Hotel', 'Food'])).toEqual({ Taxi: 'S3', Hotel: 'S2', Food: 'S1' })
    all(lead, lone, measures, after)
  })

  it('draws one name in one colour on every chart, and two names of one chart in two colours', async () => {
    const a = await show({ place: slot('a'), names: ['Gym', 'Fuel'] })
    const b = await show({ place: slot('b'), tile: 'echarts', names: ['Tea', 'Gas'] })
    // Tea and Gas stand with Gym only here. Tea must not change its colour between the second and the third chart.
    const c = await show({ place: slot('c'), names: ['Gym', 'Tea', 'Gas'] })
    await settle()
    expect(only(colors(a), ['Gym', 'Fuel'])).toEqual({ Gym: 'S1', Fuel: 'S2' })
    expect(only(colors(b), ['Tea', 'Gas'])).toEqual({ Tea: 'S2', Gas: 'S3' })
    expect(only(colors(c), ['Gym', 'Tea', 'Gas'])).toEqual({ Gym: 'S1', Tea: 'S2', Gas: 'S3' })
    all(a, b, c)
  })

  it('gives each name of a page of up to eight names one slot, in rings and bars alike', async () => {
    const a = await show({ place: slot('a'), names: ['Gym', 'Fuel'] })
    const b = await show({ place: slot('b'), tile: 'echarts', names: ['Tea', 'Gas'] })
    const c = await show({ place: slot('c'), names: ['Gym', 'Tea', 'Gas'] })
    const d = await show({ place: slot('d'), tile: 'echarts', kind: 'doughnut', names: ['Tea', 'Gym', 'Gas', 'Fuel'] })
    await settle()
    expect(only(colors(a), ['Gym', 'Fuel'])).toEqual({ Gym: 'S1', Fuel: 'S2' })
    expect(only(colors(b), ['Tea', 'Gas'])).toEqual({ Tea: 'S3', Gas: 'S4' })
    expect(only(colors(c), ['Gym', 'Tea', 'Gas'])).toEqual({ Gym: 'S1', Tea: 'S3', Gas: 'S4' })
    expect(only(colors(d), ['Tea', 'Gym', 'Gas', 'Fuel'])).toEqual({ Tea: 'S3', Gym: 'S1', Gas: 'S4', Fuel: 'S2' })
    all(a, b, c, d)
  })

  it('keeps an author tone, and the slot of a toned name', async () => {
    const a = await show({ place: slot('a'), names: ['Food', 'Hotel'] })
    const b = await show({ place: slot('b'), tile: 'echarts', names: ['Hotel', 'Food', 'Taxi'], options: { tones: { Food: 'bad' } } })
    const c = await show({ place: slot('c'), names: ['Hotel', 'Food', 'Taxi'], options: { tones: { Food: 'bad' } } })
    await settle()
    for (const tile of [b, c])
      expect(only(colors(tile), ['Hotel', 'Food', 'Taxi']), tile.spec.place.id).toEqual({ Hotel: 'S2', Food: 'tone-bad', Taxi: 'S3' })
    expect(only(colors(a), ['Food', 'Hotel'])).toEqual({ Food: 'S1', Hotel: 'S2' })
    all(a, b, c)
  })

  it('sends the palette to the chart element with the slot of each name', async () => {
    const a = await show({ place: slot('a'), tile: 'echarts', names: ['Food', 'Hotel', 'Taxi'] })
    const b = await show({ place: slot('b'), tile: 'echarts', names: ['Taxi', 'Food', 'Hotel'] })
    await settle()
    const palette = (tile: Tile) => JSON.parse(tile.wrapper.get('wippy-echarts').attributes('palette') ?? '[]').slice(0, 4)
    expect(palette(a)).toEqual(['S1', 'S2', 'S3', 'S4'])
    expect(palette(b)).toEqual(['S3', 'S1', 'S2', 'S4'])
    all(a, b)
  })

  it('does not draw a chart again when its slots stay', async () => {
    const a = await show({ place: slot('a'), tile: 'echarts', names: ['Food', 'Hotel'] })
    const b = await show({ place: slot('b'), tile: 'echarts', names: ['Hotel', 'Food'] })
    const c = await show({ place: slot('c'), names: ['Gym', 'Fuel'] })
    await settle()
    expect(only(colors(b), ['Hotel', 'Food'])).toEqual({ Hotel: 'S2', Food: 'S1' })
    let changed = 0
    const observer = new MutationObserver((records) => { changed += records.length })
    observer.observe(c.wrapper.get('wippy-chartjs').element, { attributes: true })
    // A chart that stands before the others, with Tea and Food: the slots of Food and Hotel move, and those of the chart `c` stay.
    const target = document.body.insertBefore(document.createElement('div'), document.body.firstChild) as HTMLElement
    const first = await show({ place: { id: 'first', parent: document.body, target }, names: ['Tea', 'Food'] })
    await settle()
    expect(changed).toBe(0)
    expect(only(colors(b), ['Hotel', 'Food'])).toEqual({ Hotel: 'S1', Food: 'S2' })
    expect(only(colors(c), ['Gym', 'Fuel'])).toEqual({ Gym: 'S1', Fuel: 'S2' })
    observer.disconnect()
    all(a, b, c, first)
  })
})
