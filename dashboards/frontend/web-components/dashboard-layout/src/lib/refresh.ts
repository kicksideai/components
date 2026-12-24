// SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
import type { CompiledTile } from '../types'

/**
 * Refresh of a tile or of the page (RC2-07).
 *
 * The board keeps one counter for each input of each tile. A refresh raises the counters of the inputs to
 * read and gives the tile a new request-id. The tile helper reads an input whose counter rose, once, and
 * reads nothing else: an input that is not named keeps its data and its request in flight. The counter is
 * written into the `refresh` member of the input's entry in `data-sources`.
 */
export type RefreshCounters = Record<string, Record<string, number>>

/** The inputs of a tile that a refresh reads: every input of the tile. */
export function refreshInputs(tile: CompiledTile | undefined): string[] {
  return Object.keys(tile?.data ?? {})
}

/**
 * Raise the counter of every input of one tile by one. Returns the inputs that were raised, in the
 * order of the tile's data. A tile that is not on the page raises nothing.
 */
export function refreshTile(counters: RefreshCounters, tiles: Record<string, CompiledTile>, tileId: string): string[] {
  const tile = tiles[tileId]
  if (!tile)
    return []
  const inputs = refreshInputs(tile)
  if (inputs.length === 0)
    return []
  const own = counters[tileId] ?? (counters[tileId] = {})
  for (const input of inputs)
    own[input] = (own[input] ?? 0) + 1
  return inputs
}

/**
 * Raise the counter of every input of every tile by one, once. Returns the raised inputs of each tile.
 * One page refresh therefore makes exactly one read for each input, however many tiles share a point.
 */
export function refreshPage(counters: RefreshCounters, tiles: Record<string, CompiledTile>): Record<string, string[]> {
  const raised: Record<string, string[]> = {}
  for (const id of Object.keys(tiles)) {
    const inputs = refreshTile(counters, tiles, id)
    if (inputs.length > 0)
      raised[id] = inputs
  }
  return raised
}

/** The label that names a tile's refresh control: the tile's `label` option, else its id. */
export function tileLabel(tileId: string, tile: CompiledTile | undefined): string {
  const label = tile?.options?.label
  return typeof label === 'string' && label.trim() !== '' ? label.trim() : tileId
}
