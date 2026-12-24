// SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
import type { LayoutProp, PanelSlotProp, PanelTreeProp } from '../types'
import { isTree, pixelSize } from './layout'

/**
 * Rows that take the height of their content (tile contract section 5.6, `layout.row_height`). Pure helpers: they turn
 * a stored layout tree and the needed height of each tile into the tree that the layout engine gets. The engine stays
 * as it is. row-needs.ts measures the needs, and content-rows.ts connects both to the board.
 *
 * Every height here is the height of a slot: the content of the tile plus its frame.
 */

/** The limits of the preferred height of a chart. Its title, its legend and its least plot can ask for more. */
export const CHART_MIN = 260
export const CHART_MAX = 420
/** The preferred height of a chart that names none, on a board narrower than 640 px. */
const PHONE_CHART = 320
const PHONE_WIDTH = 640
/** A hidden tile keeps one pixel: the engine switches off a panel without a size, and then nobody could measure it. */
export const HIDDEN_ROW_PX = 1
/** The height of a tile that nobody described. */
const UNKNOWN_TILE_PX = 240

export interface TileNeed {
  /** A chart fills its slot. It takes the height that the page prefers, and `height` is the least that it needs. */
  chart?: boolean
  /** The measured height, or null before the first measurement and for a tile with no natural height. */
  height: number | null
  /** The height to use when there is no measurement and the tree has no px size. */
  fallback: number
}

export type TileNeeds = Record<string, TileNeed>
type LayoutNode = PanelSlotProp | PanelTreeProp

/** Rows follow the content unless the layout asks for fixed rows. */
export function isContentMode(layout: LayoutProp | undefined): boolean {
  return layout?.row_height !== 'fixed'
}

/** The px height that the stored tree gives to each panel, or null when its row has no px size. */
export function storedHeights(tree: PanelTreeProp): Record<string, number | null> {
  const found: Record<string, number | null> = {}
  const walk = (node: LayoutNode, height: number | null) => {
    if (!isTree(node)) {
      found[node.panel] = height
      return
    }
    if (node.direction === 'horizontal') {
      node.children.forEach(child => walk(child, height))
      return
    }
    const tracks = node.children.map(child => pixelSize(child.size))
    const flexible = tracks.filter(track => track === null).length
    const rest = height === null || flexible === 0 ? 0 : Math.max(0, height - tracks.reduce<number>((sum, track) => sum + (track ?? 0), 0))
    node.children.forEach((child, index) => {
      const least = isTree(child) ? null : pixelSize(child.minSize)
      const share = rest > 0 ? rest / flexible : null
      walk(child, tracks[index] ?? (share === null ? least : Math.max(share, least ?? 0)))
    })
  }
  walk(tree, null)
  return found
}

interface Sized {
  node: LayoutNode
  need: number
  /** A chart stands in this node, so spare height is of use here. */
  fills: boolean
  children: Sized[]
}

function slotNeed(need: TileNeed | undefined, stored: number | null, width: number): number {
  if (!need)
    return stored ?? UNKNOWN_TILE_PX
  if (!need.chart)
    return Math.max(HIDDEN_ROW_PX, Math.ceil(need.height ?? stored ?? need.fallback))
  if (need.height === 0)
    return HIDDEN_ROW_PX
  const preferred = stored ?? (width > 0 && width < PHONE_WIDTH ? Math.min(PHONE_CHART, need.fallback) : need.fallback)
  return Math.ceil(Math.max(need.height ?? 0, Math.min(CHART_MAX, Math.max(CHART_MIN, preferred))))
}

const total = (items: Sized[]) => items.reduce((sum, item) => sum + item.need, 0)

/** Stacks of the same form side by side keep their tracks on one line, for example a number card above each of two charts. */
function alignTracks(columns: Sized[]) {
  const [first] = columns
  const same = columns.length > 1 && columns.every(column => isTree(column.node) && column.node.direction === 'vertical'
    && column.children.length === first.children.length && column.children.length > 1
    && column.children.every((track, index) => !isTree(track.node) && track.fills === first.children[index].fills))
  if (!same)
    return
  first.children.forEach((_, index) => {
    const tallest = Math.max(...columns.map(column => column.children[index].need))
    columns.forEach((column) => { column.children[index].need = tallest })
  })
  columns.forEach((column) => { column.need = total(column.children) })
}

/**
 * A chart takes the height of the tiles beside it when they are shorter, so that their cards do not stay half empty. This
 * holds only for a height that nobody chose: the row has none, or it has the one that the engine writes, which is the
 * claim of its tallest tile. A row of charts alone keeps its height, and so does a row whose other tiles have no data yet.
 */
function fitCharts(row: Sized[], needs: TileNeeds, stored: Record<string, number | null>) {
  const tiles = row.map(({ node }) => isTree(node) ? undefined : { need: needs[node.panel], stored: stored[node.panel] ?? null })
  if (!tiles.every(tile => tile?.need !== undefined))
    return
  const others = row.filter(item => !item.fills && item.need > HIDDEN_ROW_PX)
  const measured = tiles.every(tile => tile!.need!.chart || tile!.need!.height !== null)
  const claims = tiles.map(tile => tile!.need!.fallback)
  if (others.length === 0 || !measured || !tiles.every(tile => tile!.stored === null || claims.includes(tile!.stored)))
    return
  const tallest = Math.max(...others.map(item => item.need))
  row.forEach((item, index) => {
    if (item.fills && item.need > HIDDEN_ROW_PX)
      item.need = Math.min(item.need, Math.max(tallest, CHART_MIN, Math.ceil(tiles[index]!.need!.height ?? 0)))
  })
}

function size(node: LayoutNode, needs: TileNeeds, stored: Record<string, number | null>, width: number): Sized {
  if (!isTree(node)) {
    const need = needs[node.panel]
    return { node, need: slotNeed(need, stored[node.panel] ?? null, width), fills: need?.chart === true, children: [] }
  }
  const children = node.children.map(child => size(child, needs, stored, width))
  if (node.direction === 'horizontal') {
    alignTracks(children)
    fitCharts(children, needs, stored)
  }
  return {
    node,
    need: node.direction === 'vertical' ? total(children) : Math.max(HIDDEN_ROW_PX, ...children.map(child => child.need)),
    fills: children.some(child => child.fills),
    children,
  }
}

/** Share whole pixels over the tracks that can use them: the ones with a chart, else every visible one. */
function shareRest(items: Sized[], rest: number): number[] {
  const charts = items.filter(item => item.fills)
  const visible = items.filter(item => item.need > HIDDEN_ROW_PX)
  const takers = charts.length ? charts : visible.length ? visible : items
  const each = Math.floor(rest / takers.length)
  let odd = rest - each * takers.length
  return items.map(item => item.need + (takers.includes(item) ? each + (odd-- > 0 ? 1 : 0) : 0))
}

/** The node with the heights of its vertical tracks in px. Widths stay as the page stores them. */
function place(item: Sized, height: number, parent: PanelTreeProp['direction'] | null): LayoutNode {
  const { node } = item
  const own = parent === 'vertical' ? `${height}px` : node.size
  if (!isTree(node)) {
    if (parent !== 'vertical')
      return { ...node, size: own ?? '1fr' }
    const { minSize: _min, maxSize: _max, ...rest } = node
    return { ...rest, size: `${height}px` }
  }
  const tracks = node.direction === 'vertical' ? shareRest(item.children, Math.max(0, height - item.need)) : item.children.map(() => height)
  return {
    ...node,
    ...(own === undefined ? {} : { size: own }),
    children: item.children.map((child, index) => place(child, tracks[index], node.direction)),
  }
}

/**
 * The tree for the layout engine: each row has the height of its tallest column, in px. The root is always a vertical
 * tree, because the engine stretches a horizontal root to the height of the page.
 * `width` is the width of the board. It decides the height of a chart for which the page prefers none.
 */
export function contentTree(tree: PanelTreeProp, needs: TileNeeds, width: number): PanelTreeProp {
  if (tree.children.length === 0)
    return tree
  const item = size(tree, needs, storedHeights(tree), width)
  if (tree.direction === 'vertical')
    return place(item, item.need, null) as PanelTreeProp
  return { direction: 'vertical', children: [place(item, item.need, 'vertical')] }
}

/** Every layout of the page with rows of content height, so that a change of breakpoint starts from a good estimate. */
export function contentLayout(layout: LayoutProp, needs: TileNeeds, width: number): LayoutProp {
  return {
    ...layout,
    layouts: Object.fromEntries(Object.entries(layout.layouts).map(([name, tree]) => [name, contentTree(tree, needs, width)])),
  }
}

/** A row shrinks only for more than this, so that a small change of the content does not move the page. */
export const SHRINK_PX = 24
/** The same for a tile of numbers that already fits its width: its text wraps and unwraps while a number changes. */
export const STEADY_SHRINK_PX = 60
/** A tile that shrinks and grows again twice within this time keeps its largest height. */
const FLIP_WINDOW_MS = 5000
const MAX_FLIPS = 2

export interface Hold {
  height: number | null
  /** When the tile grew again after it had shrunk. */
  flips: number[]
  shrank: boolean
}

export const newHold = (): Hold => ({ height: null, flips: [], shrank: false })

/**
 * The height that a tile keeps after a new measurement: it grows at once, and it shrinks only for a clear difference.
 * The same object comes back when the height stays.
 */
export function holdHeight(hold: Hold, measured: number, at: { now: number, steady?: boolean, resized?: boolean }): Hold {
  const height = Math.ceil(measured)
  if (hold.height === null)
    return { ...hold, height }
  // Another width is a new start: the back and forth of before says nothing about it.
  const recent = at.resized ? [] : hold.flips.filter(time => at.now - time < FLIP_WINDOW_MS)
  if (height > hold.height)
    return { height, flips: hold.shrank && !at.resized ? [...recent, at.now] : recent, shrank: false }
  const limit = at.steady && !at.resized ? STEADY_SHRINK_PX : SHRINK_PX
  if (hold.height - height > limit && recent.length < MAX_FLIPS)
    return { height, flips: recent, shrank: true }
  return hold
}

/** A row of which less than this is in view counts as a row above. */
const SLIVER_PX = 40

/**
 * How much the rows above a line grew, in px. `line` is the distance from the top of the rows to the top of what the
 * viewer sees. The board scrolls by the result, so that the text in view stays in its place.
 */
export function growthAbove(before: PanelTreeProp, after: PanelTreeProp, line: number): number {
  if (before.children.length !== after.children.length)
    return 0
  let bottom = 0
  let growth = 0
  for (const [index, child] of before.children.entries()) {
    const height = pixelSize(child.size) ?? 0
    bottom += height
    if (line <= 0 || bottom - line >= SLIVER_PX)
      break
    growth += (pixelSize(after.children[index].size) ?? 0) - height
  }
  return growth
}
