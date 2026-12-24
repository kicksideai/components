// SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
/** Types of the tile protocol `tile` (src/docs/contracts/tile-v1.md, sections 3 and 4). */

export type RenderStatus = 'loading' | 'refreshing' | 'computing' | 'ready' | 'empty' | 'denied' | 'error'

/** How a state shows while old data is on screen (tile contract section 4.4). An unknown value counts as `keep`. */
export type StateDisplayChoice = 'keep' | 'replace'

/** The effective display preference of the three states that can show over old data. */
export interface StateDisplay {
  refreshing: StateDisplayChoice
  computing: StateDisplayChoice
  error: StateDisplayChoice
}

/** The size classes of a tile (tile contract section 5.4). */
export type SizeClass = 'compact' | 'medium' | 'expanded'

export interface TileError {
  code: string
  message: string
  input?: string
  field?: string
}

/** The `live` object of a data source entry (real-time contract section 8). Keys that are not set are missing. */
export interface LiveSettings {
  refresh_ms?: number
  signal?: { topic?: string }
  subscribe?: { url: string }
  /** Present for a point with a version function: the tile asks for the version on this interval (real-time contract section 12). */
  version?: { poll_ms: number }
  /**
   * The stream settings of the tile claim for this input: the modes it takes and the most drawings per second.
   * False when the page turned the stream off for this tile: each plain read then says so (`stream=0`).
   */
  stream?: { modes?: string[], max_rate_hz?: number } | false
}

/** One entry of the `data-sources` attribute. A missing `refresh_ms` or `live_topic` means null. */
export interface DataSource {
  url: string
  args: Record<string, unknown>
  refresh_ms: number | null
  live_topic: string | null
  /** Present when the entry carries a `live` object. */
  live?: LiveSettings
  /** False for an optional input of the claim (tile contract section 4.1). Missing means required. */
  required?: boolean
  /** Set by the board after an action asked this input to read again. A new value makes the helper read it even if its point and arguments are the same. */
  epoch?: number
  /**
   * A counter that the board raises when the viewer asks to read this input again (the refresh control of a
   * tile or of the page). A higher value makes the helper read the input once. It is not part of the input's
   * signature, so it never makes a new reader and the data stays on screen.
   */
  refresh?: number
}

/** One entry of the `actions` attribute. */
export interface ActionDecl {
  url: string
  confirm: boolean
  /** True when the viewer may run the action. A tile hides the controls of an action that is not allowed. */
  allowed: boolean
  /** The values of the parameters that the inputs of the tile use. Present only for an action that asks for the facts of its tile. */
  params?: Record<string, unknown>
}

/** The tile attributes, parsed. A missing key is null (or empty), never undefined. */
export interface TileConfig {
  tileId: string
  requestId: string
  dataSources: Record<string, DataSource>
  actions: Record<string, ActionDecl>
  fields: Record<string, unknown>
  options: Record<string, unknown>
  params: Record<string, unknown>
  mode: string
  /** `compact` when the attribute is missing (tile contract section 5.4). */
  sizeClass: SizeClass
  /** The effective preference, from the `state-display` attribute. All `keep` when it is missing. */
  stateDisplay: StateDisplay
}

/** What one input currently holds. */
export interface InputState {
  name: string
  status: RenderStatus
  /** The last good data. It stays during a new read and after a failure; then `stale` is true. */
  data: unknown
  /** True when `data` is older than the current status (a computing result or a failed read). */
  stale: boolean
  error: TileError | null
  computedAt: string | null
  dataAsOf: string | null
  dataAsOfBasis: string | null
  warnings: { code: string, message: string }[]
  sourceTitle: string | null
  completeness: string | null
  /** True once the first read of this configuration reached a terminal state. */
  settled: boolean
  /** When the last good read or renewal of this input ended. */
  readAt: string | null
  /** Whether the messages of the input's subscription arrive. `null` for an input without a subscription. */
  live: boolean | null
}

/** True while the input holds data that the tile may show: a ready value, or an older one under a new read or an error. */
export function inputHasData(input: Pick<InputState, 'data' | 'status'>): boolean {
  return input.data !== null && input.data !== undefined && input.status !== 'denied' && input.status !== 'empty'
}

/**
 * A state that the tile sets on itself, for what its data inputs cannot say: a value that fails the tile's own
 * check (`error`), a page parameter that has no value yet (`empty`), an optional input that the tile needs and
 * may not read (`denied`), or one that the tile still
 * waits for (`loading`, `computing`). It takes the place of the status of the data inputs, except a denied
 * required input, which always wins.
 */
export interface LocalTileState {
  status: 'loading' | 'computing' | 'empty' | 'denied' | 'error'
  /** The error of an `error` or `denied` state: a code, a message and the option or field that is wrong. */
  error?: TileError
}

/** The `detail` of the `render-state` event. */
export interface RenderStateDetail {
  request_id: string
  status: RenderStatus
  error?: TileError
  computed_at?: string
  data_as_of?: string
  data_as_of_basis?: string
  /**
   * When the tile last got its data, when a source gave an own data time: an input with the basis `source` counts with its
   * last good read, every other one with its `data_as_of`. The oldest input counts.
   */
  updated_at?: string
  /** True while the messages of every subscription of the tile arrive. Missing when no input has a subscription. */
  live?: boolean
  warnings?: InputState['warnings']
  source_title?: string
  stale?: boolean
  completeness?: string
  /** True while the tile shows data from an earlier read (tile contract section 3). */
  has_data?: boolean
  /** Optional inputs that were denied or failed (tile contract section 4.1). */
  missing_inputs?: string[]
}

/** Result of an HTTP call. The transport must not throw for an HTTP status, only for a network failure. */
export interface HttpResponse {
  status: number
  data: unknown
}

export interface TileHttp {
  /** `signal` aborts the request when the read is superseded, cancelled or past its deadline. */
  get: (url: string, signal?: AbortSignal) => Promise<HttpResponse>
  post: (url: string, body: unknown, signal?: AbortSignal) => Promise<HttpResponse>
  /** Renews a subscription (real-time contract section 5.1). Optional: only a live source calls it. */
  put?: (url: string, body: unknown, signal?: AbortSignal) => Promise<HttpResponse>
  /** Ends a subscription. Optional: only a live source calls it. */
  delete?: (url: string, signal?: AbortSignal) => Promise<HttpResponse>
}

/** How one read of an input ended (RC1-14). Every read ends with exactly one of these. */
export type ReadOutcome = 'applied' | 'superseded' | 'cancelled' | 'deadline'

export interface ReadTrace {
  input: string
  /** The number of the read within the input. */
  seq: number
  outcome: ReadOutcome
}

/** Subscribes to a live topic. Returns the function that unsubscribes. */
export type SubscribeFn = (topic: string, callback: () => void) => () => void

export interface ConfirmRequest {
  action: string
  args: Record<string, unknown>
  /** The question to show. A default names the action. */
  message?: string
}

/** Options of one action run. */
export interface RunActionOptions {
  /** The question of the confirmation, when the action has `confirm: true`. */
  confirmMessage?: string
}

/** Everything that touches the outside world, so unit tests run without a server. */
export interface TileDeps {
  http: TileHttp
  subscribe: SubscribeFn
  /** Resolves true when the viewer confirms. */
  confirm: (request: ConfirmRequest) => Promise<boolean>
  uuid: () => string
  /** False while the page is hidden. Timed refresh skips a read then. */
  isVisible: () => boolean
  /** Called once for each read when it ends. Tests and fixtures use it to check the request lifecycle. */
  trace?: (event: ReadTrace) => void
  /** How long one read may take before it ends with `timeout`. Default 20 s. */
  readDeadlineMs?: number
  /** Listens to a topic and hands over each message (a stream message carries its data). Optional: only a live source calls it. */
  listen?: (topic: string, callback: (message: unknown) => void) => () => void
}

/** `emit('render-state', detail)` of `useEvents()`. Events bubble and are composed. */
export type EmitFn = (name: string, detail: unknown) => void

export type ActionStatus = 'done' | 'failed' | 'denied' | 'unknown' | 'cancelled'

export interface ActionResult {
  action: string
  status: ActionStatus
  error: TileError | null
  /** The response body when the server sent one. */
  envelope: unknown
}
