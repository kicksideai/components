// SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
export const maxMountedColumns = 8

// columnStride is a column's width with its gap: up to five columns fill the board, and when there are more, or not all
// fit at their smallest width, the edge of the next one stays visible.
export function columnStride(width: number, count: number, gap: number, smallest: number, edge: number) {
  const least = smallest + gap
  const fill = (width + gap) / (count || 1)
  if (count <= 5 && fill >= least) return fill
  const shown = Math.max(1, Math.min(5, count, Math.floor((width + gap - edge) / least)))
  return Math.max(least, (width + gap - edge) / shown)
}

export function boardWindow(offset: number, width: number, stride: number, count: number, pinned?: number) {
  const start = Math.max(0, Math.floor(offset / stride) - 1)
  const end = Math.min(count, start + maxMountedColumns, Math.ceil((offset + width) / stride) + 1)
  const indices = Array.from({ length: Math.max(0, end - start) }, (_, index) => index + start)
  if (pinned !== undefined && pinned >= 0 && pinned < count && !indices.includes(pinned)) {
    if (indices.length === maxMountedColumns) indices.pop()
    indices.push(pinned)
    indices.sort((a, b) => a - b)
  }
  return indices
}

// The rows of one column: a card is as high as its content, so each row has its own top.
export interface RowLayout { tops: number[]; heights: number[]; size: number }

export function rowLayout(heights: number[], gap: number): RowLayout {
  let size = 0
  const tops = heights.map(height => {
    const top = size
    size += height + gap
    return top
  })
  return { tops, heights, size }
}

function firstRow(layout: RowLayout, reached: (row: number) => boolean) {
  let low = 0
  let high = layout.tops.length
  while (low < high) {
    const middle = (low + high) >> 1
    if (reached(middle)) high = middle
    else low = middle + 1
  }
  return low
}

// The first row that ends below the offset.
export function rowAtOffset(offset: number, layout: RowLayout) {
  return firstRow(layout, row => layout.tops[row] + layout.heights[row] > offset)
}

// The place a card dropped at the offset takes: before the first row whose middle lies below it.
export function rowAt(offset: number, layout: RowLayout) {
  return firstRow(layout, row => layout.tops[row] + layout.heights[row] / 2 > offset)
}

export function rowWindow(offset: number, height: number, layout: RowLayout) {
  const count = layout.tops.length
  const start = Math.max(0, rowAtOffset(offset, layout) - 1)
  const end = Math.min(count, firstRow(layout, row => layout.tops[row] >= offset + height) + 1)
  return Array.from({ length: Math.max(0, end - start) }, (_, index) => index + start)
}

export interface MoveIntent {
  item: string
  source: string
  target: string
  after?: string
  before?: string
}

export function moveIntent(
  item: string, source: string, target: string, ids: readonly string[], anchor?: string, side: 'before' | 'after' = 'after',
): MoveIntent | undefined {
  if (item === anchor) return
  const neighbors = ids.filter(id => id !== item)
  const anchorIndex = anchor === undefined ? -1 : neighbors.indexOf(anchor)
  if (anchor !== undefined && anchorIndex < 0) return
  const index = anchorIndex < 0 ? neighbors.length : anchorIndex + (side === 'after' ? 1 : 0)
  const before = neighbors[index]
  const after = neighbors[index - 1]
  if (source === target && (ids.indexOf(item) === index || (!before && !after))) return
  return { item, source, target, ...(after ? { after } : {}), ...(before ? { before } : {}) }
}
