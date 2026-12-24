// SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
import { describe, expect, it } from 'vitest'
import type { CompiledTile, LayoutProp, PanelTreeProp } from '../types'
import { inputsToRefreshAfterAction, tilesToRefreshAfterAction, tilesToRefreshFor } from './params'
import { DEFAULT_FRAME, MIN_TILE_WIDTH, footerHeight, frameMargin, frameMetrics, layoutWithWidths, minBoardWidth, sizeClassFor } from './size'

// Tile contract sections 5.4 and 5.6: the size class of a tile, the frame numbers and the board widths.

describe('sizeClassFor', () => {
  const chart = { medium: 480, expanded: 800 }

  it('is compact below the medium threshold and at 0', () => {
    expect(sizeClassFor(0, chart)).toBe('compact')
    expect(sizeClassFor(479, chart)).toBe('compact')
  })

  it('changes class at 1 px below, at and 1 px above each threshold', () => {
    expect([479, 480, 481].map(w => sizeClassFor(w, chart))).toEqual(['compact', 'medium', 'medium'])
    expect([799, 800, 801].map(w => sizeClassFor(w, chart))).toEqual(['medium', 'expanded', 'expanded'])
  })

  it('is always compact for a tile without thresholds', () => {
    for (const width of [0, 320, 1440, 5000]) {
      expect(sizeClassFor(width, undefined)).toBe('compact')
      expect(sizeClassFor(width, {})).toBe('compact')
    }
  })

  it('works with a medium threshold only, and with an expanded one that does not rise', () => {
    expect(sizeClassFor(700, { medium: 640 })).toBe('medium')
    expect(sizeClassFor(5000, { medium: 640 })).toBe('medium')
    expect(sizeClassFor(900, { medium: 640, expanded: 640 })).toBe('medium')
    expect(sizeClassFor(900, { medium: 640, expanded: 500 })).toBe('medium')
  })

  it('ignores a threshold that is not a usable number', () => {
    expect(sizeClassFor(900, { medium: 'x' as unknown as number, expanded: Number.NaN })).toBe('compact')
  })
})

describe('frame metrics', () => {
  it('uses 12 px margins, 10 px padding and a 24 px footer by default', () => {
    expect(frameMetrics(undefined)).toEqual({ x: 44, y: 68, padding: 10 })
    expect(DEFAULT_FRAME).toEqual({ x: 44, y: 68, padding: 10 })
    expect(frameMargin(DEFAULT_FRAME)).toBe(12)
    expect(footerHeight(DEFAULT_FRAME)).toBe(24)
    expect(DEFAULT_FRAME.x - 2 * frameMargin(DEFAULT_FRAME)).toBe(20)
  })

  it('takes the numbers of the props, so the board and the engine plan with the same ones', () => {
    expect(frameMetrics({ x: 16, y: 44 })).toEqual({ x: 16, y: 44 })
    expect(frameMargin({ x: 16, y: 44 })).toBe(8)
    expect(footerHeight({ x: 16, y: 44 })).toBe(28)
  })

  it('falls back to the default for numbers that cannot be a frame', () => {
    for (const bad of [{ x: -1, y: 38 }, { x: 14, y: 10 }, { x: Number.NaN, y: 38 }, { x: '14', y: '38' } as unknown as { x: number, y: number }])
      expect(frameMetrics(bad)).toEqual(DEFAULT_FRAME)
    expect(frameMetrics({ x: 20, y: 44, padding: 11 })).toEqual(DEFAULT_FRAME)
    expect(frameMetrics({ x: 44, y: 68, padding: Number.NaN })).toEqual(DEFAULT_FRAME)
  })
})

describe('the narrowest board', () => {
  it('keeps a tile alone on its row at 320 px: the canvas is 320 plus what the frame adds', () => {
    expect(MIN_TILE_WIDTH).toBe(320)
    expect(minBoardWidth(DEFAULT_FRAME)).toBe(364)
    expect(minBoardWidth({ x: 14, y: 38 })).toBe(334)
    expect(minBoardWidth({ x: 16, y: 44 })).toBe(336)
  })
})

describe('layoutWithWidths', () => {
  const tree: PanelTreeProp = { direction: 'vertical', children: [{ panel: 't', size: '100px' }] }
  const layout: LayoutProp = { layouts: { default: tree, md: tree, lg: tree, xl: tree } }

  it('uses the board widths of the props as breakpoints when the layout has none', () => {
    expect(layoutWithWidths(layout, { md: 640, lg: 1024, xl: 1440 }).breakpoints).toEqual({ md: 640, lg: 1024, xl: 1440 })
  })

  it('keeps the breakpoints of the engine', () => {
    const own: LayoutProp = { ...layout, breakpoints: { md: 640, lg: 1024, xl: 1440 } }
    expect(layoutWithWidths(own, { md: 1, lg: 2 })).toBe(own)
  })

  it('names only layouts that exist, and leaves the layout alone without widths', () => {
    const small: LayoutProp = { layouts: { default: tree, lg: tree } }
    expect(layoutWithWidths(small, { md: 640, lg: 1024 }).breakpoints).toEqual({ lg: 1024 })
    expect(layoutWithWidths(layout, undefined)).toBe(layout)
  })
})

describe('what a change or an action makes read again (RC1-02, RC1-11)', () => {
  const tiles: Record<string, CompiledTile> = {
    picker: { tag: 'dash-select', param: 'model', params: [], data: { main: { point: 'models' } } },
    two: {
      tag: 'dash-chart',
      data: { main: { point: 'by_day', args: { model: { $param: 'model' } } }, trend: { point: 'trend', args: {} } },
    },
    none: { tag: 'dash-text', params: ['model'] },
    display: { tag: 'dash-text', params: ['model'], data: { main: { point: 'note', args: {} } } },
  }

  it('re-reads only a tile whose data args use the parameter; a display-only parameter and a tile with no input read nothing', () => {
    expect(tilesToRefreshFor(tiles, ['model'])).toEqual(['two'])
    expect(tilesToRefreshFor(tiles, ['day'])).toEqual([])
  })

  it('names the inputs that an action refreshes, so the other input of the tile keeps its data', () => {
    const withAction: Record<string, CompiledTile> = {
      ...tiles,
      two: { ...tiles.two, actions: { go: { confirm: false, refreshes: ['trend'] } } },
    }
    const done = { request_id: 'r1:two', name: 'action-done', detail: { action: 'go', status: 'done' } }
    expect(inputsToRefreshAfterAction(withAction, 'two', 'r1:two', done)).toEqual({ two: ['trend'] })
    expect(tilesToRefreshAfterAction(withAction, 'two', 'r1:two', done)).toEqual(['two'])
    // An action that outlived its request (the tile is at r2 now) still refreshes the inputs on its points.
    expect(inputsToRefreshAfterAction(withAction, 'two', 'r2:two', done)).toEqual({ two: ['trend'] })
    // An id that is newer than the current one is stray.
    expect(inputsToRefreshAfterAction(withAction, 'two', 'r0:two', done)).toEqual({})
  })
})
