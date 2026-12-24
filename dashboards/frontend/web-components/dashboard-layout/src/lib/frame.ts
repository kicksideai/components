// SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
import type { CompiledTile, RenderStateDetail, StateChoice, StateDisplay } from '../types'

/**
 * Frame state of one tile (tile contract sections 3 and 4.4).
 *
 * The board draws the frame from `render-state` events. A tile that reports nothing still gets a
 * timeout. Everything here is pure, so request-id ordering, deadlines and the state display preference
 * are unit-tested.
 */

export const FIRST_STATE_DEADLINE_MS = 10_000
export const COMPUTING_DEADLINE_MS = 60_000
export const COMPONENT_LOAD_DEADLINE_MS = 15_000

/** Where `data_as_of` came from (data point contract section 4.2). */
export type DataAsOfBasis = 'source' | 'live_read' | 'fetched'

export interface FrameWarning {
  code: string
  message: string
}

/** The most warnings that a frame keeps. */
export const MAX_WARNINGS = 10

export type FrameStatus =
  | 'loading-component'
  | 'load-failed'
  | 'incompatible'
  | 'loading'
  | 'refreshing'
  | 'computing'
  | 'ready'
  | 'empty'
  | 'denied'
  | 'error'
  | 'timeout'

export interface FrameState {
  requestId: string
  status: FrameStatus
  /** True once the current request-id has reached a terminal state. Timeouts stop applying then. */
  settled: boolean
  /** True when the frame timed out while the tile reported `computing`, so the message names the right limit. */
  timedOutWhileComputing: boolean
  errorCode: string | null
  errorMessage: string | null
  /** The option or field that the error names (for example `artifact_id`), when the tile says one. */
  errorField: string | null
  computedAt: string | null
  dataAsOf: string | null
  /** Where `dataAsOf` came from. `null` for a tile package that does not say. */
  dataAsOfBasis: DataAsOfBasis | null
  /** When the tile last got its data (`updated_at`). Only a tile whose source gave a data time sends it. */
  updatedAt: string | null
  /** Whether the messages of the tile's subscriptions arrive. `null` for a tile without one. */
  live: boolean | null
  sourceTitle: string | null
  stale: boolean
  completeness: string | null
  /** Messages that come with the data. At most `MAX_WARNINGS`. */
  warnings: FrameWarning[]
  /** True while the tile shows data from an earlier read (`has_data` of `render-state`). */
  hasData: boolean
  /** Optional inputs that were denied or failed. */
  missingInputs: string[]
}

const TERMINAL = new Set<string>(['ready', 'empty', 'denied', 'error'])

export function isTerminal(status: string): boolean {
  return TERMINAL.has(status)
}

export function initialFrame(requestId: string, status: FrameStatus = 'loading-component'): FrameState {
  return {
    requestId,
    status,
    settled: false,
    timedOutWhileComputing: false,
    errorCode: null,
    errorMessage: null,
    errorField: null,
    computedAt: null,
    dataAsOf: null,
    dataAsOfBasis: null,
    updatedAt: null,
    live: null,
    sourceTitle: null,
    stale: false,
    completeness: null,
    warnings: [],
    hasData: false,
    missingInputs: [],
  }
}

/**
 * A new request-id restarts the frame. Source details and `hasData` stay, so a refresh does not blank
 * the footer, and the tile that carries its data over to the new request is not covered for a moment.
 */
export function restartFrame(prev: FrameState | undefined, requestId: string, status: FrameStatus): FrameState {
  const next = initialFrame(requestId, status)
  if (prev) {
    next.computedAt = prev.computedAt
    next.dataAsOf = prev.dataAsOf
    next.dataAsOfBasis = prev.dataAsOfBasis
    next.updatedAt = prev.updatedAt
    // Another component has its own subscriptions.
    next.live = status === 'loading' ? prev.live : null
    next.sourceTitle = prev.sourceTitle
    next.hasData = prev.hasData && status === 'loading'
  }
  return next
}

/** The basis of `data_as_of`, or `null` for a missing or unknown value. */
export function parseBasis(value: unknown): DataAsOfBasis | null {
  return value === 'source' || value === 'live_read' || value === 'fetched' ? value : null
}

/** The well-formed warnings of a detail: objects with a text `message`. At most `MAX_WARNINGS`. */
export function parseWarnings(value: unknown): FrameWarning[] {
  if (!Array.isArray(value))
    return []
  const out: FrameWarning[] = []
  for (const item of value) {
    if (out.length >= MAX_WARNINGS)
      break
    if (!item || typeof item !== 'object')
      continue
    const { code, message } = item as { code?: unknown, message?: unknown }
    if (typeof message !== 'string' || message.trim() === '')
      continue
    out.push({ code: typeof code === 'string' ? code : '', message: message.trim() })
  }
  return out
}

/**
 * The time that the frame shows as the age of the data: `data_as_of`, and `computed_at` only when a tile
 * package does not send `data_as_of`. The quiet footer uses it.
 */
export function dataTime(state: Pick<FrameState, 'dataAsOf' | 'computedAt'>): string | null {
  return state.dataAsOf ?? state.computedAt
}

/**
 * The time at which the tile last got its data, for the report line and the host. A source can give the age of a file that
 * the tile read just now, so that age does not count: the time of the read does. A tile package that sends no
 * `updated_at` counts with the time at which its result was computed.
 */
export function readTime(state: Pick<FrameState, 'updatedAt' | 'dataAsOf' | 'dataAsOfBasis' | 'computedAt'>): string | null {
  return state.updatedAt ?? (state.dataAsOfBasis === 'source' ? state.computedAt : null) ?? dataTime(state)
}

/** "just now", "5 min ago" or, from 60 minutes on, "3 h ago". */
export function agoText(time: number, now: number): string {
  const minutes = Math.max(0, Math.floor((now - time) / 60_000))
  return minutes === 0 ? 'just now' : minutes < 60 ? `${minutes} min ago` : `${Math.floor(minutes / 60)} h ago`
}

/**
 * The words before the time in the full footer. The label follows `data_as_of_basis` only (data point
 * contract section 4.2): equal times do not make a read live. A tile package without a basis, or a basis
 * without a time, gets the neutral label `Updated`.
 */
export function footerTimeLabel(basis: DataAsOfBasis | null): string {
  switch (basis) {
    case 'source': return 'Data as of'
    case 'live_read': return 'Live data, read'
    default: return 'Updated'
  }
}

/** The basis in words, for the tooltip of the refresh control. Empty when the tile does not say. */
export function basisDescription(basis: DataAsOfBasis | null): string {
  switch (basis) {
    case 'source': return 'the source gave the data time'
    case 'live_read': return 'the data was read from its source at that time'
    case 'fetched': return 'the time that the data was fetched'
    default: return ''
  }
}

/**
 * Apply one `render-state` event. An event for another request-id is ignored, so a slow tile
 * cannot overwrite the frame of a newer configuration. Returns the same object when ignored.
 */
export function applyRenderState(state: FrameState, detail: RenderStateDetail): FrameState {
  if (!detail || detail.request_id !== state.requestId)
    return state
  // A tile that is not mounted for this configuration (load failure, incompatibility) has no say.
  if (state.status === 'incompatible')
    return state
  const status = detail.status
  if (status !== 'loading' && status !== 'refreshing' && status !== 'computing' && !isTerminal(status))
    return state
  // A new result that gives no data time must not keep the time of the result before it.
  const replaced = detail.data_as_of === undefined && detail.computed_at !== undefined && detail.computed_at !== state.computedAt
  return {
    ...state,
    status,
    settled: state.settled || isTerminal(status),
    timedOutWhileComputing: false,
    errorCode: detail.error?.code ?? null,
    errorMessage: detail.error?.message ?? null,
    errorField: detail.error?.field ?? null,
    computedAt: detail.computed_at ?? state.computedAt,
    dataAsOf: detail.data_as_of ?? (replaced ? null : state.dataAsOf),
    // The basis belongs to the time that came with it. A new time without a basis (an older tile package) has none.
    dataAsOfBasis: detail.data_as_of_basis !== undefined || detail.data_as_of || replaced ? parseBasis(detail.data_as_of_basis) : state.dataAsOfBasis,
    updatedAt: detail.updated_at ?? (detail.data_as_of || replaced ? null : state.updatedAt),
    live: typeof detail.live === 'boolean' ? detail.live : null,
    sourceTitle: detail.source_title ?? state.sourceTitle,
    stale: detail.stale === true,
    completeness: detail.completeness ?? null,
    warnings: parseWarnings(detail.warnings),
    // A tile that predates `has_data` shows data while it refreshes; one that does not say is taken to show none.
    hasData: typeof detail.has_data === 'boolean' ? detail.has_data : status === 'refreshing',
    missingInputs: Array.isArray(detail.missing_inputs) ? detail.missing_inputs.filter((n): n is string => typeof n === 'string') : [],
  }
}

/** Milliseconds a frame may stay in `status` before it times out: 60 seconds while computing, else 10. */
export function deadlineMs(status: FrameStatus): number {
  return status === 'computing' ? COMPUTING_DEADLINE_MS : FIRST_STATE_DEADLINE_MS
}

/**
 * Time (milliseconds) at which a frame that entered `status` at `enteredAt` times out.
 * Every change of status gives a fresh deadline, counted from the moment of the change. So a tile
 * that reports `computing` and, much later, `loading` again gets a full 10 seconds, not none.
 */
export function deadlineAt(status: FrameStatus, enteredAt: number): number {
  return enteredAt + deadlineMs(status)
}

/** Whether a frame can still time out: it has no terminal state yet, and it is not already failed. */
export function canTimeOut(state: FrameState): boolean {
  return !state.settled && state.status !== 'timeout' && state.status !== 'load-failed' && state.status !== 'incompatible'
}

/** The frame after its deadline passed. Only an unsettled frame times out. */
export function applyTimeout(state: FrameState, requestId: string): FrameState {
  if (state.requestId !== requestId || !canTimeOut(state))
    return state
  return { ...state, status: 'timeout', timedOutWhileComputing: state.status === 'computing' }
}

export function applyLoadFailure(state: FrameState, requestId: string, message: string): FrameState {
  if (state.requestId !== requestId)
    return state
  return { ...state, status: 'load-failed', live: null, errorCode: 'component_load_failed', errorMessage: message }
}

/** The frame of a tile that no installed claim can show: no component is mounted (RC1-15). */
export function incompatibleFrame(requestId: string, reason: string): FrameState {
  return {
    ...initialFrame(requestId, 'incompatible'),
    settled: true,
    errorCode: 'incompatible_tile',
    errorMessage: reason,
  }
}

/** The effective preference of one tile: the compiled `state_display`, and `keep` for a state it leaves out or does not know. */
export function effectiveStateDisplay(tile: Pick<CompiledTile, 'state_display'> | undefined): Required<StateDisplay> {
  const choice = (value: unknown): StateChoice => (value === 'replace' ? 'replace' : 'keep')
  const raw = tile?.state_display ?? {}
  return { refreshing: choice(raw.refreshing), computing: choice(raw.computing), error: choice(raw.error) }
}

/** What the frame draws over or beside the tile. */
export interface FramePresentation {
  /** A status panel that replaces the tile's content. `null` when the tile shows. */
  panel: FrameStatus | null
  /** A small mark beside the old data. */
  mark: 'refreshing' | 'computing' | 'error' | null
  /** The thin progress bar. */
  bar: boolean
}

const BOARD_ONLY: ReadonlySet<FrameStatus> = new Set(['load-failed', 'timeout', 'incompatible', 'loading-component'])

/**
 * Tile contract section 4.4 for the board. The preference of `refreshing`, `computing` and `error` applies
 * only while old data is on screen (`hasData`): `keep` leaves the data with a mark, `replace` puts a panel
 * over it. Without old data, `loading`, `computing` and `error` always show a panel. `denied` and `empty`
 * always show a panel, so no data stays visible to a viewer who may not see it. A tile with `draws_states`
 * draws its own states: the board draws nothing over it, except what the tile cannot report itself (a
 * component that did not load, a missing report, an incompatible tile).
 */
export function presentFrame(state: FrameState, display: Required<StateDisplay>, drawsStates: boolean): FramePresentation {
  const status = state.status
  if (BOARD_ONLY.has(status))
    return { panel: status, mark: null, bar: status === 'loading-component' }
  if (drawsStates)
    return { panel: null, mark: null, bar: false }
  const bar = status === 'loading' || status === 'refreshing' || status === 'computing'
  switch (status) {
    case 'ready':
      return { panel: null, mark: null, bar: false }
    case 'denied':
    case 'empty':
      return { panel: status, mark: null, bar: false }
    case 'loading':
      // A frame that kept its data from before the new request shows it as refreshing.
      return state.hasData ? withPreference('refreshing', display) : { panel: 'loading', mark: null, bar }
    case 'refreshing':
    case 'computing':
    case 'error':
      return state.hasData ? withPreference(status, display) : { panel: status === 'refreshing' ? 'loading' : status, mark: null, bar }
    default:
      return { panel: null, mark: null, bar: false }
  }
}

function withPreference(status: 'refreshing' | 'computing' | 'error', display: Required<StateDisplay>): FramePresentation {
  const bar = status !== 'error'
  return display[status] === 'replace'
    ? { panel: status, mark: null, bar }
    : { panel: null, mark: status, bar }
}

/** Whether the frame shows a message in place of the tile. */
export function coversTile(presentation: FramePresentation): boolean {
  return presentation.panel !== null
}

/** Sequence of request-ids for one board. Each id is unique and later than the one before it. */
export function createRequestIds(prefix = 'r') {
  let counter = 0
  return {
    next(tileId: string): string {
      counter += 1
      return `${prefix}${counter}:${tileId}`
    },
  }
}

/** The numeric order of a request-id made by `createRequestIds`, or -1 for a foreign id. */
export function requestOrder(requestId: string): number {
  const match = /^[^0-9]*(\d+):/.exec(requestId)
  return match ? Number(match[1]) : -1
}
