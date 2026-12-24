// SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
import type { CompiledTile } from '../types'
import { composedElements, measureFrameContent, tableMetrics } from './inspect'
import type { TileNeed } from './rows'

/**
 * Measures the slot height that the content of a tile needs, for rows with content height (rows.ts decides what a row
 * does with it). A need never depends on the height that the tile has now, so a new row height cannot change the need:
 * `naturalHeight` proves it for each new value by a measurement at two other heights.
 */

/** A table shows this many rows. After that it scrolls inside, with its cue. */
export const TABLE_ROWS = 12
/** The room of the scroll cue of a table that does not show it yet: one line of 12 px text at 1.5 and 4 px above. */
const CUE_PX = 22
/** The message of a tile without data gets the height of its text between these limits, frame excluded. */
const STATE_MIN = 72
const STATE_MAX = 320
/** No row gets taller for the content of one tile. A longer text scrolls inside its tile. */
const SLOT_MAX = 2000
/** Two measurements of one content differ by less than this. */
const SAME_PX = 2
/** The preferred height of a tile with no natural height, for example an artifact that fills its place. */
const FILLER_PX = 320

const isChart = (type: string) => /^chart(?:\.|$)/.test(type)
/** Tiles of text and numbers. A drawing in them, such as the arrow of a select, has a size of its own. */
const isReading = (type: string) => ['text', 'kpi', 'stats', 'table'].includes(type) || type.startsWith('control.')
/** A live number changes the text of these tiles all the time, so they change their height only for a clear difference. */
export const isSteady = (type: string) => type === 'kpi' || type === 'stats'

/** What a tile needs before anybody measured it. The minimum of its claim is the content height, without the frame. */
export function firstNeed(tile: CompiledTile | undefined, frameY: number): TileNeed {
  const type = tile?.tile ?? ''
  const claimed = typeof tile?.min_content_height === 'number' && tile.min_content_height > 0 ? tile.min_content_height + frameY : 0
  if (isChart(type))
    return { chart: true, height: null, fallback: claimed || FILLER_PX + frameY }
  return { height: null, fallback: isReading(type) && claimed ? claimed : Math.max(claimed, FILLER_PX) }
}

const px = (value: string) => Number.parseFloat(value) || 0

/** The height of a box with its margins, or 0 for a box that takes no room in the flow. */
function outerHeight(element: Element): number {
  const style = getComputedStyle(element)
  if (style.display === 'none' || style.position === 'absolute' || style.position === 'fixed')
    return 0
  return element.getBoundingClientRect().height + px(style.marginTop) + px(style.marginBottom)
}

/**
 * What stands between the content of a tile and the edge of its slot: margins, padding, borders and the footer. It is
 * the sum of these parts and not a difference of two boxes, because page CSS can give the content less than its place.
 */
function chromeHeight(frame: Element, content: Element): number {
  let height = outerHeight(frame) - frame.getBoundingClientRect().height
  for (let node = content; node !== frame && node.parentElement; node = node.parentElement) {
    const parent = node.parentElement
    const style = getComputedStyle(parent)
    const others = [...parent.children].filter(child => child !== node).map(outerHeight).filter(other => other > 0)
    height += px(style.paddingTop) + px(style.paddingBottom) + px(style.borderTopWidth) + px(style.borderBottomWidth)
      + others.reduce((sum, other) => sum + other + px(style.rowGap), 0)
  }
  return height
}

/** The margin of the first or last paragraph that collapses out of the wrappers around it. No box contains it. */
function edgeMargin(content: Element, edge: 'Top' | 'Bottom'): number {
  let node: Element | null = content.querySelector(':scope > *')?.shadowRoot?.querySelector('[data-tile-scroll]') ?? null
  let margin = 0
  while (node) {
    const inner: Element[] = [...(node.shadowRoot ?? node).children].filter(child => outerHeight(child) > 0)
    node = (edge === 'Top' ? inner[0] : inner[inner.length - 1]) ?? null
    if (!node)
      break
    const style = getComputedStyle(node)
    margin = Math.max(margin, px(style[`margin${edge}`]))
    if (px(style[`padding${edge}`]) > 0 || px(style[`border${edge}Width`]) > 0 || style.display !== 'block')
      break
  }
  return margin
}

function find(content: Element, selector: string): Element | undefined {
  for (const { element } of composedElements(content)) {
    if (element.matches(selector))
      return element
  }
}

/**
 * The least height of a chart: its title, its legend and its other lines, and the smallest plot that its styles allow. A bar
 * chart whose names do not fit side by side tells the plot height at which its bars lie down (category-axis.ts).
 */
function chartLeast(content: Element): number | null {
  const figure = find(content, '.dash-chart')
  if (!figure || figure.querySelector('.dash-chart__plot') === null)
    return null
  const style = getComputedStyle(figure)
  let height = px(style.paddingTop) + px(style.paddingBottom)
  for (const child of figure.children) {
    if (!child.matches('.dash-chart__viewport-group')) {
      height += outerHeight(child)
      continue
    }
    const group = getComputedStyle(child)
    // A narrow round chart has a fixed plot (`flex: 0 0 200px`). The basis of every other plot is 0.
    height += Math.max(px(group.minHeight), px((child as HTMLElement).dataset.plotWanted ?? ''), group.flexGrow === '0' ? px(group.flexBasis) : 0)
    for (const line of child.querySelectorAll(':scope > .dash-chart__scroll-cue'))
      height += outerHeight(line)
  }
  return Math.ceil(height)
}

/** The message of a tile that has no data to show. It lies over the tile, so its own box says nothing. */
function stateHeight(panel: Element): number {
  const style = getComputedStyle(panel)
  const lines = [...panel.children].map(outerHeight)
  const height = px(style.paddingTop) + px(style.paddingBottom) + lines.reduce((sum, line) => sum + line, 0) + Math.max(0, lines.length - 1) * px(style.rowGap)
  return Math.min(STATE_MAX, Math.max(STATE_MIN, Math.ceil(height)))
}

/** The height of the content as it stands, frame excluded, or null for content that takes the size of its place. */
function contentHeight(frame: HTMLElement, content: Element): number | null {
  const type = frame.dataset.tileType ?? ''
  const metrics = type === 'table' ? tableMetrics(content) : undefined
  if (type === 'table' && !metrics)
    return null
  const { plot, content_px, fitContent, tableFit } = measureFrameContent(frame, content, metrics, TABLE_ROWS, isReading(type))
  if (plot || content_px <= 0)
    return null
  if (!metrics)
    return type === 'text' ? Math.max(content_px, fitContent + edgeMargin(content, 'Bottom')) : content_px + edgeMargin(content, 'Top') + edgeMargin(content, 'Bottom')
  // The cue stands below the table only while something is out of sight, so its room belongs to a table that keeps it.
  const cue = metrics.viewport.parentElement?.querySelector<HTMLElement>('[data-table-scroll-cue]')
  const keeps = tableFit !== undefined || metrics.viewport.hasAttribute('data-table-horizontal-scroll')
  return (tableFit ?? content_px) + (keeps ? (cue ? 0 : CUE_PX) : -(cue?.offsetHeight ?? 0))
}

/**
 * Call `read` while a number card has its own size. A long number makes its font smaller, and then the card lower. The
 * trend line of a card takes the free height of its place, so it counts with its least height.
 */
function atOwnSize<T>(content: Element, read: () => T): T {
  const changed: Array<[HTMLElement, string]> = []
  for (const { element } of composedElements(content)) {
    if (!(element instanceof HTMLElement))
      continue
    const number = element.matches('.dash-kpi__value') && element.style.fontSize !== ''
    const course = element.matches('.dash-kpi__course')
    if (!number && !course && !element.matches('.dash-kpi__trend'))
      continue
    changed.push([element, element.style.cssText])
    if (number)
      element.style.fontSize = ''
    // Only a small card pushes its trend to the lower edge. A lead card keeps a fixed space above it.
    else if (course)
      Object.assign(element.style, { flex: 'none', ...(element.closest('.dash-kpi--hero, .dash-kpi--support') ? {} : { marginBlockStart: '0' }) })
    else
      Object.assign(element.style, { flex: 'none', height: getComputedStyle(element).minHeight })
  }
  try {
    return read()
  }
  finally {
    for (const [element, style] of changed)
      element.style.cssText = style
  }
}

/** Call `read` while the place of the content has another height. Nothing is painted in between, and no scroll position is lost. */
function atHeight<T>(content: HTMLElement, height: number, read: () => T): T {
  const { flex } = content.style
  const scrolled = [...composedElements(content)].flatMap(({ element }) => element.scrollTop > 0 ? [[element, element.scrollTop] as const] : [])
  content.style.flex = `0 0 ${height}px`
  try {
    return read()
  }
  finally {
    content.style.flex = flex
    for (const [element, top] of scrolled)
      element.scrollTop = top
  }
}

export type Measured =
  /** The slot height that the tile needs. `least` for a chart: it fills a taller slot. */
  | { kind: 'height', px: number }
  /** The content takes the size of its place, so the page decides. */
  | { kind: 'fills' }
  /** Nothing to measure yet. The row keeps its height. */
  | { kind: 'unknown' }

/**
 * The slot height of one tile. `isNews` tells whether a height would change the row:
 * only then the measurement at two other heights runs. Content that follows its place (`height: 100%`) has no natural
 * height, and this keeps it from growing with its row for ever.
 */
export function naturalHeight(frame: HTMLElement, isNews: (px: number) => boolean): Measured {
  const content = frame.querySelector<HTMLElement>('.frame__tile')
  if (!content)
    return { kind: 'unknown' }
  if (getComputedStyle(frame).display === 'none')
    return { kind: 'height', px: 0 }
  const box = frame.getBoundingClientRect()
  if (box.width <= 1)
    return { kind: 'unknown' }
  // A tile ends in the room of its empty footer, so this room is not added. A chart keeps it: its plot takes any room.
  const overlap = isChart(frame.dataset.tileType ?? '') ? 0 : Math.min(0, px(getComputedStyle(content).marginBottom))
  const chrome = chromeHeight(frame, content) + overlap
  const slot = (height: number): Measured => ({ kind: 'height', px: Math.min(SLOT_MAX, height + chrome) })
  const panel = frame.querySelector('.frame__state')
  if (panel) {
    return /^(?:loading|refreshing|computing)/.test(panel.getAttribute('data-frame-panel') ?? '')
      ? { kind: 'unknown' }
      : slot(stateHeight(panel))
  }
  if (isChart(frame.dataset.tileType ?? '')) {
    const least = chartLeast(content)
    return least === null ? { kind: 'unknown' } : slot(least)
  }
  return atOwnSize(content, () => {
    const now = contentHeight(frame, content)
    if (now === null)
      return frame.dataset.frameStatus === 'ready' ? { kind: 'fills' } : { kind: 'unknown' }
    if (!isNews(Math.min(SLOT_MAX, now + chrome)))
      return slot(now)
    const [low, high] = [100, 300].map(extra => atHeight(content, now + extra, () => contentHeight(frame, content)))
    return low === null || high === null || Math.abs(high - low) > SAME_PX ? { kind: 'fills' } : slot(low)
  })
}

/** Renderers of the Host draw all the time, for example while the pointer moves. Their insides say nothing about the height. */
const RENDERER = /^wippy-(?:chartjs|echarts)$/

export interface Watchable {
  /** A change of nodes or text in these can change the need. */
  roots: ShadowRoot[]
  /** These have the height of their content, so their resize is a change of the need, for example when a font arrives. */
  boxes: Element[]
}

/** What to watch below a frame to learn that its content changed. */
export function watchable(frame: Element): Watchable {
  const roots: ShadowRoot[] = []
  const boxes: Element[] = []
  const visit = (scope: ParentNode) => {
    boxes.push(...scope.querySelectorAll('.dash-table__grid, .dash-text > *, .dash-kpi > *, .dash-kpi__details, .dash-stats, .dash-stats__title, .dash-chart__title, .dash-chart__legend, .dash-chart__total, .dash-chart__context, .dash-ring__denominator, .frame__state > *, .dash-artifact__frame'))
    for (const element of scope.querySelectorAll('*')) {
      if (!element.shadowRoot || RENDERER.test(element.localName))
        continue
      roots.push(element.shadowRoot)
      visit(element.shadowRoot)
      // The top boxes of an unknown component have the height of its content, or they follow their place and never change the need.
      if (!element.localName.startsWith('dash-'))
        boxes.push(...element.shadowRoot.children)
    }
  }
  visit(frame)
  return { roots, boxes: boxes.filter(box => box.localName !== 'style' && box.localName !== 'link') }
}
