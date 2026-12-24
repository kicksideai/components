// SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
import type { FrameMetrics, LayoutProp } from '../types'

/**
 * Sizes of the board and its frames (tile contract sections 5.4 and 5.6). Pure helpers, so the numbers
 * are unit-tested without a DOM.
 */

export type SizeClass = 'compact' | 'medium' | 'expanded'

/** 12 px margins, 10 px padding on each side, no border, and a 24 px footer. */
export const DEFAULT_FRAME: FrameMetrics = { x: 44, y: 68, padding: 10 }
/** The border of a frame, on each side. The frame is a PrimeVue Card, which has none. */
export const FRAME_BORDER = 0
/** Every tile works at this content width (tile contract section 5.5). Below it the board scrolls sideways. */
export const MIN_TILE_WIDTH = 320

/** The narrowest width of the board's canvas: a tile alone on its row, plus what its frame adds. */
export function minBoardWidth(frame: FrameMetrics): number {
  return MIN_TILE_WIDTH + frame.x
}

/** The frame metrics from the props, or the default when they are missing or not usable numbers. */
export function frameMetrics(value: FrameMetrics | undefined): FrameMetrics {
  const x = value?.x
  const y = value?.y
  const padding = value?.padding ?? 0
  if (typeof x !== 'number' || typeof y !== 'number' || !Number.isFinite(x) || !Number.isFinite(y) || !Number.isFinite(padding) || padding < 0 || x < 2 * (FRAME_BORDER + padding) || y < x)
    return { ...DEFAULT_FRAME }
  return value?.padding === undefined ? { x, y } : { x, y, padding }
}

/** The margin on each side of a frame: what is left of `frame.x` after the two borders, split in two. */
export function frameMargin(frame: FrameMetrics): number {
  return (frame.x - 2 * (FRAME_BORDER + (frame.padding ?? 0))) / 2
}

/** The height of the footer, border included: what is left of `frame.y` after `frame.x`. */
export function footerHeight(frame: FrameMetrics): number {
  return frame.y - frame.x
}

/**
 * The size class of a tile element of `width` content pixels (tile contract section 5.4). A threshold
 * that is not a number, or not above the one before it, is ignored; a tile without thresholds is always
 * `compact`. A width that is exactly at a threshold has that class.
 */
export function sizeClassFor(width: number, sizeClasses: Record<string, number> | undefined): SizeClass {
  const medium = sizeClasses?.medium
  const expanded = sizeClasses?.expanded
  const mediumOk = typeof medium === 'number' && Number.isFinite(medium) && medium > 0
  const expandedOk = typeof expanded === 'number' && Number.isFinite(expanded) && expanded > (mediumOk ? medium : 0)
  if (expandedOk && width >= expanded)
    return 'expanded'
  if (mediumOk && width >= medium)
    return 'medium'
  return 'compact'
}

/**
 * The layout the board hands to `@wippy-fe/layout`. The engine's breakpoints win. When the layout has
 * none and the props carry the board widths, the widths become the breakpoints, so the board and the
 * engine use the same numbers (tile contract section 5.6).
 */
export function layoutWithWidths(layout: LayoutProp, widths: Record<string, number> | undefined): LayoutProp {
  if (layout.breakpoints && Object.keys(layout.breakpoints).length > 0)
    return layout
  const breakpoints: Record<string, number> = {}
  for (const [name, width] of Object.entries(widths ?? {})) {
    if (typeof width === 'number' && Number.isFinite(width) && width > 0 && name in layout.layouts)
      breakpoints[name] = width
  }
  return Object.keys(breakpoints).length > 0 ? { ...layout, breakpoints } : layout
}
