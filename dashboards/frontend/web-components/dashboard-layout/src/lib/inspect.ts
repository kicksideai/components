// SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
/**
 * Inspect mode of the board (board contract, "Inspect mode"). The attribute `inspect-width` draws the
 * whole board at a fixed width. The pure helpers sit here. The two that read the DOM take the element
 * as an argument, so a browser test can call them.
 */

export { themeOf } from './theme'

/** The narrowest width of inspect mode: the narrowest canvas of a board with the default frame. */
export const INSPECT_MIN = 364
export const INSPECT_MAX = 3840

/**
 * The fixed width that an attribute value asks for: a whole number of pixels from 364 to 3840, as text or as a
 * number. Anything else (missing, empty, a unit, a fraction, a number outside the range) is no inspect mode.
 */
export function parseInspectWidth(value: unknown): number | null {
  let width: number
  if (typeof value === 'number') {
    width = value
  }
  else if (typeof value === 'string' && /^\d{1,5}$/.test(value.trim())) {
    width = Number(value.trim())
  }
  else {
    return null
  }
  return Number.isInteger(width) && width >= INSPECT_MIN && width <= INSPECT_MAX ? width : null
}

/** The page revision as text for the bar, `unknown` when the page app passed none. */
export function revisionText(value: unknown): string {
  if (typeof value === 'number' && Number.isFinite(value))
    return String(value)
  return typeof value === 'string' && value.trim() !== '' ? value.trim() : 'unknown'
}

export interface CutTile {
  id: string
  /** How far the content reaches past its box, at the bottom or at the right, in pixels. */
  px: number
  /** `clip`: content that a box hides or scrolls. `ellipsis`: a line that ends in an ellipsis. */
  kind: 'clip' | 'ellipsis'
}

/** Scroll sizes are whole numbers, so a renderer's rounding can show as 1 px. */
const CUT_TOLERANCE = 2
/** Their insides are drawing surfaces, not text that a box can cut. */
const SKIPPED_TAGS = new Set(['IFRAME', 'SCRIPT', 'STYLE', 'TEMPLATE', 'CANVAS', 'SVG'])

/**
 * The board's own chrome is not tile content: the loading bar (its stripe moves out of its box on purpose)
 * and the footer line (its text ends in an ellipsis by design).
 */
function isFrameChrome(element: Element): boolean {
  return element.classList.contains('frame__bar') || element.hasAttribute('data-frame-footer') || element.classList.contains('frame__footer')
}

/**
 * A box of 1 px by 1 px or less shows nothing. This is how text for screen readers is hidden on purpose
 * (`dash-sr-only`: 1 px, `overflow: hidden`, a clip), and it holds all of the text of a chart or a delta.
 * The box and everything in it are skipped.
 */
function isVisuallyHidden(element: Element): boolean {
  const html = element as HTMLElement
  return html.clientWidth <= 1 && html.clientHeight <= 1
}

export interface Walked {
  element: Element
  /** True when a box above the element, below the frame, scrolls (`overflow: auto` or `scroll`). */
  inScroller: boolean
}

/**
 * The children that a walk visits below an element. The plain walk visits the children of an open shadow root and
 * then the light children. The flat walk follows the flat tree that a viewer sees: a host shows its shadow root
 * only, a `<slot>` shows the elements assigned to it (its own children when nothing is assigned), so a slotted
 * element is visited once, at its slot, and an element that no slot takes (it draws nothing) is not visited.
 */
function walkedChildren(start: Element, flat: boolean): Element[] {
  if (!flat)
    return [...(start.shadowRoot?.children ?? []), ...start.children]
  if (start.localName === 'slot') {
    // Any assigned node, also a text node, replaces the fallback content of the slot.
    const assigned = (start as HTMLSlotElement).assignedNodes()
    return assigned.length ? assigned.filter((node): node is Element => node.nodeType === 1) : [...start.children]
  }
  return [...(start.shadowRoot?.children ?? start.children)]
}

/**
 * The flat walk keeps the boxes that draw something. A box of 1 px by 1 px or less shows nothing (a probe, the text
 * for screen readers), and `display: none` draws nothing. `display: contents` has no box of its own (a `<slot>` is one)
 * but its children draw, and an inline element has no client size but has a rectangle, so neither counts as hidden.
 */
function isHiddenInFlatTree(element: Element): boolean {
  const display = getComputedStyle(element).display
  if (display === 'none')
    return true
  if (display === 'contents')
    return false
  const box = element.getBoundingClientRect()
  return box.width <= 1 && box.height <= 1
}

/**
 * Each element below `start` in the composed tree, in document order, and `start` itself. With `flat`, the walk
 * follows slots (see `walkedChildren`) and finds inline and `display: contents` elements, as the outline needs.
 */
export function* composedElements(start: Element, inScroller = false, flat = false): Generator<Walked> {
  yield { element: start, inScroller }
  const style = getComputedStyle(start)
  const scrolls = ['auto', 'scroll'].includes(style.overflowX) || ['auto', 'scroll'].includes(style.overflowY)
  for (const child of walkedChildren(start, flat)) {
    if (SKIPPED_TAGS.has(child.tagName.toUpperCase()) || isFrameChrome(child) || (flat ? isHiddenInFlatTree(child) : isVisuallyHidden(child)))
      continue
    yield* composedElements(child, inScroller || scrolls, flat)
  }
}

/**
 * How far the content of one element reaches past its box, at the bottom or at the right, and the part of
 * it that a viewer cannot reach. Rules for an axis:
 * - `overflow: hidden` or `clip` (also a line clamp and an ellipsis): the content is hidden with no way to reach
 *   it. It counts.
 * - `overflow: auto` or `scroll`: a viewer can scroll to the content, so it does not count. The one exception is
 *   the tile's own scroll box, the first one below the frame. A screenshot does not show its scrollbar, and the
 *   tile contract (section 5.5) lets a tile scroll there only when its content is taller than its place.
 * - A chart viewport that scrolls sideways by design, or a table viewport with a visible cue, does not count
 *   at the right. Table rows are measured separately by `measureHiddenTiles`.
 * A line that ends in an ellipsis counts, as `ellipsis`.
 */
export function cutOf(element: Element, inScroller = false, verticalOnly = false): { px: number, kind: CutTile['kind'] } {
  const html = element as HTMLElement
  const none = { px: 0, kind: 'clip' as const }
  const style = getComputedStyle(html)
  const hides = (value: string) => value === 'hidden' || value === 'clip'
  const scrolls = (value: string) => value === 'auto' || value === 'scroll'
  const table = html.classList.contains('dash-table')
  const reachX = hides(style.overflowX) || ((!inScroller || table) && scrolls(style.overflowX))
  const reachY = hides(style.overflowY) || (!inScroller && scrolls(style.overflowY))
  if (!reachX && !reachY)
    return none
  if (html.clientWidth === 0 && html.clientHeight === 0)
    return none
  const bottom = reachY && !table ? html.scrollHeight - html.clientHeight : 0
  let right = !verticalOnly && reachX ? html.scrollWidth - html.clientWidth : 0
  if (right > CUT_TOLERANCE && (html.classList.contains('dash-chart__viewport--scrolls')
    || (table && scrolls(style.overflowX) && hasTableScrollCue(html))))
    right = 0
  const ellipsis = style.textOverflow === 'ellipsis'
  if (right > bottom && right > 0)
    return { px: right, kind: ellipsis ? 'ellipsis' : 'clip' }
  return bottom > 0 ? { px: bottom, kind: 'clip' } : none
}

/**
 * The tiles whose content is cut. For each tile frame in `root`, the frame and everything below it (also inside
 * shadow roots) is measured, so a box between the frame and the tile counts as much as the tile. A tile is listed
 * when a box hides content that a viewer cannot reach (see `cutOf`), by more than 2 px. Text for screen readers,
 * drawing surfaces and boxes that a viewer can scroll are not cut text. The result is in document order.
 */
export function measureCutTiles(root: ParentNode): CutTile[] {
  const found: CutTile[] = []
  for (const frame of root.querySelectorAll<HTMLElement>('.frame[data-tile-id]')) {
    const id = frame.dataset.tileId
    if (!id)
      continue
    let worst: { px: number, kind: CutTile['kind'] } = { px: 0, kind: 'clip' }
    for (const { element, inScroller } of composedElements(frame)) {
      const cut = cutOf(element, inScroller)
      if (cut.px > worst.px)
        worst = cut
    }
    if (worst.px > CUT_TOLERANCE)
      found.push({ id, px: Math.round(worst.px), kind: worst.kind })
  }
  return found
}

export type HiddenFinding = {
  tile: string
  target: 'tile' | 'control'
  reason: 'not_displayed' | 'zero_size' | 'transparent' | 'outside_board'
} | {
  tile: string
  target: 'table_rows'
  reason: 'inner_scroll'
  count: number
  scroll_cue?: true
}

function clipsCollapsedAxis(overflow: string, from: number, to: number, edge: number, clipMargin: number): boolean {
  if (overflow === 'hidden')
    return true
  return overflow === 'clip' && (clipMargin === 0 || to <= edge - clipMargin || from >= edge + clipMargin)
}

function outside(box: DOMRectReadOnly, bounds: DOMRectReadOnly): boolean {
  return box.right <= bounds.left || box.left >= bounds.right || box.bottom <= bounds.top || box.top >= bounds.bottom
}

function emptyInset(clip: string, box: DOMRectReadOnly): boolean {
  const edges = /^inset\(([^()]+)\)$/.exec(clip)?.[1].split(/\s+round\s+/)[0].trim().split(/\s+/)
  if (!edges || edges.length > 4 || !edges.every(edge => /^-?[\d.]+(?:%|px)?$/.test(edge)))
    return false
  const [top, right = top, bottom = top, left = right] = edges
  const px = (edge: string, size: number) => Number.parseFloat(edge) * (edge.endsWith('%') ? size / 100 : 1)
  return px(top, box.height) + px(bottom, box.height) >= box.height
    || px(left, box.width) + px(right, box.width) >= box.width
}

function outsideBoardHost(board: Element, box: DOMRectReadOnly): boolean {
  const root = board.getRootNode()
  if (!(root instanceof ShadowRoot))
    return false
  const host = root.host.getBoundingClientRect()
  const shell = board.parentElement?.closest('[data-inspect-shell]')
  // The inspect shell can scroll sideways. Include the width a viewer can reach.
  const horizontal = shell ? boardBounds(shell) : host
  // A tile below the fold can move into the part of the board that the host shows.
  const viewport = board.getBoundingClientRect()
  const { overflowY } = getComputedStyle(board)
  let { top, bottom } = host
  if ((overflowY === 'auto' || overflowY === 'scroll') && viewport.bottom > top && viewport.top < bottom) {
    top = Math.max(top, viewport.top) - board.scrollTop
    bottom = Math.min(bottom, viewport.bottom)
      + Math.max(0, board.scrollHeight - board.clientHeight - board.scrollTop)
  }
  return outside(box, new DOMRectReadOnly(horizontal.left, top, horizontal.width, bottom - top))
}

function hiddenReason(element: Element, board: Element, bounds: DOMRectReadOnly): Exclude<HiddenFinding['reason'], 'inner_scroll'> | undefined {
  const visibility = getComputedStyle(element).visibility
  if (visibility === 'hidden' || visibility === 'collapse')
    return 'not_displayed'
  const box = element.getBoundingClientRect()
  let transparent = false
  for (let node: Element | null = element; node; node = node.parentElement) {
    const style = getComputedStyle(node)
    if (style.display === 'none')
      return 'not_displayed'
    if (style.clipPath?.startsWith('inset(') && emptyInset(style.clipPath, node.getBoundingClientRect()))
      return 'zero_size'
    if (node !== element) {
      const overflowX = style.overflowX || style.overflow
      const overflowY = style.overflowY || style.overflow
      if (overflowX === 'hidden' || overflowX === 'clip' || overflowY === 'hidden' || overflowY === 'clip') {
        const ancestor = node.getBoundingClientRect()
        const margin = Number.parseFloat(style.getPropertyValue('overflow-clip-margin').match(/[\d.]+(?=px\b)/)?.[0] ?? '0')
        if ((ancestor.width === 0 && clipsCollapsedAxis(overflowX, box.left, box.right, ancestor.left, margin))
          || (ancestor.height === 0 && clipsCollapsedAxis(overflowY, box.top, box.bottom, ancestor.top, margin)))
          return 'zero_size'
      }
    }
    transparent ||= Number.parseFloat(style.opacity) < 0.05
    if (node === board)
      break
  }
  if (box.width < 1 || box.height < 1)
    return 'zero_size'
  if (transparent)
    return 'transparent'
  if (outside(box, bounds) || (board.matches('.board') && outsideBoardHost(board, box)))
    return 'outside_board'
}

function hasTableScrollCue(viewport: Element): boolean {
  const wrapper = viewport.parentElement
  const cue = wrapper?.querySelector(':scope > [data-table-scroll-cue]')
  return !!(wrapper && cue?.textContent?.trim() && !hiddenReason(cue, wrapper, wrapper.getBoundingClientRect()))
}

function boardBounds(root: Element): DOMRectReadOnly {
  const viewport = root.getBoundingClientRect()
  const { overflowX, overflowY } = getComputedStyle(root)
  const scrollX = overflowX === 'auto' || overflowX === 'scroll'
  const scrollY = overflowY === 'auto' || overflowY === 'scroll'
  return new DOMRectReadOnly(
    scrollX ? viewport.left + root.clientLeft - root.scrollLeft : viewport.left,
    scrollY ? viewport.top + root.clientTop - root.scrollTop : viewport.top,
    scrollX ? root.scrollWidth : viewport.width,
    scrollY ? root.scrollHeight : viewport.height,
  )
}

/**
 * Measure the grid frames and the inline tile frames that serve as header controls. A table that shows `enoughRows`
 * rows scrolls to the others by design, and is no finding.
 */
export function measureHiddenTiles(root: Element, enoughRows = Infinity): HiddenFinding[] {
  const found: HiddenFinding[] = []
  const bounds = boardBounds(root)
  for (const frame of root.querySelectorAll<HTMLElement>('.frame[data-tile-id]')) {
    const tile = frame.dataset.tileId
    if (!tile || frame.closest('[data-wippy-panel-mount]:is([data-wippy-panel-active="false"], [inert])'))
      continue
    const reason = hiddenReason(frame, root, bounds)
    if (reason) {
      const target = frame.closest('[data-header-controls]') ? 'control' : 'tile'
      found.push({ tile, target, reason })
      continue
    }
    for (const { element } of composedElements(frame)) {
      if (!element.matches('.dash-table'))
        continue
      const { visible, rows } = tableRows(element)
      const count = rows.length - visible.length
      if (count > 0 && visible.length < enoughRows) {
        const cue = element.parentElement?.querySelector('[data-table-scroll-cue]')
        const scroll_cue = element.hasAttribute('data-table-scroll') && cue?.textContent?.trim()
          && !hiddenReason(cue, frame, frame.getBoundingClientRect())
        found.push({ tile, target: 'table_rows', reason: 'inner_scroll', count, ...(scroll_cue ? { scroll_cue: true } : {}) })
      }
    }
  }
  return found
}

export function hiddenLine(hidden: HiddenFinding[]): string {
  const shown = hidden.slice(0, 6).map(finding => finding.target === 'table_rows'
    ? `${finding.tile} (${finding.count} rows require scrolling)`
    : `${finding.tile} (${finding.target}, ${finding.reason})`)
  const more = hidden.length > 6 ? `, and ${hidden.length - 6} more` : ''
  return `Hidden: ${shown.join(', ')}${more}`
}

function tableRows(viewport: Element) {
  const box = viewport.getBoundingClientRect()
  const top = box.top + viewport.clientTop
  const bottom = top + viewport.clientHeight
  const headerBottom = viewport.querySelector('thead th')?.getBoundingClientRect().bottom ?? top
  const rows = [...viewport.querySelectorAll<HTMLTableRowElement>('tbody > tr:not(:has(.dash-table__none))')]
  const visible = rows.filter((row) => {
    const rect = row.getBoundingClientRect()
    return rect.height > 0 && rect.top >= Math.max(top, headerBottom) - CUT_TOLERANCE
      && rect.bottom <= bottom + CUT_TOLERANCE
  })
  return { rows, visible }
}

export type BandFinding =
  | { tile: string, rule: 'hole', px: number }
  | { tile: string, rule: 'repeated_sentence', other_tile: string, value: string }
  | { tile: string, rule: 'weak_focal_ratio', hero_px: number, peer_px: number }
  | { tile: string, rule: 'constant_column', column: number }
  | { tile: string, rule: 'columns_off_screen', columns: string[] }
  | { tile: string, rule: 'table_title_count', claimed: number, shown: number }
  | { tile: string, rule: 'lone_numbers', percent: number, tiles: string[] }
  | { tile: string, rule: 'bare_kpi', tiles: string[] }
  | { tile: string, rule: 'rail_short', rail_px: number, analysis_px: number }
  | { tile: string, rule: 'wrapped_figure', value: string, narrower?: true }
  | { tile: string, rule: 'no_lead_chart' | 'chart_scroll_desktop' | 'stats_outside_strip' }

function offScreenColumns(viewport: Element): string[] {
  const { overflowX } = getComputedStyle(viewport)
  if ((overflowX !== 'auto' && overflowX !== 'scroll')
    || viewport.scrollWidth - viewport.clientWidth <= CUT_TOLERANCE)
    return []

  // Undo the current scroll offset to measure the first view.
  const left = viewport.getBoundingClientRect().left + viewport.clientLeft
  const right = left + viewport.clientWidth
  const headers = [...viewport.querySelectorAll('thead th[scope="col"]')]
  const offScreen = headers.filter((header) => {
    const rect = header.getBoundingClientRect()
    return rect.right + viewport.scrollLeft <= left + CUT_TOLERANCE
      || rect.left + viewport.scrollLeft >= right - CUT_TOLERANCE
  })
  if (offScreen.length * 2 <= headers.length && !offScreen.some(header => header.hasAttribute('data-status-column')))
    return []

  return offScreen.map(header => Array.from(header.textContent?.trim() || '(unnamed column)').slice(0, 256).join(''))
}

function wrappedValue(element: Element): string | undefined {
  const figure = element.querySelector(':scope > span:not(.dash-kpi__affix, .dash-kpi__sign)')
  const range = element.ownerDocument.createRange()
  for (const node of (figure ?? element).childNodes) {
    const value = node.textContent?.trim()
    if (node.nodeType !== Node.TEXT_NODE || !value || getComputedStyle(node.parentElement!).visibility === 'hidden')
      continue
    range.selectNodeContents(node)
    let top: number | undefined
    for (const rect of range.getClientRects()) {
      if (rect.width <= 0 || rect.height <= 0)
        continue
      top ??= rect.top
      if (Math.abs(rect.top - top) > 1)
        return value
    }
  }
}

function overlapsRow(box: DOMRectReadOnly, chart: DOMRectReadOnly): boolean {
  return Math.min(box.bottom, chart.bottom) > Math.max(box.top, chart.top)
}

const FRAME_ALLOWANCE = 34
const STRIP_GUTTER = 24
const HOLE_LIMIT = 32

interface SpacingTile {
  tile: string
  box: DOMRectReadOnly
  paint: DOMRectReadOnly
  /** Last content edge of a plain tile. Cards use their painted edge. */
  end?: number
  strip: boolean
}

function measureHoles(spacing: SpacingTile[], boardWidth: number, storyRail: boolean): BandFinding[] {
  const findings: BandFinding[] = []
  for (const item of spacing) {
    const peers = spacing.filter(peer => peer !== item && overlapsRow(item.box, peer.box)
      && (item.box.right <= peer.box.left + 1 || peer.box.right <= item.box.left + 1)
      && Math.abs(peer.box.top - item.box.top) <= CUT_TOLERANCE)
    const bandBottom = Math.max(item.paint.bottom, ...peers.map(peer => peer.paint.bottom))
    let excess = 0
    if (item.strip) {
      const above = spacing.filter(peer => peer !== item && peer.box.bottom <= item.box.top + CUT_TOLERANCE)
      if (above.length) {
        const previousBottom = Math.max(...above.map(peer => peer.box.bottom))
        const previous = above.filter(peer => peer.box.bottom >= previousBottom - CUT_TOLERANCE)
        const paintBottom = Math.max(...previous.map(peer => peer.end === undefined
          ? peer.paint.bottom
          : Math.min(peer.paint.bottom, peer.end + FRAME_ALLOWANCE)))
        excess = item.paint.top - paintBottom - STRIP_GUTTER
      }
    }
    else if (item.end !== undefined || item.paint.bottom < bandBottom - CUT_TOLERANCE) {
      const rail = storyRail && item.box.width <= boardWidth / 3
        ? spacing.filter(peer => Math.abs(peer.box.left - item.box.left) <= 1
          && Math.abs(peer.box.right - item.box.right) <= 1 && !peer.strip)
        : []
      const analysis = spacing.filter(peer => peer.box.left >= item.box.right - 1
        && peer.box.width > boardWidth / 2 && rail.some(column => overlapsRow(column.box, peer.box)))
      const extent = (tiles: typeof spacing) => Math.max(...tiles.map(peer => peer.box.bottom))
        - Math.min(...tiles.map(peer => peer.box.top))
      const independent = analysis.length > 0 && rail.every(peer => peer.box.bottom <= item.box.bottom)
        && extent(rail) * 2 >= extent(analysis)
      if (!independent)
        excess = bandBottom - (item.end ?? item.paint.bottom) - FRAME_ALLOWANCE
    }
    if (excess > HOLE_LIMIT)
      findings.push({ tile: item.tile, rule: 'hole', px: Math.ceil(excess) })
  }
  return findings
}

const SHORT_KPI_PX = 240
// A table of up to six rows can stand beside a strip: alone, most of its row is empty.
const SHORT_TABLE_PX = 340

export function measureBandFindings(root: Element, width = 0, storyRail = false, contentEnds?: ReadonlyMap<string, number>): BandFinding[] {
  const canvas = root.querySelector('[data-board-canvas]')
  if (!canvas)
    return []
  if (!contentEnds) {
    const ends = new Map<string, number>()
    measureTileSpace(root, {}, ends)
    contentEnds = ends
  }
  const bounds = boardBounds(root)
  const boardWidth = canvas.getBoundingClientRect().width
  const desktop = (width || boardWidth) >= 1000
  const desktopFindings: BandFinding[] = []
  const findings: BandFinding[] = []
  const stats: { tile: string, box: DOMRectReadOnly }[] = []
  /** A strip that is a list has the rows of a table, so it may stand beside any tile. */
  const lists = new Set<string>()
  const tallPeers: DOMRectReadOnly[] = []
  let hasHero = false
  const figures: { tile: string, px: number, hero: boolean }[] = []
  const sentences = new Map<string, string>()
  const repeated: BandFinding[] = []
  const spacing: SpacingTile[] = []
  const charts: { tile: string, box: DOMRectReadOnly }[] = []
  const nonCharts: DOMRectReadOnly[] = []
  const railTiles: { tile: string, box: DOMRectReadOnly, hero: boolean }[] = []
  const bands = new Map<number, { tile: string, bare: boolean, reading: boolean, details: boolean, contentWidth: number, box: DOMRectReadOnly }[]>()
  for (const frame of canvas.querySelectorAll<HTMLElement>('.frame[data-tile-id]')) {
    const { tileId: tile, tileType } = frame.dataset
    if (!tile || frame.closest('[data-wippy-panel-mount]:is([data-wippy-panel-active="false"], [inert])')
      || hiddenReason(frame, root, bounds))
      continue
    const box = (frame.closest('[data-wippy-panel-mount]') ?? frame).getBoundingClientRect()
    const chart = !!tileType && /^chart(\.|$)/.test(tileType)
    if (desktop) {
      // Composition gives desktop stats their own 164 px strip.
      if (tileType === 'stats')
        stats.push({ tile, box })
      // One number beside a short strip is a row of its own kind, and it is a little taller than the strip.
      else if (Math.round(box.height) > (tileType === 'kpi' ? SHORT_KPI_PX : tileType === 'table' ? SHORT_TABLE_PX : 164))
        tallPeers.push(box)
    }
    const paint = frame.getBoundingClientRect()
    const plain = frame.dataset.surfaceBase === 'plain'
    const spacingTile: SpacingTile = {
      tile, box, paint,
      end: plain ? contentEnds.get(tile) : undefined,
      strip: tileType === 'stats' && box.width >= boardWidth - CUT_TOLERANCE,
    }
    spacing.push(spacingTile)
    for (const value of renderedSentences(frame)) {
      const key = value.toLowerCase()
      const other_tile = sentences.get(key)
      if (other_tile && other_tile !== tile)
        repeated.push({ tile, other_tile, value, rule: 'repeated_sentence' })
      else
        sentences.set(key, tile)
    }
    let chartScrolls = false
    let reading: Element | undefined
    let hasDetails = false
    let hasComparison = false
    for (const { element } of composedElements(frame)) {
      if (plain && chart && frame.dataset.frameStatus === 'ready'
        && element.matches('.dash-chart__canvas, .dash-chart__title, .dash-chart__legend, .dash-chart__total, .dash-chart__context, .dash-chart__scroll-cue')) {
        const rect = element.getBoundingClientRect()
        if (rect.height > 1 && rect.width > 1 && !hiddenReason(element, frame, paint))
          spacingTile.end = Math.max(spacingTile.end ?? -Infinity, rect.bottom)
      }
      if (desktop && chart && !chartScrolls) {
        chartScrolls = (element.matches('.dash-chart__viewport')
          && element.scrollWidth - element.clientWidth > CUT_TOLERANCE)
          || (element.matches('.dash-chart__scroll-cue') && !hiddenReason(element, frame, frame.getBoundingClientRect()))
      }
      if (element.matches('.dash-kpi')) {
        reading = element
        hasHero ||= element.classList.contains('dash-kpi--hero')
      }
      if (element.matches('.dash-kpi__details'))
        hasDetails = true
      if (element.matches('.dash-stats--list'))
        lists.add(tile)
      if (element.matches('.dash-kpi__comparison'))
        hasComparison = true
      if (element.matches('.dash-kpi__value:not(.dash-kpi__value--none), .dash-stats__item > dd')) {
        const px = Number.parseFloat(getComputedStyle(element).fontSize)
        if (px > 0) {
          const hero = element.matches('.dash-kpi--hero .dash-kpi__value')
          figures.push({ tile, px, hero })
        }
        const value = wrappedValue(element)
        if (value)
          findings.push({
            tile, rule: 'wrapped_figure', value: Array.from(value).slice(0, 256).join(''),
            ...(box.width > 0 && box.width < boardWidth - CUT_TOLERANCE ? { narrower: true } : {}),
          })
      }
      if (!element.matches('.dash-table'))
        continue
      const columns = offScreenColumns(element)
      if (columns.length)
        findings.push({ tile, rule: 'columns_off_screen', columns })
      const { rows, visible } = tableRows(element)
      if (visible.length >= 5) {
        Array.from(visible[0].cells).forEach((_, index) => {
          const values = visible.map(row => figureText(row.cells[index]?.textContent ?? ''))
          if (values.every(value => value === values[0]))
            findings.push({ tile, rule: 'constant_column', column: index + 1 })
        })
      }
      const caption = element.querySelector('caption')?.textContent?.trim() ?? ''
      const count = caption.match(/^top\s+([1-9]\d{0,6})\s+\p{L}/iu)?.[1]
        ?? caption.match(/^([1-9]\d{0,6})\s+(?:(?:most recent|recent|latest)\s+\p{L}|rows?\b|records?\b|sessions?\b)/iu)?.[1]
      // An accurate title can describe all rows even when the viewport clips some.
      if (count && Number(count) !== rows.length && Number(count) !== visible.length)
        findings.push({ tile, rule: 'table_title_count', claimed: Number(count), shown: visible.length })
    }
    if (chartScrolls)
      desktopFindings.push({ tile, rule: 'chart_scroll_desktop' })
    if (chart)
      charts.push({ tile, box })
    else if (frame.dataset.compositionSide !== 'true')
      nonCharts.push(box)
    const hero = reading?.classList.contains('dash-kpi--hero') ?? false
    if (desktop && (hero || tileType === 'text') && box.width > 0 && box.width <= boardWidth / 3)
      railTiles.push({ tile, box, hero })
    if (frame.dataset.compositionSide === 'true')
      continue
    const band = bands.get(box.top) ?? []
    const range = frame.ownerDocument.createRange()
    const contentWidth = Math.max(0, ...[...(reading?.children ?? [])].flatMap((child) => {
      range.selectNodeContents(child)
      return Array.from(range.getClientRects(), rect => rect.width)
    }))
    band.push({ tile, bare: !!reading && !hero && !hasDetails && !hasComparison, reading: !!reading, details: hasDetails, contentWidth, box })
    bands.set(box.top, band)
  }
  const headline = figures.filter(figure => figure.hero).sort((a, b) => b.px - a.px)[0]
  if (headline && (desktop || (width || boardWidth) < 700)) {
    const peer_px = Math.max(0, ...figures.filter(figure => figure !== headline).map(figure => figure.px))
    if (peer_px > 0 && headline.px < peer_px * (desktop ? 2 : 1.5))
      findings.push({ tile: headline.tile, rule: 'weak_focal_ratio', hero_px: headline.px, peer_px })
  }

  findings.push(...measureHoles(spacing, boardWidth, storyRail))
  findings.push(...repeated.slice(0, MAX_REPEATED))
  for (const { tile, box } of stats) {
    if (!lists.has(tile) && tallPeers.some(peer => (box.right <= peer.left + 1 || peer.right <= box.left + 1) && overlapsRow(box, peer)))
      desktopFindings.push({ tile, rule: 'stats_outside_strip' })
  }
  if (width >= 1000 && boardWidth > 0 && charts.length && charts.every(chart => chart.box.width <= boardWidth / 2)) {
    const rail = !storyRail && nonCharts.some(upper => upper.width <= boardWidth / 3 && nonCharts.some(lower =>
      lower.top >= upper.bottom - 1
      && Math.abs(upper.left - lower.left) <= 1 && Math.abs(upper.right - lower.right) <= 1
      && ['left', 'right'].some((side) => {
        const beside = charts.filter(({ box }) => side === 'left' ? box.right <= upper.left + 1 : box.left >= upper.right - 1)
        return beside.some(({ box }) => overlapsRow(upper, box)) && beside.some(({ box }) => overlapsRow(lower, box))
      })))
    if (storyRail || rail)
      findings.push({ tile: charts[0].tile, rule: 'no_lead_chart' })
  }
  if (desktop && !storyRail) {
    for (const { tile, box, hero } of railTiles) {
      const sameColumn = ({ box: peer }: { box: DOMRectReadOnly }) => Math.abs(peer.left - box.left) <= 1
        && Math.abs(peer.right - box.right) <= 1
      if (!hero && (!railTiles.some(item => item.tile !== tile && sameColumn(item))
        || railTiles.some(item => sameColumn(item) && item.box.top < box.top - 1)))
        continue
      const rail = railTiles.filter(item => sameColumn(item) && item.box.top >= box.top - 1)
      const beside = charts.filter(({ box: peer }) => peer.top >= box.top - 1
        && (peer.left >= box.right - 1 || peer.right <= box.left + 1))
      if (!beside.some(({ box: peer }) => overlapsRow(box, peer)))
        continue
      const rail_px = Math.round(Math.max(...rail.map(item => item.box.bottom)) - box.top)
      const analysis_px = Math.round(Math.max(...beside.map(item => item.box.bottom)) - Math.min(...beside.map(item => item.box.top)))
      if (rail_px > 0 && rail_px * 2 < analysis_px)
        desktopFindings.push({ tile, rule: 'rail_short', rail_px, analysis_px })
    }
  }
  for (const band of bands.values()) {
    if (!band.some(item => item.details))
      continue
    for (const item of band.filter(item => item.bare)) {
      const peers = band.filter(peer => peer.reading && !peer.bare)
      findings.push({ tile: item.tile, rule: 'bare_kpi', tiles: [item.tile, ...peers.map(peer => peer.tile)] })
    }
  }
  if (hasHero)
    return [...desktopFindings, ...findings.filter(finding => finding.rule !== 'constant_column')]
  for (const band of bands.values()) {
    const width = Math.max(...band.map(item => item.box.right)) - Math.min(...band.map(item => item.box.left))
    const content = band.reduce((total, item) => total + item.contentWidth, 0)
    if (width > 0 && content > 0 && content < width * 0.4 && band.every(item => item.bare))
      findings.push({ tile: band[0].tile, rule: 'lone_numbers', percent: Math.floor(content / width * 100), tiles: band.map(item => item.tile) })
  }
  return [...desktopFindings, ...findings]
}

/** The line in the inspect bar, for example `cut text: growth (34 px), usage (20 px, ellipsis)`. */
export function cutLine(cut: CutTile[]): string {
  const shown = cut.slice(0, 6).map(tile => `${tile.id} (${tile.px} px${tile.kind === 'ellipsis' ? ', ellipsis' : ''})`)
  const more = cut.length > 6 ? `, and ${cut.length - 6} more` : ''
  return `cut text: ${shown.join(', ')}${more}`
}

export interface EmptyFinding {
  tile: string
  empty_px: number
  empty_share: number
}

const TABLE_FIT_ROWS = 50

export interface PanelMeasurement {
  tile: string
  content_px: number | null
  top_px?: number
  slot_px?: number
  visible_rows_px?: number
  frame_px: number
  padding_px?: number
  /** Fit height for clipped text or a table capped at 50 rows. */
  fit_content_px?: number
}

export interface TableMetrics {
  viewport: Element
  table: Element
  rows: HTMLTableRowElement[]
  visible: HTMLTableRowElement[]
}

/** The scroll box of a table tile with its rows, or undefined while the tile draws no table. */
export function tableMetrics(content: Element): TableMetrics | undefined {
  for (const { element } of composedElements(content)) {
    if (!element.matches('.dash-table'))
      continue
    const table = element.querySelector('table')
    return table ? { viewport: element, table, ...tableRows(element) } : undefined
  }
}

export interface FrameContent {
  /** True when the content is a drawing that takes the size of its place: it has no height of its own. */
  plot: boolean
  content_px: number
  /** The bottom edge of the content in the window. */
  contentBottom: number
  /** The height that shows clipped text in full. */
  fitContent: number
  /** The height of the first rows of a table with more than `tableLimit` rows. */
  tableFit?: number
}

/**
 * The height of what a tile draws, independently of wrappers that stretch to fill the tile. The inspection of the page
 * and the rows with content height (row-needs.ts) share it. With `drawings`, a drawing counts with its own box: the
 * icon of a select or a picture in a text has a size of its own.
 */
export function measureFrameContent(frame: HTMLElement, content: Element, metrics?: TableMetrics, tableLimit = TABLE_FIT_ROWS, drawings = false): FrameContent {
  const box = frame.getBoundingClientRect()
  const contentBox = content.getBoundingClientRect()
  let plot = false
  let contentTop = Infinity
  let contentBottom = -Infinity
  const add = (rect: DOMRectReadOnly, insetTop: number, insetBottom: number) => {
    if (rect.width <= 1 || rect.right <= box.left || rect.left >= box.right || rect.height <= 1)
      return
    contentTop = Math.min(contentTop, rect.top - insetTop)
    contentBottom = Math.max(contentBottom, rect.bottom + insetBottom)
  }

  const walk = (node: Node, top: number, bottom: number, insetTop: number, insetBottom: number): void => {
    if (node.nodeType === 3 && node.textContent?.trim()) {
      const range = frame.ownerDocument.createRange()
      range.selectNodeContents(node)
      for (const rect of range.getClientRects())
        add(rect, insetTop, insetBottom)
    }
    if (!(node instanceof Element))
      return
    const style = getComputedStyle(node)
    if (style.display === 'none' || style.visibility === 'hidden' || Number.parseFloat(style.opacity) < 0.05
      || node.matches('script, style, template'))
      return
    const rect = node.getBoundingClientRect()
    if (rect.width <= 1 && rect.height <= 1 && style.overflowY === 'hidden')
      return
    if (node.matches('canvas, svg, table') && rect.width > 1 && rect.bottom > top && rect.top < bottom
      && rect.right > box.left && rect.left < box.right) {
      if (drawings)
        add(rect, insetTop, insetBottom)
      else
        plot = true
      return
    }
    const assigned = node instanceof HTMLSlotElement ? node.assignedNodes({ flatten: true }) : []
    const children = assigned.length ? assigned : (node.shadowRoot ?? node).childNodes
    if (node !== content && !(node instanceof HTMLSlotElement) && !node.shadowRoot
      && [...children].every(child => child.nodeType !== 1)) {
      add(rect, insetTop, insetBottom)
      return
    }
    if (style.overflowY && style.overflowY !== 'visible') {
      top = Math.max(top, rect.top)
      bottom = Math.min(bottom, rect.bottom)
    }
    const paddingTop = Number.parseFloat(style.paddingTop) || 0
    const paddingBottom = Number.parseFloat(style.paddingBottom) || 0
    for (const child of children)
      walk(child, top, bottom, insetTop + paddingTop, insetBottom + paddingBottom)
  }
  let tableFit: number | undefined
  if (metrics) {
    const { viewport, table, rows } = metrics
    contentTop = contentBox.top
    const scrollbar = viewport instanceof HTMLElement ? Math.max(0, viewport.offsetHeight - viewport.clientHeight) : 0
    const scrollTop = viewport.scrollTop
    // An underfilled scroller reports its viewport height, so use the table bounds in that case.
    contentBottom = table.getBoundingClientRect().bottom + scrollTop
    if (viewport.scrollHeight > viewport.clientHeight) {
      const scrollBottom = viewport.getBoundingClientRect().top + viewport.clientTop + viewport.scrollHeight
      contentBottom = Math.max(contentBottom, scrollBottom)
    }
    // The scroll cue stands below the rows and needs its room too.
    const cue = viewport.parentElement?.querySelector<HTMLElement>(':scope > [data-table-scroll-cue]')?.offsetHeight ?? 0
    // And so does the padding below the rows.
    const padding = viewport.parentElement ? Number.parseFloat(getComputedStyle(viewport.parentElement).paddingBottom) || 0 : 0
    contentBottom += scrollbar + cue + padding
    if (rows.length > tableLimit) {
      const last = rows[tableLimit - 1].getBoundingClientRect()
      tableFit = Math.max(0, Math.ceil(last.bottom + scrollTop + scrollbar + cue + padding - contentTop))
    }
  }
  else {
    walk(content, box.top, box.bottom, 0, 0)
  }
  let fitContent = 0
  if (!plot) {
    for (const { element, inScroller } of metrics ? [] : composedElements(content)) {
      const rect = element.getBoundingClientRect()
      if (frame.dataset.tileType === 'text' && element.classList.contains('dash-text'))
        fitContent = Math.max(fitContent, Math.ceil(rect.bottom - contentBox.top))
      const cut = cutOf(element, inScroller, true).px
      if (cut > CUT_TOLERANCE) {
        fitContent = Math.max(fitContent, Math.ceil(rect.bottom + cut - contentBox.top))
        contentTop = Math.min(contentTop, rect.top)
        contentBottom = Math.max(contentBottom, rect.bottom + cut)
      }
    }
  }
  return { plot, content_px: Math.max(0, Math.ceil(contentBottom - contentTop)), contentBottom, fitContent, ...(tableFit === undefined ? {} : { tableFit }) }
}

/** Measure the content, the frame and the empty space of each tile. */
export function measureTileSpace(root: Element, tiles: Record<string, { min_content_height?: number }> = {}, contentEnds?: Map<string, number>) {
  const emptyTiles: EmptyFinding[] = []
  const measurements: PanelMeasurement[] = []
  const frames: { tile: string, box: DOMRectReadOnly, content: number, floor: number, intrinsic: boolean, table?: boolean }[] = []
  const bounds = boardBounds(root)
  for (const frame of root.querySelectorAll<HTMLElement>('.frame[data-tile-id]')) {
    const { tileId: tile, tileType = '' } = frame.dataset
    const content = frame.querySelector('.frame__tile')
    if (!tile || !content
      || frame.closest('[data-wippy-panel-mount]:is([data-wippy-panel-active="false"], [inert])')
      || hiddenReason(frame, root, bounds))
      continue

    const box = frame.getBoundingClientRect()
    const frame_px = Math.round(box.height)
    if (frame_px <= 0)
      continue
    const slot = frame.closest('[data-wippy-panel-mount]')?.getBoundingClientRect()
    const measurement: PanelMeasurement = { tile, frame_px, content_px: null }
    if (!frame.closest('[data-header-controls]')) {
      measurement.top_px = Math.max(0, Math.round((slot ?? box).top - bounds.top))
      if (slot)
        measurement.slot_px = Math.round(slot.height)
    }
    const metrics = tileType === 'table' ? tableMetrics(content) : undefined
    if (metrics) {
      measurement.visible_rows_px = Math.round(metrics.visible.reduce((sum, row) => sum + row.getBoundingClientRect().height, 0))
    }
    if (/^chart(\.|$)/.test(tileType) || (tileType === 'table' && !metrics)) {
      measurements.push(measurement)
      frames.push({ tile, box, content: box.height, floor: box.height, intrinsic: false })
      continue
    }
    const contentBox = content.getBoundingClientRect()
    const { plot, content_px, contentBottom, fitContent, tableFit } = measureFrameContent(frame, content, metrics)
    if (plot) {
      measurements.push(measurement)
      frames.push({ tile, box, content: box.height, floor: box.height, intrinsic: false })
      continue
    }

    // The slot includes the frame chrome and its outer margins.
    const style = getComputedStyle(frame)
    const inset = Number.parseFloat(style.marginTop) + Number.parseFloat(style.marginBottom)
    const padding = box.height - contentBox.height + inset
    if (Number.isFinite(contentBottom) && (!frame.dataset.frameStatus || frame.dataset.frameStatus === 'ready'))
      contentEnds?.set(tile, contentBottom)
    if (frame.dataset.frameStatus === 'ready' || !frame.dataset.frameStatus) {
      measurements.push({
        ...measurement, content_px,
        ...(tableFit !== undefined ? { fit_content_px: tableFit } : {}),
        ...(tileType === 'text' && fitContent > content_px ? { fit_content_px: fitContent } : {}),
        ...(Number.isFinite(padding) ? { padding_px: Math.max(0, Math.ceil(padding)) } : {}),
      })
    }

    if (metrics && metrics.visible.length < metrics.rows.length) {
      frames.push({ tile, box, content: box.height, floor: box.height, intrinsic: false })
      continue
    }

    const chrome = Math.max(0, box.height - contentBox.height)
    const intrinsicHeight = tileType === 'text' ? Math.max(fitContent, content_px) : content_px
    frames.push({
      tile, box, content: intrinsicHeight + chrome,
      floor: Math.max(intrinsicHeight, tiles[tile]?.min_content_height ?? 0) + chrome,
      intrinsic: true, table: tileType === 'table',
    })
  }
  for (const [index, frame] of frames.entries()) {
    if (!frame.intrinsic)
      continue
    const { box, tile } = frame
    const peers = frames.filter(({ box: other }, i) => i !== index
      && (box.right <= other.left + 1 || other.right <= box.left + 1)
      && Math.min(box.bottom, other.bottom) - Math.max(box.top, other.top) >= Math.min(box.height, other.height) / 2)
    const floor = Math.max(frame.floor, ...peers.map(peer => peer.content))
    const empty = box.height - floor
    const empty_share = empty / box.height
    if (empty_share <= 0.4 && empty <= (frame.table ? 80 : 160))
      continue
    // A band with spare height has one representative. Use document order to break ties.
    if (peers.some(peer => peer.box.height - floor > CUT_TOLERANCE
      && (peer.content > frame.content || (peer.content === frame.content && frames.indexOf(peer) < index))))
      continue
    emptyTiles.push({ tile, empty_px: Math.round(empty), empty_share })
  }
  return { emptyTiles, measurements }
}

export function emptyLine(empty: EmptyFinding[]): string {
  const shown = empty.slice(0, 6).map(({ tile, empty_px }) => `${tile} ${empty_px} px`)
  const more = empty.length > 6 ? `, and ${empty.length - 6} more` : ''
  return `Empty: ${shown.join(', ')}${more}`
}

interface SingleRow { top: number, kind: string, chart: boolean, timeChart: boolean }

/**
 * The full-width rows of one tile that a page should have at most one of. Strips, tables, time charts and the note that
 * closes the page do not count. `lastTop` is the top of the last row of the page. The first number and the main chart below it open a page together, so they count as one.
 */
function countSingleRows(rows: SingleRow[], lastTop: number): number {
  const sorted = [...rows].sort((a, b) => a.top - b.top)
  const last = sorted[sorted.length - 1]
  if (last?.kind === 'text' && last.top >= lastTop)
    sorted.pop()
  const counted = sorted.filter(({ kind, timeChart }) => kind !== 'stats' && !/^table(\.|$)/.test(kind) && !timeChart)
  const lead = sorted.findIndex(({ kind }) => kind === 'kpi')
  const main = sorted.findIndex(({ chart }) => chart)
  const opens = lead >= 0 && main > lead && !sorted[main].timeChart
  return counted.length - (opens ? 1 : 0)
}

export function measureComposition(root: Element) {
  const canvas = root.querySelector('[data-board-canvas]')
  const bounds = boardBounds(root)
  const width = canvas?.getBoundingClientRect().width ?? 0
  let focal_px = 0
  let focal_tile: string | undefined
  const singles: SingleRow[] = []
  let lastTop = -Infinity
  for (const frame of canvas?.querySelectorAll<HTMLElement>('.frame[data-tile-id]') ?? []) {
    const { tileId: id, tileType: kind = '' } = frame.dataset
    if (!id || frame.closest('[data-wippy-panel-mount]:is([data-wippy-panel-active="false"], [inert])')
      || hiddenReason(frame, root, bounds))
      continue
    const chart = /^chart(\.|$)/.test(kind)
    let timeChart = false
    if (kind === 'kpi' || chart) {
      for (const { element } of composedElements(frame)) {
        if (chart && element.getAttribute('data-time-chart') === 'true') {
          timeChart = true
          break
        }
        if (kind !== 'kpi' || !element.matches('.dash-kpi__value:not(.dash-kpi__value--none)'))
          continue
        const size = Number.parseFloat(getComputedStyle(element).fontSize)
        if (size > focal_px) {
          focal_px = size
          focal_tile = id
        }
      }
    }
    const slot = frame.closest('[data-wippy-panel-mount]') ?? frame
    const box = slot.getBoundingClientRect()
    lastTop = Math.max(lastTop, box.top)
    if (width > 0 && box.width >= width - 2)
      singles.push({ top: box.top, kind, chart, timeChart })
  }
  return { focal_px, focal_tile, single_rows: countSingleRows(singles, lastTop) }
}

export interface RepeatedFigure {
  figure: string
  tile: string
  other_tile: string
}

const MAX_REPEATED = 20
/** Thin and narrow spaces that separate digit groups. They are dropped, not turned into a space. */
const THIN_DIGIT_SPACES = /(?<=\p{Nd})[\u2009\u200A\u202F\u2006](?=\p{Nd})/gu

/** The text of a figure or a tile as a reader sees it: no thin digit separators, one space between words, one minus sign. */
export function figureText(value: string): string {
  return value.replace(THIN_DIGIT_SPACES, '').replace(/\u2212/g, '-').replace(/\s+/g, ' ').trim()
}

/** A value of less than 3 characters, or a plain whole number below 100, is not a figure that a page repeats on purpose. */
function isFigure(text: string): boolean {
  return text.length >= 3 && !(/^\d+$/.test(text) && Number(text) < 100)
}

function visibleText(frame: Element): string {
  const parts: string[] = []
  for (const { element } of composedElements(frame)) {
    for (const node of element.childNodes) {
      if (node.nodeType === 3 && node.textContent)
        parts.push(node.textContent)
    }
  }
  return figureText(parts.join(' '))
}

/** Read prose blocks separately so a label or a neighbouring block cannot change a sentence boundary. */
function renderedSentences(frame: Element): Set<string> {
  const values = new Set<string>()
  const blocks = new Map<Element, string[]>()
  function walk(element: Element, block: Element) {
    const style = getComputedStyle(element)
    if (element !== frame && (isFrameChrome(element) || SKIPPED_TAGS.has(element.tagName.toUpperCase())
      || isVisuallyHidden(element) || style.display === 'none' || style.visibility === 'hidden'
      || Number.parseFloat(style.opacity) < 0.05 || element.matches('tbody, thead, tfoot')))
      return
    if (element.matches('p, div, li, caption, figcaption, h1, h2, h3, h4, h5, h6, [class*="__caption"]'))
      block = element
    const assigned = element instanceof HTMLSlotElement ? element.assignedNodes({ flatten: true }) : []
    for (const node of assigned.length ? assigned : (element.shadowRoot ?? element).childNodes) {
      if (node instanceof Element) {
        walk(node, block)
      }
      else if (node.nodeType === Node.TEXT_NODE && node.textContent) {
        const parts = blocks.get(block) ?? []
        parts.push(node.textContent)
        blocks.set(block, parts)
      }
    }
  }
  walk(frame, frame)
  const encoder = new TextEncoder()
  for (const parts of blocks.values()) {
    for (const sentence of figureText(parts.join('')).split(/(?<=[.!?])\s+/)) {
      if (/[.!?]$/.test(sentence) && /\p{L}.*\s.*\p{L}/u.test(sentence) && encoder.encode(sentence).length <= 1024)
        values.add(sentence)
    }
  }
  return values
}

function escapeRegExp(text: string): string {
  return text.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')
}

/**
 * True when `figure` stands in `text` as a whole figure: `38%` is not in `138%`, `38%x`, `-38%` or `+38%`. A leading
 * sign belongs to the figure, so `+38%` matches `+38%` only.
 */
function containsFigure(text: string, figure: string): boolean {
  return new RegExp(`(?<![\\w.,+-])${escapeRegExp(figure)}(?![\\w]|[.,]\\d)`).test(text)
}

/**
 * The main value of each KPI tile that another tile shows again in its visible text (a text tile, the details of
 * another KPI, a stats item). A KPI's own text does not count. One entry for each figure and pair of tiles, for
 * every tile that repeats it (a text tile first), up to 20. Hidden tiles are skipped.
 */
export function measureRepeatedFigures(root: Element): RepeatedFigure[] {
  const canvas = root.querySelector('[data-board-canvas]')
  const bounds = boardBounds(root)
  const tiles: { id: string, kind: string, text: string, value?: string }[] = []
  for (const frame of canvas?.querySelectorAll<HTMLElement>('.frame[data-tile-id]') ?? []) {
    const { tileId: id, tileType: kind = '' } = frame.dataset
    if (!id || frame.closest('[data-wippy-panel-mount]:is([data-wippy-panel-active="false"], [inert])')
      || hiddenReason(frame, root, bounds))
      continue
    let value: string | undefined
    if (kind === 'kpi') {
      for (const { element } of composedElements(frame)) {
        if (element.matches('.dash-kpi__value:not(.dash-kpi__value--none)')) {
          value = figureText(element.textContent ?? '')
          break
        }
      }
    }
    tiles.push({ id, kind, text: visibleText(frame), value })
  }
  const found: RepeatedFigure[] = []
  const seen = new Set<string>()
  const encoder = new TextEncoder()
  for (const tile of tiles) {
    if (!tile.value || !isFigure(tile.value) || encoder.encode(tile.value).length > 64)
      continue
    const others = tiles.filter(other => other.id !== tile.id && containsFigure(other.text, tile.value as string))
    others.sort((a, b) => Number(b.kind === 'text') - Number(a.kind === 'text'))
    for (const other of others) {
      const key = [tile.value, ...[tile.id, other.id].sort()].join('|')
      if (seen.has(key) || found.length >= MAX_REPEATED)
        continue
      seen.add(key)
      found.push({ figure: tile.value, tile: tile.id, other_tile: other.id })
    }
  }
  return found
}

/** The height of the board's tiles from the top of the canvas to the lowest visible tile, in whole pixels. */
export function measureBoardHeight(root: Element): number {
  const canvas = root.querySelector('[data-board-canvas]')
  if (!canvas)
    return 0
  const top = canvas.getBoundingClientRect().top
  const bounds = boardBounds(root)
  let bottom = top
  for (const frame of canvas.querySelectorAll<HTMLElement>('.frame[data-tile-id]')) {
    if (frame.closest('[data-wippy-panel-mount]:is([data-wippy-panel-active="false"], [inert])') || hiddenReason(frame, root, bounds))
      continue
    const slot = frame.closest('[data-wippy-panel-mount]') ?? frame
    bottom = Math.max(bottom, slot.getBoundingClientRect().bottom)
  }
  return Math.round(bottom - top)
}
