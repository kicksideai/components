// SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
import { describe, expect, it } from 'vitest'
import type { CompiledTile } from '../types'
import { refreshInputs, refreshPage, refreshTile, tileLabel } from './refresh'
import type { RefreshCounters } from './refresh'
import { buildDataSources, buildTileAttributes } from './tile-attrs'

// The refresh controls of the board (RC2-07). The tile helper reads an input whose `refresh` counter in
// `data-sources` rose, once, and nothing else. A read here is therefore an input whose counter rose
// between two configurations of a tile.

const tiles: Record<string, CompiledTile> = {
  total: { tag: 'dash-kpi', options: { label: 'Total tokens' }, data: { main: { point: 'tokens' } } },
  by_day: { tag: 'dash-chart', data: { main: { point: 'by_day' }, trend: { point: 'trend', required: false } } },
  note: { tag: 'dash-text', options: { label: '  ' } },
}

/** `data-sources` of every tile for the given counters, as the board sets them. */
function sourcesOf(counters: RefreshCounters): Record<string, Record<string, Record<string, unknown>>> {
  const out: Record<string, Record<string, Record<string, unknown>>> = {}
  for (const [id, tile] of Object.entries(tiles))
    out[id] = buildDataSources('/p/x', tile, {}, {}, counters[id]) as Record<string, Record<string, unknown>>
  return out
}

/** The inputs that the tile helper reads between two configurations: those whose counter rose. */
function readsBetween(before: RefreshCounters, after: RefreshCounters): string[] {
  const a = sourcesOf(before)
  const b = sourcesOf(after)
  const reads: string[] = []
  for (const id of Object.keys(tiles)) {
    for (const input of Object.keys(b[id])) {
      if (((b[id][input].refresh as number | undefined) ?? 0) > ((a[id][input].refresh as number | undefined) ?? 0))
        reads.push(`${id}.${input}`)
    }
  }
  return reads
}

describe('the refresh control of a tile', () => {
  it('the refresh control of a tile reads only its inputs', () => {
    const counters: RefreshCounters = {}
    const before = structuredClone(counters)
    const raised = refreshTile(counters, tiles, 'by_day')
    expect(raised).toEqual(['main', 'trend'])
    expect(readsBetween(before, counters)).toEqual(['by_day.main', 'by_day.trend'])
    // The other tile has no counter at all, so its data-sources entry is unchanged.
    expect(counters.total).toBeUndefined()
    expect(sourcesOf(counters).total.main).toEqual(sourcesOf({}).total.main)
  })

  it('raises the counter again on each request, one read for each request', () => {
    const counters: RefreshCounters = {}
    refreshTile(counters, tiles, 'total')
    const afterFirst = structuredClone(counters)
    refreshTile(counters, tiles, 'total')
    expect(counters.total.main).toBe(2)
    expect(readsBetween(afterFirst, counters)).toEqual(['total.main'])
  })

  it('raises nothing for a tile that is not on the page or has no input', () => {
    const counters: RefreshCounters = {}
    expect(refreshTile(counters, tiles, 'missing')).toEqual([])
    expect(refreshTile(counters, tiles, 'note')).toEqual([])
    expect(counters).toEqual({})
  })

  it('writes the counter into data-sources only after a refresh, and keeps it in the attributes', () => {
    expect(sourcesOf({}).total.main).not.toHaveProperty('refresh')
    const counters: RefreshCounters = {}
    refreshTile(counters, tiles, 'total')
    const attrs = new Map(buildTileAttributes({ pageUrl: '/p/x', tileId: 'total', tile: tiles.total, values: {}, requestId: 'r2:total', refreshes: counters.total }))
    const sources = JSON.parse(attrs.get('data-sources') ?? '{}') as Record<string, Record<string, unknown>>
    expect(sources.main.refresh).toBe(1)
    expect(attrs.get('request-id')).toBe('r2:total')
  })

  it('names the control after the label of the tile, else its id', () => {
    expect(tileLabel('total', tiles.total)).toBe('Total tokens')
    expect(tileLabel('note', tiles.note)).toBe('note')
    expect(tileLabel('gone', undefined)).toBe('gone')
  })
})

describe('the page refresh', () => {
  it('the page refresh reads each input once', () => {
    const counters: RefreshCounters = {}
    const before = structuredClone(counters)
    const raised = refreshPage(counters, tiles)
    expect(raised).toEqual({ total: ['main'], by_day: ['main', 'trend'] })
    expect(readsBetween(before, counters).sort()).toEqual(['by_day.main', 'by_day.trend', 'total.main'])
    expect(Object.values(counters).flatMap(own => Object.values(own))).toEqual([1, 1, 1])
  })

  it('reads each input once more on the next page refresh', () => {
    const counters: RefreshCounters = {}
    refreshPage(counters, tiles)
    const before = structuredClone(counters)
    refreshPage(counters, tiles)
    expect(readsBetween(before, counters).sort()).toEqual(['by_day.main', 'by_day.trend', 'total.main'])
    expect(counters.by_day).toEqual({ main: 2, trend: 2 })
  })

  it('lists the inputs of a tile', () => {
    expect(refreshInputs(tiles.by_day)).toEqual(['main', 'trend'])
    expect(refreshInputs(undefined)).toEqual([])
  })
})
