// SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
import { createRequire } from 'node:module'
import { afterAll, beforeAll, describe, expect, it } from 'vitest'
import { bundleRowsHarness } from './rows.bundle'

// Chromium checks of rows that take the height of their content (layout.row_height, tile contract section 5.6). The
// real board draws the real tiles (rows.harness.ts) in a page of 1160 px or 390 px. A live change is a read of every
// tile with other data in `window.rowFrames`.
// The checks need Chromium, so they run when DASHBOARDS_PLAYWRIGHT_PACKAGE is set, like the other browser tests.

const PLAYWRIGHT = process.env.DASHBOARDS_PLAYWRIGHT_PACKAGE

it('bundles the real board and the real tiles before Chromium runs', async () => {
  expect(await bundleRowsHarness()).toContain('test-board')
}, 120_000)

type Node = { panel: string, size?: string, minSize?: string } | { direction: 'horizontal' | 'vertical', size?: string, children: Node[] }
const row = (size: string | undefined, ...children: Node[]): Node => ({ direction: 'horizontal', ...(size ? { size } : {}), children })
const stack = (size: string | undefined, ...children: Node[]): Node => ({ direction: 'vertical', ...(size ? { size } : {}), children })

const frameOf = (count: number) => ({
  fields: [{ name: 'product', type: 'string' }, { name: 'units', type: 'number' }, { name: 'revenue', type: 'number' }],
  rows: Array.from({ length: count }, (_, n) => [`Product ${n + 1}`, 900 - n * 7, 228_927.88 - n * 8000]),
})
const MONTHS = { fields: [{ name: 'month', type: 'string' }, { name: 'revenue', type: 'number' }], rows: [['Jan', 3], ['Feb', 5], ['Mar', 4]] }
const NOTE = 'Comparisons run through today in UTC versus the same elapsed days last month. Margin is an amount, not a percentage. Blank regions are unassigned. Web conversion is recorded checkouts over visits. FX uses the latest published reference rates, not intraday prices.'

const tile = (type: string, data: string | null, extra: Record<string, unknown> = {}) => ({ tag: `dash-${type.split('.')[0]}`, tile: type, tile_major: 1, data: data ? { main: { point: data } } : {}, options: {}, fields: {}, ...extra })
const table = (data: string) => tile('table', data, { options: { label: data }, min_content_height: 240 })
const kpi = (data: string, options: Record<string, unknown> = {}) => tile('kpi', data, { options: { label: 'Revenue', prefix: '$', ...options }, fields: { value: 'value', previous: 'previous' }, min_content_height: 140 })
const chart = (data: string) => tile('chart', data, { options: { kind: 'bar', label: 'Revenue by month' }, fields: { x: 'month', y: ['revenue'] }, min_content_height: 320 })
const text = (data: string) => tile('text', data, { fields: { text: 'text' }, surface: 'plain', surface_base: 'plain', min_content_height: 96 })
const stats = (data: string) => tile('stats', data, { options: { columns: 3, items: ['a', 'b', 'c'].map(field => ({ field, label: `Item ${field}` })) }, surface: 'plain', surface_base: 'plain', min_content_height: 96 })

interface Case {
  children: Node[]
  tiles: Record<string, unknown>
  frames: Record<string, unknown>
  mode?: 'content' | 'fixed'
  width?: number
  height?: number
  css?: string
}

describe.skipIf(!PLAYWRIGHT)('rows with the height of their content in Chromium', () => {
  let code = ''
  let browser: any
  let page: any

  beforeAll(async () => {
    code = await bundleRowsHarness()
    const { chromium } = createRequire(PLAYWRIGHT || import.meta.url)('@playwright/test')
    browser = await chromium.launch({ headless: true, ignoreDefaultArgs: ['--hide-scrollbars'] })
    page = await browser.newPage({ viewport: { width: 1400, height: 1000 } })
  }, 180_000)

  afterAll(async () => {
    await browser?.close()
  })

  async function mount({ children, tiles, frames, mode, width = 1160, height = 900, css }: Case) {
    const tree = stack(undefined, ...children)
    await page.goto('about:blank')
    await page.setContent(`<!doctype html><html><head><style>html,body{margin:0;font:16px/1.5 Arial,sans-serif}</style></head><body><script>${code.replace(/<\/script/g, '<\\/script')}</script></body></html>`)
    await page.evaluate(({ attrs, frames, width, height }: { attrs: Record<string, string>, frames: Record<string, unknown>, width: number, height: number }) => {
      window.rowFrames = frames
      const wrap = document.createElement('div')
      wrap.id = 'wrap'
      wrap.style.cssText = `width:${width}px;height:${height}px`
      const board = document.createElement('test-board')
      board.style.cssText = 'display:block;width:100%;height:100%'
      for (const [name, value] of Object.entries(attrs))
        board.setAttribute(name, value)
      wrap.append(board)
      document.body.append(wrap)
    }, {
      attrs: {
        'page-id': 'rows', 'page-url': '/pages/rows', 'layout': JSON.stringify({ ...(mode ? { row_height: mode } : {}), layouts: { default: tree, sm: tree } }),
        'tiles': JSON.stringify(tiles), 'params': '{}', 'host-header': 'true', 'footer': 'report', 'frame': JSON.stringify({ x: 44, y: 68, padding: 10 }),
        'widths': JSON.stringify({ default: 0, md: 640, lg: 1024, xl: 1440 }), ...(css ? { 'page-css': css } : {}),
      },
      frames,
      width,
      height,
    })
    await page.waitForFunction((count: number) => {
      const found = document.querySelector('test-board')?.shadowRoot?.querySelectorAll('.frame[data-tile-id]')
      return found?.length === count && [...found].every(frame => !frame.getAttribute('data-frame-status')?.startsWith('loading'))
    }, Object.keys(tiles).length, { timeout: 15_000 })
    await settled()
  }

  interface Box { top: number, height: number, hidden: number, content: number, scrolls: boolean }
  /** The slot of each tile, the pixels that its own scroll boxes hide, and the bottom of its text inside the tile. */
  const boxes = (): Promise<Record<string, Box>> => page.evaluate(() => {
    const root = document.querySelector('test-board')!.shadowRoot!
    const base = root.querySelector('[data-board-canvas]')!.getBoundingClientRect().top
    return Object.fromEntries([...root.querySelectorAll<HTMLElement>('[data-wippy-panel-mount]')].map((mount) => {
      const tile = mount.querySelector('.frame__tile > *')
      const inner = tile?.shadowRoot
      const boxes = inner ? [...inner.querySelectorAll<HTMLElement>('[data-tile-scroll], .dash-table')] : []
      const text = inner?.querySelector('wippy-markdown')?.shadowRoot
      const leaves = inner ? [...(text ?? inner).querySelectorAll('p, dd, dt, td, li')].filter(leaf => leaf.getBoundingClientRect().height > 1) : []
      const rect = mount.getBoundingClientRect()
      return [mount.dataset.wippyPanelMount!, {
        top: Math.round(rect.top - base),
        height: Math.round(rect.height),
        hidden: Math.max(0, ...boxes.map(box => box.scrollHeight - box.clientHeight)),
        content: Math.round(Math.max(0, ...leaves.map(leaf => leaf.getBoundingClientRect().bottom)) - rect.top),
        scrolls: !!inner?.querySelector('[data-table-scroll]'),
      }]
    }))
  })

  async function settled() {
    let last = ''
    for (let n = 0, same = 0; n < 60; n++) {
      const next = JSON.stringify(await boxes())
      same = next === last ? same + 1 : 0
      if (same === 4)
        return
      last = next
      await page.waitForTimeout(50)
    }
    throw new Error('The rows did not settle')
  }

  /** Put new data behind the points and let every tile read once, as a live signal does. */
  async function live(frames: Record<string, unknown>) {
    await page.evaluate((frames: Record<string, unknown>) => {
      Object.assign(window.rowFrames!, frames)
      document.querySelector('test-board')!.dispatchEvent(new Event('dash-refresh-request'))
    }, frames)
    await page.waitForTimeout(100)
    await settled()
  }

  const TABLES: Case = {
    children: [row('308px', { panel: 'ten', size: '1fr' }, { panel: 'four', size: '1fr' })],
    tiles: { ten: table('ten'), four: table('four') },
    frames: { ten: frameOf(10), four: frameOf(4) },
  }

  it('shows all 10 rows of a table beside a table of 4 rows', async () => {
    await mount(TABLES)
    const { ten, four } = await boxes()
    expect(ten.hidden).toBe(0)
    expect(ten.scrolls).toBe(false)
    expect(ten.height - ten.content, 'no empty room below the rows').toBeLessThan(68)
    expect(four.height).toBe(ten.height)
  }, 60_000)

  it('keeps the stored sizes with fixed rows', async () => {
    await mount({ ...TABLES, mode: 'fixed' })
    const { ten } = await boxes()
    expect(ten.height).toBe(308)
    expect(ten.hidden).toBeGreaterThan(100)
  }, 60_000)

  it('shows 12 rows of a long table and scrolls to the others with the cue', async () => {
    await mount({ ...TABLES, frames: { ten: frameOf(40), four: frameOf(4) } })
    const { ten } = await boxes()
    expect(ten.scrolls).toBe(true)
    const seen = await page.evaluate(() => {
      const inner = document.querySelector('test-board')!.shadowRoot!.querySelector('[data-tile-id="ten"] dash-table')!.shadowRoot!
      const box = inner.querySelector('.dash-table')!.getBoundingClientRect()
      return { rows: [...inner.querySelectorAll('tbody tr')].filter(line => line.getBoundingClientRect().bottom <= box.bottom + 1).length, cue: inner.querySelector('[data-table-scroll-cue]')?.textContent?.trim() }
    })
    expect(seen).toEqual({ rows: 12, cue: 'Scroll to see more rows' })
  }, 60_000)

  it('gives numbers, dates and chips the width of their content on a phone, and the names the rest', async () => {
    const LONG = 'Reclaimed Teak Outdoor Dining Table with Extendable Leaves, Seats 8 to 10, Weather-Resistant Finish'
    const field = (name: string, type = 'string') => ({ name, type })
    const compact = (format: string) => ({ format, style: 'compact' })
    await mount({
      children: ['orders', 'products', 'holidays', 'stock'].map(panel => ({ panel })),
      width: 390,
      tiles: {
        orders: tile('table', 'orders', { options: { label: 'Newest orders', column_formats: { time: compact('datetime'), amount: { currency: 'USD' } } }, min_content_height: 240 }),
        products: tile('table', 'products', { options: { label: 'Top products', column_formats: { revenue: { format: 'compact', currency: 'USD' } } }, min_content_height: 240 }),
        holidays: tile('table', 'holidays', { options: { label: 'Next holidays', column_formats: { date: compact('date') } }, min_content_height: 240 }),
        stock: tile('table', 'stock', { options: { label: 'Stock', column_formats: { state: { format: 'status', tones: { Low: 'bad' } } } }, min_content_height: 240 }),
      },
      frames: {
        orders: { fields: [field('product'), field('time', 'time'), field('amount', 'number')], rows: ['Osprey Notebook M', 'Harbor Lounge Chair', 'Cove Wall Sconce', 'Isle Desk Lamp (2)'].map((name, i) => [name, `2026-12-15T11:5${i}:00Z`, [1232.95, 6.95, 21.95, 133.16][i]]) },
        products: { fields: [field('product'), field('revenue', 'number')], rows: [['Osprey Writing Desk L', 229400], [LONG, 99800]] },
        holidays: { fields: [field('date', 'date'), field('holiday'), field('nationwide', 'boolean')], rows: [['2026-12-25', 'Christmas Day', true], ['2027-01-18', 'Martin Luther King, Jr. Day', true], ['2027-03-26', 'Good Friday', false]] },
        stock: { fields: [field('product'), field('state'), field('on_hand', 'number')], rows: [['Osprey Writing Desk L', 'Low', 4], ['Harbor Lounge Chair', 'In stock', 31]] },
      },
    })
    const tables = await page.evaluate(() => Object.fromEntries([...document.querySelector('test-board')!.shadowRoot!.querySelectorAll('[data-tile-id]')].map((frame) => {
      const inner = frame.querySelector('dash-table')!.shadowRoot!
      const box = inner.querySelector('.dash-table')!
      const textWidth = (cell: Element) => {
        const range = document.createRange()
        range.selectNodeContents(cell.querySelector('.dash-table__status, [aria-hidden]') ?? cell)
        return range.getBoundingClientRect().width
      }
      return [(frame as HTMLElement).dataset.tileId, {
        over: box.scrollWidth - box.clientWidth,
        cue: inner.querySelector('[data-table-scroll-cue]')?.textContent?.trim() ?? '',
        lines: [...inner.querySelectorAll('tbody tr')].map(line => Math.round((line.getBoundingClientRect().height - 17) / 21)),
        // The free room of each column beside its widest cell or its heading.
        free: [...inner.querySelectorAll('th')].map((head, c) => Math.round(head.getBoundingClientRect().width - 24
          - Math.max(...[head, ...inner.querySelectorAll(`tbody td:nth-child(${c + 1})`)].map(textWidth)))),
      }]
    })))
    for (const [id, { over, cue }] of Object.entries(tables) as Array<[string, { over: number, cue: string }]>) {
      expect(over, id).toBe(0)
      expect(cue, id).toBe('')
    }
    expect(tables.orders.lines).toEqual([1, 1, 1, 1])
    expect(tables.products.lines).toEqual([1, 3])
    expect(tables.holidays.lines).toEqual([1, 2, 1])
    expect(tables.stock.lines[1]).toBe(1)
    for (const [id, columns] of Object.entries({ orders: [1, 2], products: [1], holidays: [0, 2], stock: [2] })) {
      for (const c of columns)
        expect(tables[id].free[c], `${id}, column ${c}: ${tables[id].free}`).toBeLessThanOrEqual(1)
    }
  }, 60_000)

  it('keeps a status chip on one line in a narrow column', async () => {
    const status = ['On time', 'Running late', 'On time', 'Waiting for the customer to answer']
    await mount({
      children: [row('308px', { panel: 'jobs' })],
      width: 390,
      tiles: { jobs: tile('table', 'jobs', { options: { label: 'Deliveries', column_formats: { status: { format: 'status', tones: { 'On time': 'good' } } } }, min_content_height: 240 }) },
      frames: { jobs: { fields: [{ name: 'order', type: 'string' }, { name: 'city', type: 'string' }, { name: 'status', type: 'string' }], rows: status.map((text, n) => [`Order ${n}`, 'Berlin', text]) } },
    })
    const chips = await page.evaluate(() => [...document.querySelector('test-board')!.shadowRoot!.querySelector('[data-tile-id="jobs"] dash-table')!.shadowRoot!.querySelectorAll<HTMLElement>('.dash-table__status')].map((chip) => {
      const cell = chip.parentElement!.getBoundingClientRect()
      const text = chip.querySelector<HTMLElement>('.dash-table__status-text')!
      return { height: Math.round(chip.getBoundingClientRect().height), inside: chip.getBoundingClientRect().right <= cell.right + 0.5, cut: text.scrollWidth > text.clientWidth, title: chip.title }
    }))
    expect(new Set(chips.map((chip: { height: number }) => chip.height)).size).toBe(1)
    expect(chips[0].height).toBeLessThan(30)
    expect(chips.every((chip: { inside: boolean }) => chip.inside)).toBe(true)
    expect(chips.map((chip: { cut: boolean }) => chip.cut)).toEqual([false, false, false, true])
    expect(chips[3].title).toBe(status[3])
  }, 60_000)

  it('gives a note in a row of its own the height of its text, and the next row follows', async () => {
    await mount({
      children: [{ panel: 'note', size: '579px' }, { panel: 'numbers', size: '147px' }],
      tiles: { note: text('note'), numbers: stats('numbers') },
      frames: { note: { text: NOTE }, numbers: { a: 7384, b: 389.61, c: 1317726.39 } },
    })
    const { note, numbers } = await boxes()
    expect(note.height).toBeLessThan(180)
    expect(note.hidden).toBe(0)
    expect(numbers.top).toBe(note.height)
    expect(numbers.hidden).toBe(0)
    expect(numbers.height - numbers.content).toBeLessThan(68)
  }, 60_000)

  it('gives a number card beside a stats strip the taller height of the two', async () => {
    await mount({
      children: [row('256px', { panel: 'card', size: '1fr' }, { panel: 'strip', size: '2fr' })],
      tiles: { card: kpi('card', { baseline_label: 'Last month' }), strip: stats('strip') },
      frames: { card: { value: 2_876_880.12, previous: 2_100_303.84 }, strip: { a: 7384, b: 389.61, c: 1317726.39 } },
    })
    const { card, strip } = await boxes()
    expect(card.height).toBe(strip.height)
    expect(card.hidden).toBe(0)
    expect(card.height - card.content).toBeLessThan(68)
  }, 60_000)

  it('lets the chart fill the row of a stack, and the chart of a short stack takes the rest', async () => {
    await mount({
      children: [
        row('300px', stack('1fr', { panel: 'one', size: '1fr' }, { panel: 'two', size: '1fr' }, { panel: 'three', size: '1fr' }), { panel: 'trend', size: '2fr' }),
        row('300px', stack('1fr', { panel: 'top', size: '100px' }, { panel: 'small', size: '1fr' }), { panel: 'long', size: '2fr' }),
      ],
      tiles: { one: kpi('n'), two: kpi('n'), three: kpi('n'), trend: chart('months'), top: kpi('n'), small: chart('months'), long: table('long') },
      frames: { n: { value: 1200 }, months: MONTHS, long: frameOf(12) },
    })
    const all = await boxes()
    for (const id of ['one', 'two', 'three', 'top', 'long'])
      expect(all[id].hidden, id).toBe(0)
    expect(all.trend.height).toBe(all.one.height + all.two.height + all.three.height)
    expect(all.top.height + all.small.height).toBe(all.long.height)
    expect(all.small.height).toBeGreaterThanOrEqual(260)
    const plots = await page.evaluate(() => ['trend', 'small'].map((id) => {
      const inner = document.querySelector('test-board')!.shadowRoot!.querySelector(`[data-tile-id="${id}"] dash-chart`)!
      return Math.round(inner.getBoundingClientRect().bottom - inner.shadowRoot!.querySelector('.dash-chart__plot')!.getBoundingClientRect().bottom)
    }))
    expect(Math.max(...plots), 'the plot reaches the end of the tile').toBeLessThanOrEqual(50)
  }, 60_000)

  it('gives a chart beside a short table the height of the table, unless the page sets its height', async () => {
    const pair = (size: string, plot: string, short: string) => row(size, { panel: plot, size: '2fr' }, { panel: short, size: '1fr' })
    await mount({
      children: [pair('388px', 'plot', 'short'), pair('380px', 'own', 'same')],
      tiles: { plot: chart('months'), short: table('short'), own: chart('months'), same: table('short') },
      frames: { months: MONTHS, short: frameOf(5) },
    })
    const all = await boxes()
    expect(all.plot.height).toBe(all.short.height)
    expect(all.short.height - all.short.content, 'no empty room below the rows').toBeLessThan(68)
    expect(all.own.height).toBe(380)
  }, 60_000)

  it('gives a bar chart on a phone the height at which its bars lie down, and turns the names only at a fixed height', async () => {
    const names = ['West Coast', 'Northeast', 'Southeast', 'Midwest', 'Mountain', 'Southwest', 'Europe', 'Canada', 'No region']
    const bars = (data: string) => ({ ...chart(data), fields: { x: 'region', y: ['sales'] } })
    const ebars = (data: string) => ({ ...bars(data), tag: 'dash-echarts', tile: 'chart.echarts' })
    const page1: Case = {
      children: ['nine', 'nine_e', 'four'].map(panel => ({ panel, size: '300px' })),
      width: 394,
      tiles: { nine: bars('nine'), nine_e: ebars('nine'), four: bars('four') },
      frames: {
        nine: { fields: [{ name: 'region', type: 'string' }, { name: 'sales', type: 'number' }], rows: names.map((name, i) => [name, 90 - i * 8]) },
        four: { fields: [{ name: 'region', type: 'string' }, { name: 'sales', type: 'number' }], rows: ['Web', 'Store', 'Phone', 'Mail'].map((name, i) => [name, 90 - i * 8]) },
      },
    }
    const lying = () => page.evaluate(() => Object.fromEntries([...document.querySelector('test-board')!.shadowRoot!.querySelectorAll('[data-tile-id]')].map((frame) => {
      const inner = frame.querySelector('.frame__tile > *')!.shadowRoot!
      const options = JSON.parse(inner.querySelector('.dash-chart__canvas')!.getAttribute('options')!)
      return [(frame as HTMLElement).dataset.tileId, options.indexAxis === 'y' || options.yAxis?.type === 'category']
    })))
    await mount(page1)
    expect(await lying()).toEqual({ nine: true, nine_e: true, four: false })
    const { nine, four } = await boxes()
    expect(nine.height).toBeGreaterThan(four.height)
    expect(nine.height, 'no more than the bars need').toBeLessThan(400)
    await mount({ ...page1, children: page1.children.map(child => ({ ...child, size: '260px' })), mode: 'fixed' })
    expect(await lying()).toEqual({ nine: false, nine_e: false, four: false })
  }, 60_000)

  it('lets a chart use the empty footer of its card, and gives the footer back for a text', async () => {
    const echart = (context: string) => ({ ...tile('chart.echarts', 'months', { options: { kind: 'bar', label: 'Revenue by month' }, fields: { x: 'month', y: ['revenue', 'plan'] }, min_content_height: 320 }), tag: 'dash-echarts', data: { main: { point: 'months' }, context: { point: context } } })
    await mount({
      children: [row('360px', { panel: 'bars', size: '1fr' }, { panel: 'whole', size: '1fr' }, { panel: 'partial', size: '1fr' })],
      tiles: { bars: { ...chart('months'), fields: { x: 'month', y: ['revenue', 'plan'] } }, whole: echart('note'), partial: echart('absent') },
      frames: { months: { fields: [...MONTHS.fields, { name: 'plan', type: 'number' }], rows: MONTHS.rows.map(row => [...row, 4]) }, note: { text: '' } },
    })
    const spaces = () => page.evaluate(() => Object.fromEntries(['bars', 'whole', 'partial'].map((id) => {
      const frame = document.querySelector('test-board')!.shadowRoot!.querySelector(`[data-tile-id="${id}"]`)!
      const inner = frame.querySelector('.frame__tile > *')!.shadowRoot!
      const card = frame.getBoundingClientRect()
      return [id, {
        above: Math.round(inner.querySelector('.dash-chart__title')!.getBoundingClientRect().top - card.top),
        below: Math.round(card.bottom - inner.querySelector('.dash-chart__legend')!.getBoundingClientRect().bottom),
        footer: frame.querySelector('[data-frame-footer]')!.textContent!.trim(),
        height: Math.round(card.height),
      }]
    })))
    const { bars, whole, partial } = await spaces()
    expect(bars.below, 'the distance to the edge is the padding of the card').toBe(bars.above)
    expect(whole).toMatchObject({ below: bars.above, footer: '' })
    expect(partial.footer).toContain('Partial')
    expect(partial.below).toBe(bars.above + 24)
    // The row has one height, with and without the text.
    const before = (await boxes()).whole.height
    await live({ note: { text: 12 } })
    expect((await spaces()).whole).toMatchObject({ below: bars.above + 24 })
    expect((await boxes()).whole.height).toBe(before)
  }, 60_000)

  it('puts the last row of a table and its title where a chart has them', async () => {
    await mount({
      children: [row(undefined, { panel: 'bars', size: '1fr' }, { panel: 'list', size: '1fr' }), row(undefined, { panel: 'alone', size: '1fr' })],
      tiles: { bars: chart('months'), list: table('list'), alone: { ...table('alone'), min_content_height: 120 } },
      frames: { months: MONTHS, list: frameOf(12), alone: frameOf(3) },
    })
    const read = () => page.evaluate(() => Object.fromEntries(['bars', 'list', 'alone'].map((id) => {
      const frame = document.querySelector('test-board')!.shadowRoot!.querySelector(`[data-tile-id="${id}"]`)!
      const inner = frame.querySelector('.frame__tile > *')!.shadowRoot!
      const card = frame.getBoundingClientRect()
      const range = document.createRange()
      range.selectNodeContents(inner.querySelector('.dash-chart__title, .dash-table__caption')!)
      const last = [...inner.querySelectorAll('tbody tr, .dash-chart')].slice(-1)[0]!
      return [id, {
        title: Math.round(range.getBoundingClientRect().top - card.top),
        below: Math.round((card.bottom - last.getBoundingClientRect().bottom) * 10) / 10,
      }]
    })))
    const { bars, list, alone } = await read()
    expect(list.title, 'the titles of a chart and a table stand on one line').toBe(bars.title)
    expect(list.below, 'the distance to the edge is the padding of the card').toBeCloseTo(22, 0)
    expect(alone.below).toBeCloseTo(22, 0)
  }, 60_000)

  it('gives a table the room of a footer text, and moves nothing when the text goes', async () => {
    await mount({
      children: [{ panel: 'short', size: '300px' }, { panel: 'long', size: '300px' }, { panel: 'last', size: '300px' }],
      tiles: { short: { ...table('short'), min_content_height: 120 }, long: table('long'), last: table('last') },
      frames: { short: frameOf(3), long: frameOf(40), last: frameOf(6) },
    })
    const read = () => page.evaluate(() => Object.fromEntries(['short', 'long'].map((id) => {
      const frame = document.querySelector('test-board')!.shadowRoot!.querySelector(`[data-tile-id="${id}"]`)!
      const inner = frame.querySelector('.frame__tile > *')!.shadowRoot!
      const view = inner.querySelector('.dash-table')!.getBoundingClientRect()
      const rows = [...inner.querySelectorAll('tbody tr')].map(line => line.getBoundingClientRect().bottom).filter(bottom => bottom <= view.bottom + 1)
      const footer = frame.querySelector('[data-frame-footer]')!
      const cue = inner.querySelector('[data-table-scroll-cue]')?.getBoundingClientRect().bottom ?? 0
      return [id, { footer: footer.textContent!.trim(), rows: rows.length, free: Math.round(footer.getBoundingClientRect().top - Math.max(cue, ...rows)) }]
    })))
    const before = { at: await boxes(), texts: await read() }
    expect(before.texts).toMatchObject({ short: { footer: '', rows: 3 }, long: { footer: '', rows: 12 } })
    // The next read fails, so the tile keeps its rows and says that they are old.
    await live({ short: undefined, long: undefined })
    const stale = { at: await boxes(), texts: await read() }
    for (const id of ['short', 'long'] as const) {
      expect(stale.texts[id], id).toMatchObject({ footer: 'Stale', rows: before.texts[id].rows })
      expect(stale.texts[id].free, `${id}: the text covers no row`).toBeGreaterThanOrEqual(0)
      expect(stale.at[id].height, id).toBe(before.at[id].height + 24)
      expect(stale.at[id].hidden, id).toBe(before.at[id].hidden)
    }
    expect(stale.at.last.top).toBe(before.at.last.top + 48)
    await live({ short: frameOf(3), long: frameOf(40) })
    const after = { at: await boxes(), texts: await read() }
    expect(after.texts).toMatchObject({ short: { footer: '', rows: 3 }, long: { footer: '', rows: 12 } })
    // A row shrinks only for more than 24 px, so the rows below stay where they are.
    expect(after.at.last.top).toBe(stale.at.last.top)
  }, 60_000)

  it('ends number cards, strips and notes at the padding of the card, and gives them the room of a footer text', async () => {
    const months = { fields: [{ name: 'month', type: 'string' }, { name: 'revenue', type: 'number' }], rows: [3, 5, 4].map((value, i) => [`2026-0${i + 1}`, value]) }
    const trend = kpi('n', { size: 'hero', caption: 'Ahead' })
    const ids = ['lead', 'card', 'strip', 'note', 'line'] as const
    await mount({
      children: [...ids, 'last'].map(panel => ({ panel })),
      tiles: {
        lead: kpi('n', { size: 'hero', caption: 'Ahead', details: [{ field: 'previous', label: 'Before' }] }), card: kpi('n'), strip: stats('s'), note: text('note'),
        line: { ...trend, data: { ...trend.data, trend: { point: 'months' } } }, last: table('last'),
      },
      frames: { n: { value: 2916, previous: 2128 }, s: { a: 1, b: 2, c: 3 }, note: { text: NOTE }, months, last: frameOf(2) },
    })
    const below = () => page.evaluate((ids: string[]) => Object.fromEntries(ids.map((id) => {
      const frame = document.querySelector('test-board')!.shadowRoot!.querySelector(`[data-tile-id="${id}"]`)!
      const inner = frame.querySelector('.frame__tile > *')!.shadowRoot!
      const leaves = [...(inner.querySelector('wippy-markdown')?.shadowRoot ?? inner).querySelectorAll('p, dd, .dash-kpi__delta, .dash-kpi__trend')].map(leaf => leaf.getBoundingClientRect().bottom)
      const footer = frame.querySelector('[data-frame-footer]')!
      return [id, { text: footer.textContent!.trim(), edge: frame.getBoundingClientRect().bottom - Math.max(...leaves), footer: footer.getBoundingClientRect().top - Math.max(...leaves) }]
    })), [...ids])
    const before = Object.assign(await boxes(), { below: await below() })
    for (const id of ids) {
      expect(Math.abs(before.below[id].edge - 22), `${id}: ${before.below[id].edge}`).toBeLessThanOrEqual(2)
      expect(before[id].hidden, id).toBe(0)
    }
    // The next read fails, so each tile keeps its content and says that it is old.
    await live({ n: undefined, s: undefined, note: undefined, months: undefined })
    const stale = Object.assign(await boxes(), { below: await below() })
    for (const id of ids) {
      expect(stale.below[id].text, id).toContain('Stale')
      expect(stale.below[id].footer, `${id}: the text covers nothing`).toBeGreaterThanOrEqual(0)
      expect(stale[id].height, id).toBe(before[id].height + 24)
      expect(stale[id].hidden, id).toBe(0)
    }
  }, 60_000)

  it('gives the trend of a lead card the free height of its row, and the one of a small card 48 px', async () => {
    const months = (values: number[]) => ({ fields: [{ name: 'month', type: 'string' }, { name: 'revenue', type: 'number' }], rows: values.map((value, i) => [`2026-0${i + 1}`, value]) })
    const withTrend = (options: Record<string, unknown>) => { const card = kpi('n', options); return { ...card, data: { ...card.data, trend: { point: 'line' } } } }
    const tiles = { lead: withTrend({ size: 'hero' }), long: table('long'), small: withTrend({}), plain: kpi('n') }
    await mount({
      children: [row('300px', { panel: 'lead', size: '1fr' }, { panel: 'long', size: '1fr' }), row('200px', { panel: 'small', size: '1fr' }, { panel: 'plain', size: '1fr' })],
      tiles,
      frames: { n: { value: 1200, previous: 1000 }, line: months([3, 2, 5]), long: frameOf(12) },
    })
    const lines = () => page.evaluate(() => Object.fromEntries(['lead', 'small'].map((id) => {
      const frame = document.querySelector('test-board')!.shadowRoot!.querySelector(`[data-tile-id="${id}"]`)!
      const part = (name: string) => frame.querySelector('.frame__tile > *')!.shadowRoot!.querySelector(`.dash-kpi__trend${name}`)!.getBoundingClientRect()
      return [id, { height: Math.round(part('').height), below: Math.round(frame.getBoundingClientRect().bottom - part('-range').bottom) }]
    })))
    const all = await boxes()
    expect(all.lead.height).toBe(all.long.height)
    expect((await lines()).lead.height).toBeGreaterThan(150)
    expect((await lines()).lead.below).toBe(22)
    expect((await lines()).small).toEqual({ height: 48, below: 22 })
    expect(all.lead.hidden + all.small.hidden).toBe(0)
    // Alone in its row, a lead card has the height of its content with the least height of the line.
    await mount({ children: [{ panel: 'lead', size: '700px' }], tiles: { lead: tiles.lead }, frames: { n: { value: 1200, previous: 1000 }, line: months([3, 2, 5]) } })
    const alone = (await boxes()).lead.height
    expect(alone).toBeLessThan(380)
    expect((await page.evaluate(() => document.querySelector('test-board')!.shadowRoot!.querySelector('[data-tile-id="lead"] dash-kpi')!.shadowRoot!.querySelector('.dash-kpi__trend')!.getBoundingClientRect().height))).toBeGreaterThanOrEqual(72)
    await live({ line: months([1, 9, 4]) })
    expect((await boxes()).lead.height).toBe(alone)
  }, 60_000)

  it('gives an artifact with a height of its own that height, and one that fills its place the stored one', async () => {
    await mount({
      children: [{ panel: 'own', size: '400px' }, { panel: 'fill', size: '333px' }],
      tiles: { own: tile('artifact', null, { options: { tag: 'test-note' } }), fill: tile('artifact', null, { options: { tag: 'test-filler' } }) },
      frames: {},
    })
    const { own, fill } = await boxes()
    expect(own.height).toBe(150 + 68)
    expect(fill.height).toBe(333)
  }, 60_000)

  it('follows rows that arrive by live data, and keeps the place of the reader', async () => {
    await mount({
      children: [{ panel: 'grows', size: '300px' }, { panel: 'long', size: '300px' }, { panel: 'note', size: '300px' }, { panel: 'last', size: '300px' }],
      tiles: { grows: table('grows'), long: table('long'), note: text('note'), last: table('last') },
      frames: { grows: frameOf(2), long: frameOf(12), note: { text: NOTE }, last: frameOf(12) },
      height: 600,
    })
    const before = await boxes()
    const place = () => page.evaluate(() => document.querySelector('test-board')!.shadowRoot!.querySelector('[data-tile-id="note"]')!.getBoundingClientRect().top)
    await page.evaluate((top: number) => { document.querySelector('test-board')!.shadowRoot!.querySelector('.board')!.scrollTop = top }, before.note.top - 100)
    const seen = await place()
    await live({ grows: frameOf(9) })
    const after = await boxes()
    expect(after.grows.hidden).toBe(0)
    expect(after.grows.height).toBeGreaterThan(before.grows.height + 200)
    expect(Math.abs(await place() - seen)).toBeLessThanOrEqual(1)
  }, 60_000)

  it('does not scroll the page by itself while the reader is at its top', async () => {
    await mount({ ...TABLES, children: [{ panel: 'four', size: '200px' }, { panel: 'ten', size: '200px' }], height: 500 })
    await live({ four: frameOf(9) })
    expect(await page.evaluate(() => document.querySelector('test-board')!.shadowRoot!.querySelector('.board')!.scrollTop)).toBe(0)
  }, 60_000)

  it('measures the rows again when the board changes from 1160 to 390 px', async () => {
    await mount({
      children: [{ panel: 'note', size: '579px' }, { panel: 'numbers', size: '147px' }, { panel: 'ten', size: '308px' }],
      tiles: { note: text('note'), numbers: stats('numbers'), ten: table('ten') },
      frames: { note: { text: NOTE }, numbers: { a: 7384, b: 389.61, c: 1317726.39 }, ten: frameOf(10) },
    })
    const wide = await boxes()
    await page.evaluate(() => { document.getElementById('wrap')!.style.width = '390px' })
    await page.waitForTimeout(100)
    await settled()
    const narrow = await boxes()
    expect(narrow.note.height).toBeGreaterThan(wide.note.height + 40)
    for (const [id, box] of Object.entries(narrow)) {
      expect(box.hidden, id).toBe(0)
      expect(box.height - box.content, id).toBeLessThan(90)
    }
    await page.evaluate(() => { document.getElementById('wrap')!.style.width = '1160px' })
    await page.waitForTimeout(100)
    await settled()
    expect((await boxes()).note.height).toBeLessThanOrEqual(wide.note.height + 24)
  }, 60_000)

  /** Count each change of a height on the page while `work` runs. */
  async function heightChanges(work: () => Promise<void>): Promise<number> {
    await page.evaluate(() => {
      const root = document.querySelector('test-board')!.shadowRoot!
      const w = window as unknown as { changes: number, watcher: ResizeObserver }
      w.changes = 0
      const seen = new Map<Element, number>()
      w.watcher = new ResizeObserver((entries) => {
        for (const { target } of entries) {
          const height = target.getBoundingClientRect().height
          if (seen.has(target) && seen.get(target) !== height)
            w.changes++
          seen.set(target, height)
        }
      })
      for (const element of root.querySelectorAll('[data-board-canvas], [data-wippy-panel-mount]'))
        w.watcher.observe(element)
    })
    await page.waitForTimeout(100)
    await work()
    return page.evaluate(() => {
      const w = window as unknown as { changes: number, watcher: ResizeObserver }
      w.watcher.disconnect()
      return w.changes
    })
  }

  it('moves nothing during 2 s of live numbers, also when a number gets longer and shorter', async () => {
    await mount({
      children: [row('256px', { panel: 'card', size: '1fr' }, { panel: 'other', size: '1fr' }, { panel: 'third', size: '1fr' }, { panel: 'strip', size: '2fr' }), { panel: 'ten', size: '308px' }, { panel: 'trend', size: '300px' }],
      tiles: { card: kpi('card', { baseline_label: 'Last month' }), other: kpi('card'), third: kpi('card'), strip: stats('strip'), ten: table('ten'), trend: chart('months') },
      frames: { card: { value: 9_876_543_210.12, previous: 2_100_303.84 }, strip: { a: 7384, b: 389.61, c: 1317726.39 }, ten: frameOf(10), months: MONTHS },
    })
    const changes = await heightChanges(async () => {
      for (let n = 0; n < 20; n++) {
        await page.evaluate((n: number) => {
          Object.assign(window.rowFrames!, {
            card: { value: n % 2 ? 9 : 9_876_543_210.12 + n, previous: 2_100_303.84 },
            strip: { a: 7384 + n, b: 389.61 + n, c: 1317726.39 - n },
            months: { fields: [{ name: 'month', type: 'string' }, { name: 'revenue', type: 'number' }], rows: [['Jan', 3 + n], ['Feb', 5], ['Mar', 4]] },
          })
          document.querySelector('test-board')!.dispatchEvent(new Event('dash-refresh-request'))
        }, n)
        await page.waitForTimeout(100)
      }
    })
    expect(changes).toBe(0)
  }, 60_000)

  it('stops when the content of a tile grows with the height of its row', async () => {
    await mount({
      children: [{ panel: 'own', size: '300px' }],
      tiles: { own: tile('artifact', null, { options: { tag: 'test-filler' } }) },
      frames: {},
      css: '.board .frame__tile > * { padding-bottom: 10px; box-sizing: content-box }',
    })
    expect(await heightChanges(() => page.waitForTimeout(1000))).toBe(0)
    expect((await boxes()).own.height).toBe(300)
  }, 60_000)

  it('still reports a tile that the page cuts and a real hole, in inspect mode', async () => {
    await mount({
      children: [{ panel: 'cut', size: '579px' }, row('308px', { panel: 'short', size: '1fr' }, { panel: 'long', size: '2fr' }), { panel: 'capped', size: '308px' }],
      tiles: { cut: text('note'), short: text('brief'), long: table('long'), capped: table('capped') },
      frames: { note: { text: NOTE }, brief: { text: 'One line.' }, long: frameOf(40), capped: frameOf(10) },
      css: '.board [data-tile-id="cut"] .frame__tile { max-height: 20px } .board [data-tile-id="capped"] .frame__tile { max-height: 160px }',
    })
    await page.evaluate(() => document.querySelector('test-board')!.setAttribute('inspect-width', '1160'))
    await page.waitForTimeout(1200)
    const found = await page.evaluate(() => {
      const board = document.querySelector('test-board')!.shadowRoot!.querySelector<HTMLElement>('.board')!
      return { cut: board.dataset.cutTiles, rows: JSON.parse(board.dataset.hiddenTiles!), bands: JSON.parse(board.dataset.bandFindings!) }
    })
    expect(found.cut).toBe('cut')
    // A table with more than 12 rows scrolls by design. The other one scrolls because the page CSS makes it low.
    expect(found.rows).toEqual([expect.objectContaining({ tile: 'capped', target: 'table_rows' })])
    expect(found.bands).toContainEqual(expect.objectContaining({ tile: 'short', rule: 'hole' }))
  }, 60_000)

  it('gives a tile without data the room of its message, and the rows follow when the data comes', async () => {
    await mount({
      children: [{ panel: 'ten', size: '308px' }, { panel: 'four', size: '308px' }],
      tiles: { ten: table('ten'), four: table('four') },
      frames: { four: frameOf(4) },
    })
    const before = await boxes()
    expect(before.ten.height).toBeLessThan(220)
    expect(await page.evaluate(() => {
      const panel = document.querySelector('test-board')!.shadowRoot!.querySelector<HTMLElement>('[data-tile-id="ten"] .frame__state')!
      return panel.scrollHeight - panel.clientHeight
    })).toBeLessThanOrEqual(0)
    await live({ ten: frameOf(10) })
    const after = await boxes()
    expect(after.ten.hidden).toBe(0)
    expect(after.ten.height).toBeGreaterThan(400)
  }, 60_000)

  it('draws new rows at their full height in the first picture that shows them', async () => {
    await mount(TABLES)
    const cut = await page.evaluate(async (frame: unknown) => {
      const root = document.querySelector('test-board')!.shadowRoot!
      const inner = root.querySelector('[data-tile-id="four"] dash-table')!.shadowRoot!
      window.rowFrames!.four = frame
      document.querySelector('test-board')!.dispatchEvent(new Event('dash-refresh-request'))
      let worst = 0
      for (let n = 0; n < 30; n++) {
        await new Promise(requestAnimationFrame)
        // After the animation frame callbacks, and so with the geometry that this frame paints.
        await new Promise<void>((done) => { const channel = new MessageChannel(); channel.port1.onmessage = () => done(); channel.port2.postMessage(0) })
        const box = inner.querySelector('.dash-table')!
        worst = Math.max(worst, box.scrollHeight - box.clientHeight)
      }
      return worst
    }, frameOf(12))
    expect(cut).toBeLessThanOrEqual(1)
  }, 60_000)
})
