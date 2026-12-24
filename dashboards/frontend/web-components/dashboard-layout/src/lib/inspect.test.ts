// SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
// @vitest-environment happy-dom
import { afterEach, describe, expect, it, vi } from 'vitest'
import { INSPECT_MAX, INSPECT_MIN, cutLine, hiddenLine, measureBandFindings, measureBoardHeight, measureComposition, measureCutTiles, measureHiddenTiles, measureRepeatedFigures, measureTileSpace, parseInspectWidth, revisionText } from './inspect'

describe('parseInspectWidth', () => {
  it('accepts a whole number of pixels from 364 to 3840, as text or as a number', () => {
    expect(parseInspectWidth('768')).toBe(768)
    expect(parseInspectWidth(' 390 ')).toBe(390)
    expect(parseInspectWidth(1440)).toBe(1440)
    expect(parseInspectWidth(String(INSPECT_MIN))).toBe(364)
    expect(parseInspectWidth(String(INSPECT_MAX))).toBe(3840)
  })

  it.each(['363', '3841', '0', '-768', '768.5', '768px', '1e3', 'abc', '', '  ', '99999', '0768x'])('ignores %j', (value) => {
    expect(parseInspectWidth(value)).toBeNull()
  })

  it.each([undefined, null, 363, 3841, 768.5, Number.NaN, Number.POSITIVE_INFINITY, {}, [], true])('ignores the value %j of another kind or range', (value) => {
    expect(parseInspectWidth(value)).toBeNull()
  })
})

describe('revisionText', () => {
  it('shows a revision as text and says unknown without one', () => {
    expect(revisionText('7')).toBe('7')
    expect(revisionText(12)).toBe('12')
    expect(revisionText(' 3 ')).toBe('3')
    expect(revisionText('')).toBe('unknown')
    expect(revisionText(undefined)).toBe('unknown')
    expect(revisionText(Number.NaN)).toBe('unknown')
  })
})

describe('cutLine', () => {
  it('lists each tile with its cut in pixels', () => {
    expect(cutLine([{ id: 'growth', px: 34, kind: 'clip' }])).toBe('cut text: growth (34 px)')
    expect(cutLine([{ id: 'a', px: 20, kind: 'clip' }, { id: 'b', px: 71, kind: 'ellipsis' }])).toBe('cut text: a (20 px), b (71 px, ellipsis)')
  })

  it('shortens a long list', () => {
    const many = Array.from({ length: 8 }, (_, index) => ({ id: `t${index}`, px: 10 + index, kind: 'clip' as const }))
    expect(cutLine(many)).toBe('cut text: t0 (10 px), t1 (11 px), t2 (12 px), t3 (13 px), t4 (14 px), t5 (15 px), and 2 more')
  })
})

describe('measureHiddenTiles', () => {
  afterEach(() => document.body.replaceChildren())

  function fixture() {
    const board = document.createElement('div')
    board.innerHTML = '<div data-wippy-panel-mount data-wippy-panel-active="true"><div class="frame" data-tile-id="sales"></div></div>'
    document.body.append(board)
    const mount = board.firstElementChild as HTMLElement
    const frame = mount.firstElementChild as HTMLElement
    vi.spyOn(board, 'getBoundingClientRect').mockReturnValue(new DOMRect(0, 0, 100, 100))
    vi.spyOn(board, 'scrollWidth', 'get').mockReturnValue(100)
    vi.spyOn(board, 'scrollHeight', 'get').mockReturnValue(100)
    const rect = vi.spyOn(frame, 'getBoundingClientRect').mockReturnValue(new DOMRect(10, 10, 50, 50))
    return { board, mount, frame, rect }
  }

  it.each([
    ['display', 'none', 'not_displayed'],
    ['visibility', 'hidden', 'not_displayed'],
    ['opacity', '0.04', 'transparent'],
  ])('reports %s: %s on a frame or its ancestor', (property, value, reason) => {
    const { board, mount, frame } = fixture()
    for (const element of [frame, mount]) {
      element.style.setProperty(property, value)
      expect(measureHiddenTiles(board)).toEqual([{ tile: 'sales', target: 'tile', reason }])
      element.style.removeProperty(property)
    }
  })

  it('finds an empty inset and a zero-width clipped parent', () => {
    const { board, mount, frame } = fixture()
    frame.style.clipPath = 'inset(50%)'
    const hidden = [{ tile: 'sales', target: 'tile', reason: 'zero_size' }]
    expect(measureHiddenTiles(board)).toEqual(hidden)
    frame.style.clipPath = 'inset(20% 10px)'
    expect(measureHiddenTiles(board)).toEqual([])
    mount.style.overflow = 'clip'
    vi.spyOn(mount, 'getBoundingClientRect').mockReturnValue(new DOMRect(0, 0, 0, 100))
    expect(measureHiddenTiles(board)).toEqual(hidden)
  })

  it('keeps a header control with restored computed visibility', () => {
    const { board, mount, frame } = fixture()
    mount.setAttribute('data-header-controls', '')
    mount.style.visibility = 'hidden'
    frame.style.visibility = 'visible'
    expect(measureHiddenTiles(board)).toEqual([])
  })

  it('keeps a tile that overlaps the clip margin of a zero-width ancestor', () => {
    const { board, mount, rect } = fixture()
    mount.style.overflow = 'clip'
    mount.style.setProperty('overflow-clip-margin', '20px')
    vi.spyOn(mount, 'getBoundingClientRect').mockReturnValue(new DOMRect(0, 0, 0, 100))
    expect(measureHiddenTiles(board)).toEqual([])

    rect.mockReturnValue(new DOMRect(20, 10, 50, 50))
    expect(measureHiddenTiles(board)).toEqual([{ tile: 'sales', target: 'tile', reason: 'zero_size' }])
  })

  it('finds frames inside a board wholly outside its paint host', () => {
    const { board, rect } = fixture()
    const host = document.createElement('div')
    document.body.append(host)
    host.attachShadow({ mode: 'open' }).append(board)
    board.className = 'board'
    vi.spyOn(host, 'getBoundingClientRect').mockReturnValue(new DOMRect(0, 0, 100, 100))
    vi.spyOn(board, 'getBoundingClientRect').mockReturnValue(new DOMRect(-10000, 0, 100, 100))
    rect.mockReturnValue(new DOMRect(-9990, 10, 50, 50))
    expect(measureHiddenTiles(board)).toEqual([{ tile: 'sales', target: 'tile', reason: 'outside_board' }])
  })

  it('finds only the column outside the host when the board is partly visible', () => {
    const { board, rect } = fixture()
    const host = document.createElement('div')
    document.body.append(host)
    host.attachShadow({ mode: 'open' }).append(board)
    board.className = 'board'
    vi.spyOn(host, 'getBoundingClientRect').mockReturnValue(new DOMRect(0, 0, 100, 100))
    vi.spyOn(board, 'getBoundingClientRect').mockReturnValue(new DOMRect(-50, 0, 100, 100))
    rect.mockReturnValue(new DOMRect(-50, 10, 50, 50))
    const visible = document.createElement('div')
    visible.className = 'frame'
    visible.dataset.tileId = 'orders'
    board.append(visible)
    vi.spyOn(visible, 'getBoundingClientRect').mockReturnValue(new DOMRect(0, 10, 50, 50))

    expect(measureHiddenTiles(board)).toEqual([{ tile: 'sales', target: 'tile', reason: 'outside_board' }])
  })

  it('reports subpixel width or height and accepts the threshold values', () => {
    const { board, frame, rect } = fixture()
    frame.style.opacity = '0.05'
    rect.mockReturnValue(new DOMRect(5, 5, 1, 1))
    expect(measureHiddenTiles(board)).toEqual([])
    for (const [width, height] of [[0.9, 20], [20, 0.9]]) {
      rect.mockReturnValue(new DOMRect(5, 5, width, height))
      expect(measureHiddenTiles(board)).toEqual([{ tile: 'sales', target: 'tile', reason: 'zero_size' }])
    }
  })

  it('reports a header control fully outside the board and accepts a partial overlap', () => {
    const { board, mount, rect } = fixture()
    mount.setAttribute('data-header-controls', '')
    rect.mockReturnValue(new DOMRect(99, 10, 50, 50))
    expect(measureHiddenTiles(board)).toEqual([])
    rect.mockReturnValue(new DOMRect(100, 10, 50, 50))
    expect(measureHiddenTiles(board)).toEqual([{ tile: 'sales', target: 'control', reason: 'outside_board' }])
  })

  it('accepts a tile below the fold within the board scroll extent', () => {
    const { board, rect } = fixture()
    board.style.overflowY = 'auto'
    vi.spyOn(board, 'scrollHeight', 'get').mockReturnValue(500)
    rect.mockReturnValue(new DOMRect(10, 300, 50, 50))
    expect(measureHiddenTiles(board)).toEqual([])

    board.scrollTop = 300
    rect.mockReturnValue(new DOMRect(10, -290, 50, 50))
    expect(measureHiddenTiles(board)).toEqual([])
    rect.mockReturnValue(new DOMRect(10, 200, 50, 50))
    expect(measureHiddenTiles(board)).toEqual([{ tile: 'sales', target: 'tile', reason: 'outside_board' }])
  })

  it('keeps a tile that can scroll into the visible host', () => {
    const { board, rect } = fixture()
    const host = document.createElement('div')
    document.body.append(host)
    host.attachShadow({ mode: 'open' }).append(board)
    board.className = 'board'
    board.style.overflowY = 'auto'
    vi.spyOn(host, 'getBoundingClientRect').mockReturnValue(new DOMRect(0, 0, 100, 100))
    vi.spyOn(board, 'clientHeight', 'get').mockReturnValue(100)
    vi.spyOn(board, 'scrollHeight', 'get').mockReturnValue(500)
    rect.mockReturnValue(new DOMRect(10, 300, 50, 50))

    expect(measureHiddenTiles(board)).toEqual([])
  })

  it('reports a tile translated 2000 px below an overflow-clipped board', () => {
    const { board, frame, rect } = fixture()
    board.style.overflow = 'clip'
    frame.style.translate = '0 2000px'
    vi.spyOn(board, 'scrollHeight', 'get').mockReturnValue(2060)
    rect.mockReturnValue(new DOMRect(10, 2010, 50, 50))
    expect(measureHiddenTiles(board)).toEqual([{ tile: 'sales', target: 'tile', reason: 'outside_board' }])
  })

  it('skips inactive and inert layout mounts', () => {
    const { board, mount, frame } = fixture()
    frame.style.display = 'none'
    mount.dataset.wippyPanelActive = 'false'
    expect(measureHiddenTiles(board)).toEqual([])
    mount.dataset.wippyPanelActive = 'true'
    mount.setAttribute('inert', '')
    expect(measureHiddenTiles(board)).toEqual([])
  })
})

describe('hiddenLine', () => {
  it('names the hidden tile or control and its reason', () => {
    expect(hiddenLine([
      { tile: 'sales', target: 'tile', reason: 'transparent' },
      { tile: 'region', target: 'control', reason: 'not_displayed' },
    ])).toBe('Hidden: sales (tile, transparent), region (control, not_displayed)')
  })
})

describe('table rows in inspect', () => {
  afterEach(() => document.body.replaceChildren())

  function scrollingTable() {
    const board = document.createElement('div')
    board.innerHTML = `<div class="frame" data-tile-id="sessions" style="overflow-x:hidden">
      <div style="overflow-x:auto">
        <p data-table-scroll-cue>Scroll horizontally to see all columns</p>
        <div class="dash-table" style="overflow-x:auto;overflow-y:auto">
          <table><tbody><tr><td>First</td></tr><tr><td>Last</td></tr></tbody></table>
        </div>
      </div>
    </div>`
    document.body.append(board)
    const frame = board.querySelector('.frame')!
    const table = board.querySelector<HTMLElement>('.dash-table')!
    const cue = board.querySelector<HTMLElement>('[data-table-scroll-cue]')!
    for (const element of [board, frame, table.parentElement!, table]) {
      vi.spyOn(element, 'getBoundingClientRect').mockReturnValue(new DOMRect(0, 0, 346, 100))
      vi.spyOn(element, 'clientWidth', 'get').mockReturnValue(346)
      vi.spyOn(element, 'clientHeight', 'get').mockReturnValue(100)
      vi.spyOn(element, 'scrollWidth', 'get').mockReturnValue(element === table ? 640 : 346)
    }
    vi.spyOn(cue, 'getBoundingClientRect').mockReturnValue(new DOMRect(0, 0, 346, 20))
    board.querySelectorAll('tr').forEach((row, i) => {
      vi.spyOn(row, 'getBoundingClientRect').mockReturnValue(new DOMRect(0, 20 + i * 30, 640, 30))
    })
    return { board, frame, table, cue }
  }

  it('accepts horizontal table scrolling only with a visible cue and a scrollable viewport', () => {
    const { board, table, cue } = scrollingTable()
    expect(measureCutTiles(board)).toEqual([])
    expect(measureHiddenTiles(board)).toEqual([])

    table.setAttribute('data-table-horizontal-scroll', '')
    cue.style.display = 'none'
    const cut = [{ id: 'sessions', kind: 'clip', px: 294 }]
    expect(measureCutTiles(board)).toEqual(cut)

    cue.style.display = ''
    table.style.overflowX = 'hidden'
    expect(measureCutTiles(board)).toEqual(cut)
  })

  it('reports hidden rows even with a horizontal table scroll cue', () => {
    const { board, table } = scrollingTable()
    vi.spyOn(table, 'clientHeight', 'get').mockReturnValue(60)
    vi.spyOn(table, 'scrollHeight', 'get').mockReturnValue(80)
    expect(measureHiddenTiles(board)).toEqual([{ tile: 'sessions', target: 'table_rows', reason: 'inner_scroll', count: 1 }])
  })

  it('reports overflow outside the table scroll box', () => {
    const { board, frame } = scrollingTable()
    vi.spyOn(frame, 'scrollWidth', 'get').mockReturnValue(366)
    expect(measureCutTiles(board)).toEqual([{ id: 'sessions', kind: 'clip', px: 20 }])
  })

  it.each([
    { name: 'status is off-screen', width: 520, status: 4, scroll: 130, expected: ['Status'] },
    { name: 'more than half the columns are off-screen', width: 260, status: 0, scroll: 0, expected: ['Owner', 'Region', 'Updated'] },
    { name: 'the table fits', width: 650, status: 4, scroll: 0, expected: [] },
    { name: 'status and most columns fit', width: 390, status: 0, scroll: 0, expected: [] },
  ])('checks columns when $name', ({ width, status, scroll, expected }) => {
    const { board, frame, table } = scrollingTable()
    const canvas = document.createElement('div')
    canvas.setAttribute('data-board-canvas', '')
    frame.replaceWith(canvas)
    canvas.append(frame)
    const headers = ['Name', 'Total', 'Owner', 'Region', 'Updated']
      .map((label, index) => index === status ? '<th scope="col" data-status-column>Status</th>' : `<th scope="col">${label}</th>`)
    table.querySelector('table')!.innerHTML = `<thead><tr>${headers.join('')}</tr></thead>`
    vi.spyOn(table, 'clientWidth', 'get').mockReturnValue(width)
    vi.spyOn(table, 'scrollWidth', 'get').mockReturnValue(650)
    table.scrollLeft = scroll
    table.querySelectorAll('th').forEach((header, index) => {
      vi.spyOn(header, 'getBoundingClientRect').mockReturnValue(new DOMRect(index * 130 - scroll, 20, 130, 20))
    })
    expect(measureBandFindings(board, width)).toEqual(expected.length
      ? [{ tile: 'sessions', rule: 'columns_off_screen', columns: expected }]
      : [])
  })

  it('counts clipped rows and reports a constant column and an inaccurate caption', () => {
    const board = document.createElement('div')
    const rows = Array.from({ length: 20 }, (_, i) => `<tr><td>${i}</td><td>Idle</td></tr>`).join('')
    board.innerHTML = `<div data-board-canvas><div class="frame" data-tile-id="sessions"><div class="dash-table" style="overflow:auto"><table><caption>20 most recent sessions</caption><tbody>${rows}</tbody></table></div></div></div>`
    document.body.append(board)
    for (const element of [board, ...board.querySelectorAll('div')]) {
      vi.spyOn(element, 'getBoundingClientRect').mockReturnValue(new DOMRect(0, 0, 390, 170))
      vi.spyOn(element, 'clientHeight', 'get').mockReturnValue(170)
    }
    const table = board.querySelector('.dash-table')!
    board.querySelectorAll('tr').forEach((row, i) => {
      vi.spyOn(row, 'getBoundingClientRect').mockReturnValue(new DOMRect(0, i * 10, 390, 10))
    })
    expect(measureHiddenTiles(board)).toEqual([{ tile: 'sessions', target: 'table_rows', reason: 'inner_scroll', count: 3 }])
    expect(measureBandFindings(board)).toEqual([{ tile: 'sessions', rule: 'constant_column', column: 2 }])
    table.setAttribute('data-table-scroll', '')
    expect(measureHiddenTiles(board)[0]).not.toHaveProperty('scroll_cue')
    const cue = document.createElement('p')
    cue.textContent = 'Scroll to see more rows'
    cue.setAttribute('data-table-scroll-cue', '')
    table.after(cue)
    vi.spyOn(cue, 'getBoundingClientRect').mockReturnValue(new DOMRect(0, 150, 150, 20))
    expect(measureHiddenTiles(board)[0]).toHaveProperty('scroll_cue', true)
    cue.style.display = 'none'
    expect(measureHiddenTiles(board)[0]).not.toHaveProperty('scroll_cue')
    board.querySelector('caption')!.textContent = '21 most recent sessions'
    expect(measureBandFindings(board)).toContainEqual({ tile: 'sessions', rule: 'table_title_count', claimed: 21, shown: 17 })
  })
})

describe('measureTileSpace', () => {
  function measure(height: number, tag = 'div', type = 'kpi', frameHeight = 700, padding = 0, contentBoxHeight = frameHeight) {
    const board = document.createElement('div')
    board.innerHTML = `<div class="frame" data-tile-id="hero" data-tile-type="${type}"><div class="frame__tile"><div></div></div></div>`
    const host = board.querySelector<HTMLElement>('.frame__tile > div')!
    host.style.paddingTop = `${padding}px`
    host.style.paddingBottom = `${padding}px`
    const shadow = host.attachShadow({ mode: 'open' })
    const content = document.createElement(tag)
    shadow.append(content)
    const contentBox = board.querySelector('.frame__tile')
    for (const element of [board, ...board.querySelectorAll('*')])
      vi.spyOn(element, 'getBoundingClientRect').mockReturnValue(new DOMRect(0, 0, 300, element === contentBox ? contentBoxHeight : frameHeight))
    vi.spyOn(content, 'getBoundingClientRect').mockReturnValue(new DOMRect(0, padding, 300, height))
    document.body.append(board)
    try {
      return measureTileSpace(board)
    }
    finally {
      board.remove()
    }
  }

  function measureBand(frameHeight: number, contentHeights: number[], minimum = 0) {
    const board = document.createElement('div')
    const tiles: Record<string, { min_content_height: number }> = {}
    contentHeights.forEach((height, index) => {
      const tile = `kpi${index}`
      tiles[tile] = { min_content_height: minimum }
      const frame = document.createElement('div')
      frame.className = 'frame'
      frame.dataset.tileId = tile
      frame.dataset.tileType = 'kpi'
      frame.innerHTML = '<div class="frame__tile"><div></div></div>'
      board.append(frame)
      for (const element of [frame, frame.firstElementChild!])
        vi.spyOn(element, 'getBoundingClientRect').mockReturnValue(new DOMRect(index * 300, 0, 300, frameHeight))
      vi.spyOn(frame.querySelector('.frame__tile > div')!, 'getBoundingClientRect')
        .mockReturnValue(new DOMRect(index * 300, 0, 300, height))
    })
    vi.spyOn(board, 'getBoundingClientRect').mockReturnValue(new DOMRect(0, 0, 900, frameHeight))
    document.body.append(board)
    try {
      return measureTileSpace(board, tiles).emptyTiles
    }
    finally {
      board.remove()
    }
  }

  it('allows the tallest KPI caption to set the height of three side-by-side tiles', () => {
    expect(measureBand(160, [85, 160, 85])).toEqual([])
  })

  it('allows the tile contract minimum even for a short label', () => {
    expect(measureBand(164, [48], 164)).toEqual([])
  })

  it('reports the spare height in a band once, on its tallest content', () => {
    expect(measureBand(360, [75, 120, 80])).toEqual([{ tile: 'kpi1', empty_px: 240, empty_share: 240 / 360 }])
  })

  it('still reports 180 px below a lone KPI', () => {
    expect(measureBand(700, [520])).toEqual([{ tile: 'kpi0', empty_px: 180, empty_share: 180 / 700 }])
  })

  it('measures markdown spacing for fit without changing the text bounds', () => {
    const board = document.createElement('div')
    board.innerHTML = '<div class="frame" data-tile-id="story" data-tile-type="text"><div class="frame__tile"><div class="dash-text"><p>Text</p></div></div></div>'
    const body = board.querySelector('.frame__tile')!
    const text = body.querySelector<HTMLElement>('.dash-text')!
    vi.spyOn(text, 'clientWidth', 'get').mockReturnValue(300)
    const paragraph = text.firstElementChild!
    for (const element of [board, board.firstElementChild!, body])
      vi.spyOn(element, 'getBoundingClientRect').mockReturnValue(new DOMRect(0, 0, 300, 100))
    vi.spyOn(text, 'getBoundingClientRect').mockReturnValue(new DOMRect(0, 0, 300, 140))
    vi.spyOn(paragraph, 'getBoundingClientRect').mockReturnValue(new DOMRect(0, 25, 300, 80))
    document.body.append(board)
    try {
      expect(measureTileSpace(board).measurements).toMatchObject([
        { tile: 'story', frame_px: 100, content_px: 80, fit_content_px: 140 },
      ])
    }
    finally {
      board.remove()
    }
  })

  it('finds 580 px below a 120 px KPI inside a 700 px frame', () => {
    expect(measure(120).emptyTiles).toEqual([{ tile: 'hero', empty_px: 580, empty_share: 580 / 700 }])
  })

  it('reports the frame and content heights for a KPI, clipped text and a chart', () => {
    expect(measure(180).measurements).toMatchObject([{ tile: 'hero', content_px: 180, frame_px: 700 }])
    expect(measure(180, 'div', 'kpi', 700, 12).measurements).toMatchObject([{ content_px: 204 }])
    expect(measure(360, 'div', 'text', 300).measurements).toMatchObject([{ tile: 'hero', content_px: 360, frame_px: 300 }])
    expect(measure(120, 'div', 'chart').measurements).toEqual([{ tile: 'hero', content_px: null, frame_px: 700, top_px: 0 }])
  })

  it('does not count the frame chrome as empty space when content fills the tile body', () => {
    expect(measure(40, 'div', 'kpi', 100, 0, 40).emptyTiles).toEqual([])
  })

  it('measures the caption, header and rows of a complete table', () => {
    const board = document.createElement('div')
    board.innerHTML = '<div class="frame" data-tile-id="jobs" data-tile-type="table"><div class="frame__tile"><div class="dash-table"><table><caption>Jobs</caption><thead><tr><th>Status</th></tr></thead><tbody><tr><td>Active</td></tr></tbody></table></div></div></div>'
    const elements = [...board.querySelectorAll<HTMLElement>('div, table, th, tbody tr')]
    elements[0].style.marginTop = '0px'
    elements[0].style.marginBottom = '0px'
    const boxes = [[0, 300], [0, 300], [0, 300], [0, 210], [50, 40], [90, 120]]
    vi.spyOn(board, 'getBoundingClientRect').mockReturnValue(new DOMRect(0, 0, 400, 300))
    elements.forEach((element, index) => {
      vi.spyOn(element, 'getBoundingClientRect').mockReturnValue(new DOMRect(0, boxes[index][0], 400, boxes[index][1]))
    })
    vi.spyOn(elements[2], 'clientHeight', 'get').mockReturnValue(300)
    document.body.append(board)
    try {
      expect(measureTileSpace(board)).toEqual({
        measurements: [{ tile: 'jobs', frame_px: 300, content_px: 210, visible_rows_px: 120, top_px: 0, padding_px: 0 }],
        emptyTiles: [{ tile: 'jobs', empty_px: 90, empty_share: 0.3 }],
      })
    }
    finally {
      board.remove()
    }
  })

  it.each([
    { count: 20, full: 460, fit: undefined },
    { count: 120, full: 2460, fit: 1060 },
  ])('measures all $count rows while only 17 are visible', ({ count, full, fit }) => {
    const board = document.createElement('div')
    const rows = '<tr><td>Active</td></tr>'.repeat(count)
    board.innerHTML = `<div class="frame" data-tile-id="jobs" data-tile-type="table"><div class="frame__tile"><div class="dash-table"><table><caption>Jobs</caption><thead><tr><th>Status</th></tr></thead><tbody>${rows}</tbody></table></div></div></div>`
    const frame = board.firstElementChild as HTMLElement
    frame.style.marginTop = '0px'
    frame.style.marginBottom = '0px'
    const tileBody = frame.firstElementChild as HTMLElement
    const viewport = tileBody.firstElementChild as HTMLElement
    const box = (element: Element, top: number, height: number) =>
      vi.spyOn(element, 'getBoundingClientRect').mockReturnValue(new DOMRect(0, top, 400, height))
    box(board, 0, 424)
    box(frame, 0, 424)
    box(tileBody, 24, 400)
    vi.spyOn(tileBody, 'clientHeight', 'get').mockReturnValue(400)
    box(viewport, 24, 400)
    box(viewport.firstElementChild as HTMLTableElement, 24, full)
    const header = viewport.querySelector('th')
    if (!header)
      throw new Error('Missing fixture table header')
    box(header, 44, 40)
    viewport.querySelectorAll('tbody tr').forEach((row, i) => box(row, 84 + 20 * i, 20))
    vi.spyOn(viewport, 'clientHeight', 'get').mockReturnValue(400)
    vi.spyOn(viewport, 'scrollHeight', 'get').mockReturnValue(full)
    document.body.append(board)
    try {
      expect(measureHiddenTiles(board)).toEqual([{ tile: 'jobs', target: 'table_rows', reason: 'inner_scroll', count: count - 17 }])
      const [measurement] = measureTileSpace(board).measurements
      expect(measurement).toMatchObject({ content_px: full, padding_px: 24, visible_rows_px: 340 })
      expect(measurement.fit_content_px).toBe(fit)
    }
    finally {
      board.remove()
    }
  })

  it('skips charts and tables by type or rendering element', () => {
    expect(measure(700, 'canvas').emptyTiles).toEqual([])
    expect(measure(120, 'canvas').emptyTiles).toEqual([])
    expect(measure(120, 'div', 'chart.echarts').emptyTiles).toEqual([])
    expect(measure(120, 'table').emptyTiles).toEqual([])
  })

  it('skips a full frame and applies the independent pixel threshold', () => {
    expect(measure(700).emptyTiles).toEqual([])
    expect(measure(540).emptyTiles).toEqual([])
    expect(measure(539).emptyTiles).toEqual([{ tile: 'hero', empty_px: 161, empty_share: 161 / 700 }])
  })

  it('applies the independent share threshold', () => {
    expect(measure(180, 'div', 'kpi', 300).emptyTiles).toEqual([])
    expect(measure(179, 'div', 'kpi', 300).emptyTiles).toEqual([{ tile: 'hero', empty_px: 121, empty_share: 121 / 300 }])
  })
})

describe('lead chart and wrapped figure findings', () => {
  afterEach(() => {
    document.body.replaceChildren()
    vi.restoreAllMocks()
  })

  function setup() {
    const board = document.createElement('div')
    const canvas = document.createElement('div')
    canvas.setAttribute('data-board-canvas', '')
    board.append(canvas)
    document.body.append(board)
    for (const element of [board, canvas])
      vi.spyOn(element, 'getBoundingClientRect').mockReturnValue(new DOMRect(0, 0, 1440, 1000))
    return (id: string, type: string, box: DOMRect, html = '') => {
      const frame = document.createElement('div')
      frame.className = 'frame'
      frame.dataset.tileId = id
      frame.dataset.tileType = type
      frame.innerHTML = html
      canvas.append(frame)
      vi.spyOn(frame, 'getBoundingClientRect').mockReturnValue(box)
      return { board, frame }
    }
  }

  it('reports desktop chart overflow past 2 px or a visible cue and allows phone scrolling', () => {
    const add = setup()
    const { board, frame } = add('weekly', 'chart.echarts', new DOMRect(0, 0, 480, 282),
      '<div class="dash-chart__viewport"></div><p class="dash-chart__scroll-cue" style="display:none">Scroll horizontally to see the full chart</p>')
    const viewport = frame.children[0]
    const cue = frame.children[1] as HTMLElement
    vi.spyOn(viewport, 'clientWidth', 'get').mockReturnValue(480)
    const scroll = vi.spyOn(viewport, 'scrollWidth', 'get').mockReturnValue(482)
    vi.spyOn(cue, 'clientHeight', 'get').mockReturnValue(20)
    vi.spyOn(cue, 'getBoundingClientRect').mockReturnValue(new DOMRect(0, 250, 300, 20))
    const finding = { tile: 'weekly', rule: 'chart_scroll_desktop' }
    expect(measureBandFindings(board, 1000)).toEqual([])
    scroll.mockReturnValue(483)
    expect(measureBandFindings(board, 1000)).toEqual([finding])
    expect(measureBandFindings(board, 999)).toEqual([])
    scroll.mockReturnValue(480)
    cue.style.display = 'block'
    expect(measureBandFindings(board, 1440)).toEqual([finding])
    expect(measureBandFindings(board, 390)).toEqual([])
  })

  it('finds two stats readings beside a tall support tile and accepts separate strips', () => {
    const add = setup()
    const { board, frame } = add('stats', 'stats', new DOMRect(0, 0, 480, 282), '<dl><dt>Active users</dt><dd>384</dd><dt>Weekly active</dt><dd>312</dd></dl>')
    add('support', 'kpi', new DOMRect(480, 0, 960, 282))
    expect(measureBandFindings(board, 1440)).toEqual([{ tile: 'stats', rule: 'stats_outside_strip' }])
    expect(measureBandFindings(board, 390)).toEqual([])
    vi.mocked(frame.getBoundingClientRect).mockReturnValue(new DOMRect(0, 282, 1440, 164))
    add('other', 'stats', new DOMRect(0, 446, 1440, 164))
    expect(measureBandFindings(board, 1440)).toEqual([])
  })

  it('accepts a short strip beside one number', () => {
    const add = setup()
    const { board } = add('stats', 'stats', new DOMRect(0, 0, 720, 208), '<dl><dt>Active users</dt><dd>384</dd></dl>')
    add('number', 'kpi', new DOMRect(720, 0, 720, 208))
    expect(measureBandFindings(board, 1440)).toEqual([])
    add('chart', 'chart', new DOMRect(720, 0, 720, 208))
    expect(measureBandFindings(board, 1440)).toContainEqual({ tile: 'stats', rule: 'stats_outside_strip' })
  })

  it('accepts a strip beside a table of up to six rows', () => {
    const add = setup()
    const { board } = add('rates', 'stats', new DOMRect(0, 0, 720, 310), '<dl><dt>Euro</dt><dd>0.9317</dd></dl>')
    const { frame } = add('holidays', 'table', new DOMRect(720, 0, 720, 310))
    expect(measureBandFindings(board, 1440)).toEqual([])
    vi.mocked(frame.getBoundingClientRect).mockReturnValue(new DOMRect(720, 0, 720, 341))
    expect(measureBandFindings(board, 1440)).toEqual([{ tile: 'rates', rule: 'stats_outside_strip' }])
  })

  it('accepts a strip that is a list beside a table or a chart', () => {
    const add = setup()
    const { board, frame } = add('rates', 'stats', new DOMRect(0, 0, 720, 400), '<dl class="dash-stats dash-stats--list"><dt>Euro</dt><dd>0.9317</dd></dl>')
    vi.spyOn(frame.children[0], 'clientWidth', 'get').mockReturnValue(720)
    add('trend', 'chart', new DOMRect(720, 0, 720, 400))
    expect(measureBandFindings(board, 1440).filter(({ rule }) => rule === 'stats_outside_strip')).toEqual([])
  })

  it('finds a rail beside a 2×2 chart grid and accepts the reference lead row', () => {
    const add = setup()
    const { board, frame: rail } = add('story', 'text', new DOMRect(0, 0, 292, 380))
    const { frame: notes } = add('notes', 'text', new DOMRect(0, 380, 292, 380))
    const { frame: daily } = add('daily', 'chart.echarts', new DOMRect(292, 0, 574, 380))
    add('weekly', 'chart', new DOMRect(866, 0, 574, 380))
    add('segments', 'chart', new DOMRect(292, 380, 574, 380))
    add('cost', 'chart', new DOMRect(866, 380, 574, 380))
    const missing = [{ tile: 'daily', rule: 'no_lead_chart' }]
    expect(measureBandFindings(board, 1440)).toEqual(missing)
    expect(measureBandFindings(board, 999, true)).toEqual([])
    rail.remove()
    notes.remove()
    expect(measureBandFindings(board, 1440)).toEqual([])
    expect(measureBandFindings(board, 1440, true)).toEqual(missing)
    vi.mocked(daily.getBoundingClientRect).mockReturnValue(new DOMRect(292, 0, 1148, 380))
    expect(measureBandFindings(board, 1440, true)).toEqual([])
  })

  it('measures a short hand-written rail against the analysis beside it', () => {
    const add = setup()
    const { board, frame } = add('hero', 'kpi', new DOMRect(0, 0, 292, 460), '<div class="dash-kpi dash-kpi--hero"></div>')
    add('daily', 'chart', new DOMRect(292, 0, 1148, 460))
    add('weekly', 'chart', new DOMRect(292, 700, 1148, 388))
    for (const child of frame.children)
      vi.spyOn(child, 'clientWidth', 'get').mockReturnValue(200)
    expect(measureBandFindings(board, 1440)).toEqual([
      { tile: 'hero', rule: 'rail_short', rail_px: 460, analysis_px: 1088 },
    ])
    add('method', 'text', new DOMRect(0, 460, 292, 180))
    expect(measureBandFindings(board, 1440)).toEqual([])
  })

  it('finds bare KPIs only beside a KPI with details in the same band', () => {
    const add = setup()
    const { board } = add('users', 'kpi', new DOMRect(0, 0, 480, 265), '<div class="dash-kpi"></div>')
    add('sessions', 'kpi', new DOMRect(480, 0, 480, 265), '<div class="dash-kpi"><div class="dash-kpi__comparison"></div></div>')
    expect(measureBandFindings(board, 1440)).toEqual([])
    add('spend', 'kpi', new DOMRect(960, 0, 480, 265), '<div class="dash-kpi"><dl class="dash-kpi__details"></dl></div>')
    for (const child of board.querySelectorAll<HTMLElement>('.dash-kpi, .dash-kpi > *'))
      vi.spyOn(child, 'clientWidth', 'get').mockReturnValue(200)
    const range = document.createRange()
    vi.spyOn(document, 'createRange').mockReturnValue(range)
    vi.spyOn(range, 'getClientRects').mockReturnValue([] as unknown as DOMRectList)
    expect(measureBandFindings(board, 1440)).toEqual([
      { tile: 'users', rule: 'bare_kpi', tiles: ['users', 'sessions', 'spend'] },
    ])
  })

  it('does not treat a KPI beside two charts in one row as a rail', () => {
    const add = setup()
    const { board } = add('reading', 'kpi', new DOMRect(0, 0, 480, 380))
    add('daily', 'chart', new DOMRect(480, 0, 480, 380))
    add('weekly', 'chart', new DOMRect(960, 0, 480, 380))
    expect(measureBandFindings(board, 1440)).toEqual([])
  })

  it('reports the members of a bare KPI band and exempts side readings', () => {
    const add = setup()
    const html = '<div class="dash-kpi"><p class="dash-kpi__value">42</p></div>'
    const { board, frame: first } = add('calls', 'kpi', new DOMRect(0, 0, 350, 200), html)
    const { frame: second } = add('tokens', 'kpi', new DOMRect(350, 0, 350, 200), html)
    for (const child of board.querySelectorAll<HTMLElement>('.dash-kpi, .dash-kpi__value'))
      vi.spyOn(child, 'clientWidth', 'get').mockReturnValue(70)
    const range = document.createRange()
    vi.spyOn(document, 'createRange').mockReturnValue(range)
    vi.spyOn(range, 'getClientRects').mockReturnValue([new DOMRect(0, 0, 70, 50)] as unknown as DOMRectList)
    expect(measureBandFindings(board, 700)).toEqual([
      { tile: 'calls', rule: 'lone_numbers', percent: 20, tiles: ['calls', 'tokens'] },
    ])
    first.dataset.compositionSide = 'true'
    second.dataset.compositionSide = 'true'
    expect(measureBandFindings(board, 700)).toEqual([])
  })

  it.each(['1,240,000', '<span>1,240,000</span>'])('ignores a KPI unit on a second line after %s', (value) => {
    const { board } = setup()('reading', 'kpi', new DOMRect(0, 0, 292, 500),
      `<p class="dash-kpi__value" style="line-height: 80px"><span class="dash-kpi__affix">Total</span>${value}<span class="dash-kpi__affix">calls</span></p>`)
    const range = document.createRange()
    vi.spyOn(document, 'createRange').mockReturnValue(range)
    vi.spyOn(range, 'getClientRects').mockImplementation(() => [
      new DOMRect(0, range.startContainer.textContent === 'calls' ? 100 : 0, 200, 80),
    ] as unknown as DOMRectList)
    expect(measureBandFindings(board, 1440)).toEqual([])
  })

  it.each([
    ['kpi', '<p class="dash-kpi__value"><span>1240000</span></p>'],
    ['stats', '<div class="dash-stats__item"><dd>1240000</dd></div>'],
  ])('reports multiple text lines in a %s value', (type, html) => {
    const { board, frame } = setup()('reading', type, new DOMRect(0, 0, 292, 500), html)
    for (const child of frame.querySelectorAll<HTMLElement>('*'))
      vi.spyOn(child, 'clientWidth', 'get').mockReturnValue(248)
    const range = document.createRange()
    const rects = vi.spyOn(range, 'getClientRects')
    vi.spyOn(document, 'createRange').mockReturnValue(range)
    rects.mockReturnValue([new DOMRect(0, 0, 248, 125), new DOMRect(0, 118, 168, 125)] as unknown as DOMRectList)
    expect(measureBandFindings(board, 1440)).toEqual([{ tile: 'reading', rule: 'wrapped_figure', value: '1240000', narrower: true }])
    vi.mocked(frame.getBoundingClientRect).mockReturnValue(new DOMRect(0, 0, 1440, 500))
    expect(measureBandFindings(board, 1440)).toEqual([{ tile: 'reading', rule: 'wrapped_figure', value: '1240000' }])
    rects.mockReturnValue([new DOMRect(0, 0, 247, 64)] as unknown as DOMRectList)
    expect(measureBandFindings(board, 1440)).toEqual([])
  })
})

describe('measureComposition', () => {
  afterEach(() => document.body.replaceChildren())

  it('finds the largest KPI value and excludes full-width tables, time charts, stats and the closing note', () => {
    const board = document.createElement('div')
    const frame = (id: string, type: string, width: number, focal = 0) => {
      const reading = focal ? `<span class="dash-kpi__value" style="font-size:${focal}px">38%</span>` : ''
      return `<div class="frame" data-tile-id="${id}" data-tile-type="${type}" data-width="${width}">${reading}</div>`
    }
    board.innerHTML = `<div data-board-canvas>
      ${frame('hero', 'kpi', 292, 112)}${frame('peer', 'kpi', 1440, 30)}
      ${frame('table', 'table', 1440)}${frame('month', 'chart.echarts', 1440)}
      ${frame('stats', 'stats', 1440)}${frame('note', 'text', 1440)}
    </div>`
    document.body.append(board)
    vi.spyOn(board, 'getBoundingClientRect').mockReturnValue(new DOMRect(0, 0, 1440, 1000))
    vi.spyOn(board.firstElementChild!, 'getBoundingClientRect').mockReturnValue(new DOMRect(0, 0, 1440, 1000))
    for (const [index, panel] of [...board.querySelectorAll<HTMLElement>('.frame')].entries()) {
      vi.spyOn(panel, 'getBoundingClientRect').mockReturnValue(new DOMRect(0, index * 100, Number(panel.dataset.width), 90))
      const value = panel.querySelector<HTMLElement>('.dash-kpi__value')
      if (value)
        vi.spyOn(value, 'clientHeight', 'get').mockReturnValue(40)
    }
    board.querySelector('[data-tile-id="month"]')?.setAttribute('data-time-chart', 'true')
    expect(measureComposition(board)).toEqual({ focal_px: 112, focal_tile: 'hero', single_rows: 1 })
    board.querySelector('[data-tile-id="hero"]')!.remove()
    expect(measureComposition(board)).toEqual({ focal_px: 30, focal_tile: 'peer', single_rows: 1 })
  })

  it.each([
    ['a number and its main chart', ['kpi', 'chart'], 1],
    ['a number, its main chart and the closing note', ['kpi', 'chart', 'text'], 1],
    ['a note between other tiles', ['text', 'kpi', 'chart'], 2],
    ['two charts under a number', ['kpi', 'chart', 'chart.echarts'], 2],
    ['a time chart, then another chart', ['kpi', 'time', 'chart'], 2],
    ['a chart before a number', ['chart', 'kpi'], 2],
    ['two numbers and a chart', ['kpi', 'kpi', 'chart'], 2],
    ['two notes at the end', ['kpi', 'chart', 'text', 'text'], 2],
    ['a note above a row of two charts', ['kpi', 'text', 'half'], 2],
  ])('counts %s', (_, types, rows) => {
    const board = document.createElement('div')
    board.innerHTML = `<div data-board-canvas>${types.map((type, i) =>
      `<div class="frame" data-tile-id="t${i}" data-tile-type="${type === 'time' ? 'chart' : type}"${type === 'time' ? ' data-time-chart="true"' : ''}></div>`).join('')}</div>`
    document.body.append(board)
    for (const element of [board, board.firstElementChild!])
      vi.spyOn(element, 'getBoundingClientRect').mockReturnValue(new DOMRect(0, 0, 1440, 1000))
    for (const [index, panel] of [...board.querySelectorAll<HTMLElement>('.frame')].entries())
      vi.spyOn(panel, 'getBoundingClientRect').mockReturnValue(new DOMRect(0, index * 100, panel.dataset.tileType === 'half' ? 700 : 1440, 90))
    expect(measureComposition(board).single_rows).toBe(rows)
  })
})

describe('measureRepeatedFigures', () => {
  afterEach(() => document.body.replaceChildren())

  function build(tiles: { id: string, type: string, html: string }[]) {
    const board = document.createElement('div')
    board.innerHTML = `<div data-board-canvas>${tiles.map(tile => `<div class="frame" data-tile-id="${tile.id}" data-tile-type="${tile.type}">${tile.html}</div>`).join('')}</div>`
    document.body.append(board)
    vi.spyOn(board, 'getBoundingClientRect').mockReturnValue(new DOMRect(0, 0, 1440, 2000))
    for (const [index, frame] of [...board.querySelectorAll<HTMLElement>('.frame')].entries()) {
      vi.spyOn(frame, 'getBoundingClientRect').mockReturnValue(new DOMRect(0, index * 100, 400, 90))
      for (const element of frame.querySelectorAll('*')) {
        vi.spyOn(element, 'getBoundingClientRect').mockReturnValue(new DOMRect(0, index * 100, 400, 20))
        vi.spyOn(element, 'clientWidth', 'get').mockReturnValue(400)
        vi.spyOn(element, 'clientHeight', 'get').mockReturnValue(20)
      }
    }
    return board
  }
  const kpi = (value: string, details = '') => `<span class="dash-kpi__value">${value}</span><div class="dash-kpi__details">${details}</div>`

  it('keeps repeated KPI figures up to 64 UTF-8 bytes', () => {
    const within = 'é'.repeat(32)
    const oversized = '1' + within
    const board = build([
      { id: 'within', type: 'kpi', html: kpi(within) },
      { id: 'oversized', type: 'kpi', html: kpi(oversized) },
      { id: 'story', type: 'text', html: `<p>${within} / ${oversized}</p>` },
    ])
    expect(measureRepeatedFigures(board)).toEqual([{ figure: within, tile: 'within', other_tile: 'story' }])
  })

  it('names a KPI value that a text tile or another tile shows again, and ignores its own details', () => {
    const board = build([
      { id: 'hero', type: 'kpi', html: kpi('1,240,000', '<span>1,240,000 last year</span>') },
      { id: 'story', type: 'text', html: '<p>Volume reached 1,240,000 calls.</p>' },
      { id: 'strip', type: 'stats', html: '<span>Volume 1,240,000</span>' },
    ])
    expect(measureRepeatedFigures(board)).toEqual([
      { figure: '1,240,000', tile: 'hero', other_tile: 'story' },
      { figure: '1,240,000', tile: 'hero', other_tile: 'strip' },
    ])
  })

  it('finds the figure in the details of another KPI and in a stats item, and drops thin spaces', () => {
    const board = build([
      { id: 'sessions', type: 'kpi', html: kpi('84\u2009500') },
      { id: 'spend', type: 'kpi', html: kpi('$9,120', '<span>84\u2009500 sessions</span><span>$9,120</span>') },
      { id: 'strip', type: 'stats', html: '<span>Sessions 84,500</span>' },
    ])
    expect(measureRepeatedFigures(board)).toEqual([{ figure: '84500', tile: 'sessions', other_tile: 'spend' }])
  })

  it('matches a KPI with a narrow nonbreaking affix space against ordinary prose', () => {
    const board = build([
      { id: 'hero', type: 'kpi', html: kpi('1,240,000\u202Fcalls') },
      { id: 'story', type: 'text', html: '<p>Volume reached 1,240,000 calls.</p>' },
    ])
    expect(measureRepeatedFigures(board)).toEqual([
      { figure: '1,240,000 calls', tile: 'hero', other_tile: 'story' },
    ])
  })

  it('skips short values and whole numbers below 100, and does not match inside a longer figure', () => {
    const board = build([
      { id: 'a', type: 'kpi', html: kpi('42') },
      { id: 'b', type: 'kpi', html: kpi('7%') },
      { id: 'c', type: 'kpi', html: kpi('38%') },
      { id: 'note', type: 'text', html: '<p>42 teams, 7% of 138% and 38%x.</p>' },
    ])
    expect(measureRepeatedFigures(board)).toEqual([])
  })

  it('names no figure of the hero on a reference-like page, only the repeats of the sessions card and the strip', () => {
    const board = build([
      { id: 'hero', type: 'kpi', html: kpi('+38%', '<span>1,240,000 calls</span><span>Last quarter 899,000</span>') },
      { id: 'sessions', type: 'kpi', html: kpi('84,500', '<span>384 teams</span><span>Last month 80,100</span>') },
      { id: 'strip', type: 'stats', html: '<span>Sessions 84,500</span><span>Teams 384</span>' },
      { id: 'method', type: 'text', html: '<p>How we count calls and sessions.</p>' },
    ])
    expect(measureRepeatedFigures(board)).toEqual([{ figure: '84,500', tile: 'sessions', other_tile: 'strip' }])
  })

  it('treats a leading sign as part of the figure', () => {
    const board = build([
      { id: 'a', type: 'kpi', html: kpi('38%') },
      { id: 'b', type: 'kpi', html: kpi('+38%') },
      { id: 'note', type: 'text', html: '<p>Down \u221238% and up +38% since May.</p>' },
      { id: 'plain', type: 'text', html: '<p>Down \u221238% only.</p>' },
    ])
    expect(measureRepeatedFigures(board)).toEqual([{ figure: '+38%', tile: 'b', other_tile: 'note' }])
  })

  it('names every tile that repeats a value, a text tile first', () => {
    const board = build([
      { id: 'hero', type: 'kpi', html: kpi('1,240,000') },
      { id: 'strip', type: 'stats', html: '<span>1,240,000 calls</span>' },
      { id: 'story', type: 'text', html: '<p>1,240,000 calls in total.</p>' },
      { id: 'other', type: 'kpi', html: kpi('$5,000', '<span>1,240,000 calls</span>') },
    ])
    expect(measureRepeatedFigures(board)).toEqual([
      { figure: '1,240,000', tile: 'hero', other_tile: 'story' },
      { figure: '1,240,000', tile: 'hero', other_tile: 'strip' },
      { figure: '1,240,000', tile: 'hero', other_tile: 'other' },
    ])
  })

  it('names a pair of KPIs with the same value once', () => {
    const board = build([
      { id: 'a', type: 'kpi', html: kpi('38%') },
      { id: 'b', type: 'kpi', html: kpi('38%') },
    ])
    expect(measureRepeatedFigures(board)).toEqual([{ figure: '38%', tile: 'a', other_tile: 'b' }])
  })
})

describe('measureBoardHeight', () => {
  afterEach(() => document.body.replaceChildren())

  it('is the distance from the canvas top to the lowest visible tile', () => {
    const board = document.createElement('div')
    board.innerHTML = '<div data-board-canvas><div class="frame" data-tile-id="a"></div><div class="frame" data-tile-id="b"></div></div>'
    document.body.append(board)
    vi.spyOn(board, 'getBoundingClientRect').mockReturnValue(new DOMRect(0, 0, 1440, 2000))
    vi.spyOn(board.firstElementChild!, 'getBoundingClientRect').mockReturnValue(new DOMRect(0, 10, 1440, 2000))
    const frames = board.querySelectorAll<HTMLElement>('.frame')
    vi.spyOn(frames[0]!, 'getBoundingClientRect').mockReturnValue(new DOMRect(0, 10, 400, 300))
    vi.spyOn(frames[1]!, 'getBoundingClientRect').mockReturnValue(new DOMRect(0, 310, 400, 640.4))
    expect(measureBoardHeight(board)).toBe(940)
  })
})

describe('inspect spacing and reading hierarchy', () => {
  afterEach(() => document.body.replaceChildren())

  function boardAt(width: number) {
    const board = document.createElement('div')
    board.innerHTML = '<div data-board-canvas></div>'
    const canvas = board.firstElementChild!
    document.body.append(board)
    for (const element of [board, canvas])
      vi.spyOn(element, 'getBoundingClientRect').mockReturnValue(new DOMRect(0, 0, width, 4000))
    function tile(id: string, type: string, box: DOMRect, html = '', surface = 'card', slot?: DOMRect) {
      const frame = document.createElement('div')
      Object.assign(frame.dataset, { tileId: id, tileType: type, surfaceBase: surface })
      frame.className = 'frame'
      frame.innerHTML = html
      if (slot) {
        const mount = document.createElement('div')
        mount.dataset.wippyPanelMount = ''
        mount.append(frame)
        canvas.append(mount)
        vi.spyOn(mount, 'getBoundingClientRect').mockReturnValue(slot)
      }
      else {
        canvas.append(frame)
      }
      vi.spyOn(frame, 'getBoundingClientRect').mockReturnValue(box)
      for (const child of frame.querySelectorAll<HTMLElement>('*'))
        vi.spyOn(child, 'clientHeight', 'get').mockReturnValue(32)
    }
    return { board, tile }
  }

  const kpi = (size: string, px: number, caption = '') => `<div class="dash-kpi dash-kpi--${size}">
    <span class="dash-kpi__value" style="font-size:${px}px">123</span><p class="dash-kpi__caption">${caption}</p></div>`

  it('finds the hole above the T264 strip using its stored 274 px plain support band', () => {
    // transcript.json build.stored.spec, large tree: 935 px story, 274 px spend/sessions, 166 px stats.
    const { board, tile } = boardAt(1440)
    tile('spend', 'kpi', new DOMRect(0, 935, 708, 274), '', 'plain')
    tile('sessions', 'kpi', new DOMRect(732, 935, 708, 274), '', 'plain')
    tile('stats', 'stats', new DOMRect(0, 1233, 1440, 166), '', 'plain')
    const contentEnds = new Map([['spend', 1059], ['sessions', 1059]])
    expect(measureBandFindings(board, 1440, true, contentEnds)).toContainEqual({ tile: 'stats', rule: 'hole', px: 116 })
  })

  it('allows the frame and gutter up to the 32 px limit', () => {
    const { board, tile } = boardAt(1024)
    tile('spend', 'kpi', new DOMRect(0, 0, 500, 300), '', 'plain')
    tile('sessions', 'kpi', new DOMRect(524, 0, 500, 300))
    tile('stats', 'stats', new DOMRect(0, 356, 1024, 164))
    const contentEnds = new Map([['spend', 234]])
    expect(measureBandFindings(board, 1024, false, contentEnds)).toEqual([])
    contentEnds.set('spend', 233)
    expect(measureBandFindings(board, 1024, false, contentEnds)).toEqual([{ tile: 'spend', rule: 'hole', px: 33 }])
  })

  it('measures a plain tile that occupies its own band', () => {
    const { board, tile } = boardAt(390)
    tile('note', 'text', new DOMRect(0, 0, 390, 240), '', 'plain')
    expect(measureBandFindings(board, 390, false, new Map([['note', 170]])))
      .toEqual([{ tile: 'note', rule: 'hole', px: 36 }])
  })

  it('allows an independent story rail to end after half the adjacent analysis', () => {
    const { board, tile } = boardAt(1440)
    tile('story', 'text', new DOMRect(0, 0, 292, 300), '', 'plain')
    tile('daily', 'chart', new DOMRect(316, 0, 1124, 600))
    const contentEnds = new Map([['story', 266]])
    expect(measureBandFindings(board, 1440, true, contentEnds)).toEqual([])
    expect(measureBandFindings(board, 1440, false, contentEnds)).toContainEqual({ tile: 'story', rule: 'hole', px: 300 })
  })

  it('finds a repeated caption and note across tiles', () => {
    const { board, tile } = boardAt(1024)
    tile('headline', 'kpi', new DOMRect(0, 0, 1024, 300), kpi('hero', 104, 'Calls increased this month.'))
    tile('note', 'text', new DOMRect(0, 324, 1024, 100), '<p>Calls <strong>increased</strong> this month. This note gives context.</p>')
    expect(measureBandFindings(board)).toContainEqual({
      tile: 'note', other_tile: 'headline', rule: 'repeated_sentence', value: 'Calls increased this month.',
    })
  })

  it.each([[1000, 95, true], [1000, 96, false], [390, 71, true], [390, 72, false], [800, 71, false]])(
    'checks the focal ratio at %i px with a %i px hero',
    (width, hero, weak) => {
      const { board, tile } = boardAt(width)
      tile('growth', 'kpi', new DOMRect(0, 0, width, 320), kpi('hero', hero))
      tile('spend', 'kpi', new DOMRect(0, 344, width, 320), kpi('support', 48))
      expect(measureBandFindings(board, width).some(finding => finding.rule === 'weak_focal_ratio')).toBe(weak)
    },
  )

  it.each([[1440, 109.12], [1024, 109.12], [390, 90]])(
    'keeps the Ultraviolet reference panel geometry clean at %i px',
    (width, hero) => {
      // Project the xl, laptop and sm trees from demo_actor/ultraviolet.lua.
      // Happy DOM needs explicit rectangles and font sizes for the inspect measurements.
      const { board, tile } = boardAt(width)
      const note = '<p>Data through 25 Nov 2026 UTC; refresh only. Weeks 31 Aug to 22 Nov; partial weeks omitted.</p>'
        + '<p>Equal 90-day totals; rounded growth. Disjoint token kinds; scenario costs, not provider prices.</p>'
        + '<p>Model filters calls, cost, tokens and cache share; others stay All models. Source: demo-ultraviolet-v1.</p>'
      const panels: Record<string, { type: string, html?: string }> = {
        growth: { type: 'kpi', html: kpi('hero', hero, 'AI use is expanding.') },
        supporting: { type: 'text', html: note },
        daily: { type: 'chart.echarts' },
        weekly: { type: 'chart.echarts' },
        adoption: { type: 'chart.echarts' },
        spend: { type: 'kpi', html: kpi('support', 48, 'Scenario cost.') },
        sessions: { type: 'kpi', html: kpi('support', 48) },
        tokens: { type: 'chart' },
        stats: { type: 'stats' },
      }
      const place = (id: string, x: number, y: number, w: number, h: number) => {
        // The frame leaves 12 px at either edge of a slot.
        tile(id, panels[id].type, new DOMRect(x + 12, y + 12, w - 24, h - 24), panels[id].html, 'card', new DOMRect(x, y, w, h))
      }
      if (width === 390) {
        let y = 0
        for (const [id, height] of [
          ['growth', 348], ['daily', 388], ['weekly', 388], ['adoption', 388], ['spend', 348],
          ['sessions', 444], ['tokens', 428], ['stats', 362], ['supporting', 280],
        ] as const) {
          place(id, 0, y, width, height)
          y += height
        }
      }
      else {
        place('growth', 0, 0, 292, 424)
        place('supporting', 0, 424, 292, 340)
        place('daily', 292, 0, width - 292, 388)
        if (width === 1440) {
          place('weekly', 292, 388, width - 576, 388)
          place('adoption', width - 284, 388, 284, 388)
          for (const [index, id] of ['spend', 'sessions', 'tokens'].entries())
            place(id, index * width / 3, 776, width / 3, 444)
          place('stats', 0, 1220, width, 164)
        }
        else {
          place('weekly', 292, 388, width - 292, 388)
          place('spend', 0, 776, width / 2, 444)
          place('tokens', width / 2, 776, width / 2, 444)
          place('sessions', 0, 1220, width / 2, 444)
          place('adoption', width / 2, 1220, width / 2, 444)
          place('stats', 0, 1664, width, 164)
        }
      }
      const newRules = ['hole', 'weak_focal_ratio', 'repeated_sentence']
      expect(measureBandFindings(board, width).filter(finding => newRules.includes(finding.rule))).toEqual([])
    },
  )
})
