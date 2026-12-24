// SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
import { dimensionNames, fieldIndex, readFrame } from './frame.ts'
import type { Frame } from './frame.ts'

/** Severities and priorities, the worst first. Words of one rank keep the order of the data. */
const RANKS = new Map([['urgent', 0], ['critical', 0], ['high', 1], ['medium', 2], ['normal', 2], ['low', 3]])
const NOT_SET = RANKS.size

/** The names of a field with the frame that holds them, or null when the data has no such field. */
function readNames(data: unknown, field: string): { frame: Frame, names: string[], empty: boolean[] } | null {
  const { frame } = readFrame(data)
  const index = frame ? fieldIndex(frame, field) : -1
  if (!frame || index < 0)
    return null
  const cells = frame.rows.map(row => row[index])
  return { frame, names: dimensionNames(cells, field).names, empty: cells.map(cell => cell === null || cell === undefined || cell === '') }
}

/** The rank of every row, or null when a name is neither a severity nor a priority. */
function severityRanks({ names, empty }: { names: string[], empty: boolean[] }): number[] | null {
  const ranks = names.map((name, r) => empty[r] ? NOT_SET : RANKS.get(name.trim().toLowerCase()) ?? -1)
  return ranks.includes(-1) || ranks.every(rank => rank === NOT_SET) ? null : ranks
}

function sortRows(data: unknown, frame: Frame, ranks: number[]): unknown {
  const order = frame.rows.map((_, r) => r).sort((a, b) => (ranks[a] ?? 0) - (ranks[b] ?? 0))
  return { ...(data as object), rows: order.map(r => frame.rows[r]) }
}

/**
 * The data with its rows from the worst severity to the least, when every name of the field is a severity or a priority.
 * Rows with an empty name come last. All other data comes back as it is: its order belongs to the data point.
 */
export function orderBySeverity(data: unknown, field: string): unknown {
  const read = readNames(data, field)
  const ranks = read && severityRanks(read)
  return ranks ? sortRows(data, read.frame, ranks) : data
}

/** The data in the order of the author, `options.order`. Names that it leaves out follow it. Without it, severities get their order. */
export function orderCategories(data: unknown, field: string, order: unknown, severities: boolean): unknown {
  const named = Array.isArray(order) ? order.map(String) : []
  if (named.length === 0)
    return severities ? orderBySeverity(data, field) : data
  const read = readNames(data, field)
  return read ? sortRows(data, read.frame, read.names.map(name => named.includes(name) ? named.indexOf(name) : named.length)) : data
}

/** The tone of each rank. `routine` is a quiet blue-grey of the charts only. */
const TONES = ['bad', 'warning', 'routine', 'neutral'] as const

/**
 * The tones of the author with one for each severity: bad for urgent, warning for high, routine for normal and neutral for
 * low. The tall bar of the normal cases must not draw the eye before the urgent ones, so the `info` of an author is also
 * the quiet routine tone there. Other categories have the tones of the author only.
 */
export function severityTones(data: unknown, field: string, authored?: unknown): Record<string, unknown> {
  const given = authored && typeof authored === 'object' ? authored as Record<string, unknown> : {}
  const read = readNames(data, field)
  const ranks = read && severityRanks(read)
  if (!ranks)
    return given
  const tones = Object.fromEntries(read.names.map((name, r) => [name, TONES[ranks[r] ?? 0] ?? 'neutral']))
  return { ...tones, ...Object.fromEntries(Object.entries(given).map(([name, tone]) => [name, tone === 'info' && tones[name] === 'routine' ? 'routine' : tone])) }
}
