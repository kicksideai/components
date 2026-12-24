// SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
import { readUrlOf } from './attrs.ts'
import { onPageShow, randomUuid } from './default-deps.ts'
import { createLiveSource, LIVE_JOIN_MS, signalWait } from './live.ts'
import type { LiveSource } from './live.ts'
import type { DataSource, HttpResponse, InputState, ReadOutcome, TileDeps, TileError } from './types.ts'
import { inputHasData } from './types.ts'
import { NO_ANSWER_RETRY_MS, isServerAway } from './pulse.ts'
import { acquireVersionPoll, pollMsOf } from './version-poll.ts'
import type { VersionPollHandle } from './version-poll.ts'

export { LIVE_JOIN_MS } from './live.ts'
/** The first wait before a failed read is tried again. It doubles up to 60 seconds, and only a good read resets it. */
export const VERSION_RETRY_MS = 1000
/** The longest wait before a failed read is tried again. */
export const MAX_RETRY_MS = 60_000
/** Used when a `computing` result names no valid `retry_after_ms`. */
export const DEFAULT_RETRY_MS = 1000
/** One read that gets no answer in this time ends with `timeout`. The engine's own deadline is shorter (10 s by default). */
export const READ_DEADLINE_MS = 20_000

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === 'object' && value !== null && !Array.isArray(value)
}

function str(value: unknown): string | null {
  return typeof value === 'string' && value !== '' ? value : null
}

export function initialInputState(name: string): InputState {
  return {
    name,
    status: 'loading',
    data: null,
    stale: false,
    error: null,
    computedAt: null,
    dataAsOf: null,
    dataAsOfBasis: null,
    warnings: [],
    sourceTitle: null,
    completeness: null,
    settled: false,
    readAt: null,
    live: null,
  }
}

/** What one response means, before it is applied. */
type Outcome =
  | { kind: 'ready' | 'empty', env: Record<string, unknown> }
  | { kind: 'computing', env: Record<string, unknown>, operation: string, retryAfterMs: number }
  /** `away`: the request reached no server. */
  | { kind: 'denied' | 'error', error: TileError, env: Record<string, unknown> | null, away?: boolean }

function envelopeError(env: Record<string, unknown> | null, fallback: TileError): TileError {
  const raw = env?.error
  if (!isRecord(raw))
    return fallback
  const error: TileError = {
    code: str(raw.code) ?? fallback.code,
    message: str(raw.message) ?? fallback.message,
  }
  const input = str(raw.input)
  const field = str(raw.field)
  if (input)
    error.input = input
  if (field)
    error.field = field
  return error
}

function readEnvelope(data: unknown): Record<string, unknown> | null {
  return isRecord(data) && typeof data.state === 'string' ? data : null
}

/**
 * Decide what a response means (data point contract sections 4.2 and 4.3). Never lets a zero, an empty
 * value or a malformed body pass as `ready`: 403 is `denied`, `failed`, 5xx and network failures are `error`.
 */
export function classifyResponse(res: HttpResponse): Outcome {
  const env = readEnvelope(res.data)
  const status = res.status
  if (status === 403) {
    return { kind: 'denied', env, error: envelopeError(env, { code: 'denied', message: 'You may not see this data.' }) }
  }
  if (status < 200 || status >= 300) {
    const fallback: TileError = status >= 500
      ? { code: 'source_error', message: 'The data could not be read.' }
      : { code: `http_${status}`, message: 'The data request was refused.' }
    // A 404 answers with `{ error }` and no envelope state, so read the error from the body itself.
    const body = env ?? (isRecord(res.data) ? res.data : null)
    return { kind: 'error', env, error: envelopeError(body, fallback), away: isServerAway(res) }
  }
  if (!env)
    return { kind: 'error', env, error: { code: 'invalid_response', message: 'The server sent an unreadable answer.' } }
  switch (env.state) {
    case 'ready':
      if (env.data === undefined || env.data === null)
        return { kind: 'error', env, error: { code: 'invalid_response', message: 'The server sent a ready result without data.' } }
      return { kind: 'ready', env }
    case 'empty':
      return { kind: 'empty', env }
    case 'computing': {
      const operation = str(env.operation)
      if (!operation)
        return { kind: 'error', env, error: { code: 'invalid_response', message: 'The server sent a computing result without an operation.' } }
      const wait = env.retry_after_ms
      const retryAfterMs = typeof wait === 'number' && Number.isFinite(wait) && wait >= 0 ? wait : DEFAULT_RETRY_MS
      return { kind: 'computing', env, operation, retryAfterMs }
    }
    case 'denied':
      return { kind: 'denied', env, error: envelopeError(env, { code: 'denied', message: 'You may not see this data.' }) }
    case 'failed':
      return { kind: 'error', env, error: envelopeError(env, { code: 'source_error', message: 'The data could not be read.' }) }
    default:
      return { kind: 'error', env, error: { code: 'invalid_response', message: 'The server sent an unknown state.' } }
  }
}

/** What a live source can tell the controller without a result (see live.ts). */
/**
 * `unregistered`: the server answered a subscribe without a read (the viewer has too many subscriptions, for example).
 * That says nothing about the data.
 * `unchanged`: the read that `refreshing` announced was not made. The input goes back to the state before it.
 */
export type LiveReport = 'refreshing' | 'unchanged' | 'error' | 'denied' | 'unregistered'

export interface InputReader {
  /** Subscribe to the live topic and make the first read. */
  start: () => void
  /** Drop what the input holds (its data and every read in flight, whose results are discarded) and read again. */
  drop: () => void
  /** Make one more read now. Joins nothing; live signals use their own 250 ms join. */
  read: () => void
  /**
   * A viewer asked to read again (the refresh control of a tile or of the page). While the input computes and
   * holds an operation token, the one read carries the token and follows that run, so no second run starts.
   * Otherwise it is a read without a token, which starts a new run.
   */
  refresh: () => void
  /** Hand over a result envelope of a live source, as if a read had returned it. A lower `seq` than the last one is dropped. */
  applyResult: (result: unknown, seq: number) => void
  /** A live source reports a state that carries no result. */
  report: (status: LiveReport, error?: TileError | null) => void
  dispose: () => void
  state: () => InputState
}

/** One read in flight. */
interface Flight {
  seq: number
  /** The id of the read in the trace. It is unique among the reads of the tile. */
  id: number
  controller: AbortController
  /** Set when the read ended without its result being applied. */
  ended: ReadOutcome | null
  timer: ReturnType<typeof setTimeout> | undefined
  /** The number of changes seen when the read (or, for a follow-up read of a `computing` run, the run) started. */
  epoch: number
}

/**
 * Reads one input of a tile for one `request-id`.
 *
 * - Reads are numbered. When a newer plain read starts, every older read in flight is aborted, and a response
 *   that still arrives is dropped. A result that a viewer sees therefore never comes from a superseded read (RC1-14).
 *   A read of the live source (a subscribe, a renewal, a signal read) supersedes the older ones only when its result is
 *   applied: it can be refused without a result, and a plain read in flight must not be lost for it.
 * - Every read ends with exactly one outcome, reported to `deps.trace`: `applied`, `superseded`,
 *   `cancelled` (the reader was disposed) or `deadline` (no answer in time).
 * - A request that reached no server is tried again after NO_ANSWER_RETRY_MS at most (see pulse.ts).
 * - `computing`: wait `retry_after_ms`, then read again with the same args and the operation token.
 *   An `expired` failure of such a read starts one fresh read.
 * - The previous value stays during a read, and the status is `refreshing`. A failed read keeps it too,
 *   marked stale. `denied` drops it, and drops every read still in flight (RC1-05).
 *
 * `initial` carries the state of the same input from the configuration before it, so a new argument
 * value shows the last data as `refreshing` instead of blanking the tile.
 */
export function createInputReader(
  name: string,
  source: DataSource,
  deps: Pick<TileDeps, 'http' | 'subscribe' | 'isVisible' | 'trace' | 'readDeadlineMs' | 'listen'> & Partial<Pick<TileDeps, 'uuid'>>,
  onChange: (state: InputState) => void,
  initial?: InputState,
  nextId?: () => number,
): InputReader {
  let state: InputState = initial ?? initialInputState(name)
  let disposed = false
  let counter = 0
  // The number of the newest read that was applied, or that a newer plain read, a denial or a new input replaced. A read
  // with this number or a lower one is over, and its result is dropped.
  let passed = 0
  let externalSeq = 0
  let expiredRetried = false
  // The token of the run that the input follows. A `computing` result sets it; every other result clears it.
  let operationToken: string | undefined
  let followTimer: ReturnType<typeof setTimeout> | undefined
  let refreshTimer: ReturnType<typeof setTimeout> | undefined
  let joinTimer: ReturnType<typeof setTimeout> | undefined
  // A change came, or the time of a refresh passed, while the page was hidden. The tile reads once when the page shows.
  let missed = false
  let offShow: (() => void) | null = null
  let topic: string | null = null
  let unsubscribe: (() => void) | null = null
  let refreshMs: number | null = source.refresh_ms ?? source.live?.refresh_ms ?? null
  // The version poll of a point with `live.version`, shared by the tiles of the page that hold the same key.
  let poll: VersionPollHandle | null = null
  let pollMs: number | null = null
  let version: { poll_ms?: unknown, value?: unknown } | undefined = source.live?.version
  let hasRead = false
  let subscription: LiveSource | null = null
  let subscribeUrl: string | null = null
  let subscriptionActive = false
  // Messages arrive on the topic of the subscription (see `onDelivery` in live.ts). A registered subscription with a socket
  // that delivers nothing does not pause the version poll.
  let delivering = false
  // True from the first read, a new input (drop) or a seen change (a signal, a reconnect of the WebSocket, or a change
  // that the version poll saw) until a read of this input succeeds: a tile never stays without data or on old data. A read that fails or is refused (the
  // read limit answers 429, for example when many tiles read at once after a reconnect) is tried again, with waits of
  // 1 s, 2 s, 4 s, up to 60 s. Only a good read (or a new input) resets the wait: a change that the tile sees while a
  // retry waits starts nothing, because that retry reads. Else a signal, a reconnect or a poll that sees a new version
  // (or the same one after the page was hidden) would restart the short waits, and a broken tile would read at their pace
  // for as long as the page is open.
  let versionStale = false
  let versionRetryMs = VERSION_RETRY_MS
  let versionRetryTimer: ReturnType<typeof setTimeout> | undefined
  // Failed outcomes in a row. A good read or a refusal ends the run. The wait of the timed refresh grows with it.
  let failures = 0
  /** What the input showed when the live source announced its read. */
  let beforeRefresh: Pick<InputState, 'status' | 'stale' | 'error'> | null = null
  // Changes seen (signals, reconnects, version changes) so far. A read carries the number at its start (`Flight.epoch`).
  // A change that comes while a read is in flight, or while a retry waits, starts no read of its own: it only raises the
  // number. A read that ends well with a lower number than the current one began before that change, so its data may be
  // old, and one more read follows (`followUp`). A read that fails is followed by the retry anyway.
  let changeEpoch = 0
  // The number at the start of the run that a `computing` result follows. Its follow-up reads carry the token, and they
  // return the data of the run that started then.
  let chainEpoch = 0
  // The number of changes seen at the start of each read of the live source (a subscribe, a renewal or a signal read).
  const readEpochs = new Map<number, number>()
  // The time at which the newest read of a new run started. A forced change that the poll heard before it is covered by it.
  let lastReadStartAt = -Infinity
  const flights = new Set<Flight>()

  function publish(patch: Partial<InputState>) {
    state = { ...state, ...patch, live: subscribeUrl === null ? null : subscriptionActive && delivering }
    onChange(state)
  }

  /** Tell the tile when its subscription starts or stops to deliver. */
  function publishLive() {
    if (!disposed && state.live !== (subscribeUrl === null ? null : subscriptionActive && delivering))
      publish({})
  }

  function clear(timer: ReturnType<typeof setTimeout> | undefined) {
    if (timer !== undefined)
      clearTimeout(timer)
  }

  function end(flight: Flight, outcome: ReadOutcome) {
    if (flight.ended !== null)
      return
    flight.ended = outcome
    clear(flight.timer)
    flight.timer = undefined
    deps.trace?.({ input: name, seq: flight.id, outcome })
  }

  /** Abort every read in flight. Each ends with `outcome`. */
  function abortAll(outcome: ReadOutcome) {
    for (const flight of flights) {
      end(flight, outcome)
      flight.controller.abort()
    }
    flights.clear()
  }

  function syncTopic(next: string | null) {
    if (next === topic)
      return
    unsubscribe?.()
    unsubscribe = null
    clear(joinTimer)
    joinTimer = undefined
    topic = next
    if (next)
      unsubscribe = deps.subscribe(next, () => onVersionChange(false, undefined, signalWait()))
  }

  function syncVersion(fresh = false) {
    const ms = pollMsOf(version)
    if (pollMs !== ms) {
      poll?.leave()
      poll = ms === null ? null : acquireVersionPoll(source, ms, deps, (forced, answeredAt) => onVersionChange(forced === true, answeredAt), subscriptionActive && delivering)
      pollMs = ms
    }
    poll?.setQuick(subscriptionActive && !delivering)
    poll?.setPaused(subscriptionActive && delivering)
    if (hasRead)
      poll?.seed(version?.value, fresh)
  }

  function syncSubscription(url: string | null) {
    if (url === subscribeUrl)
      return
    const previous = subscription
    subscription = null
    subscribeUrl = url
    subscriptionActive = false
    delivering = false
    previous?.stop()
    if (!url)
      return
    externalSeq = 0
    const next = createLiveSource({
      input: name,
      source: { ...source, live: { ...source.live, subscribe: { url } } },
      deps: { ...deps, uuid: deps.uuid ?? randomUuid },
      beginRead: () => {
        // The number of changes seen at its start tells later, when its result comes, whether a change came after it.
        const order = ++counter
        readEpochs.set(order, changeEpoch)
        if (readEpochs.size > 64)
          readEpochs.delete(readEpochs.keys().next().value as number)
        return order
      },
      isCurrentRead: order => order > passed,
      apply: (result, seq, order) => {
        if (subscription === next)
          applyResult(result, seq, order)
      },
      report: (status, error) => {
        if (subscription !== next)
          return
        if (status === 'error' && !subscriptionActive && !hasRead) {
          hasRead = true
          syncVersion()
        }
        report(status, error)
      },
      requestRead: read,
      onDelivery: (working) => {
        if (subscription !== next)
          return
        delivering = working
        syncVersion(!working)
        publishLive()
      },
      onActive: (active) => {
        if (subscription !== next)
          return
        subscriptionActive = active
        delivering = false
        if (active)
          syncVersion()
        else
          // A renewal can end the subscription and apply its replacement settings in the same turn.
          queueMicrotask(() => {
            if (subscription === next) {
              syncVersion(true)
              publishLive()
            }
          })
      },
    })
    subscription = next
    next.start()
  }

  /**
   * A change was seen: a signal on the topic, a reconnect of the WebSocket, or a new value of the version poll. Read
   * again (joined like a signal), and keep trying until a read succeeds. The change is always remembered (see
   * `changeEpoch`). While a failed read waits to be tried again, or while a read is in flight, it starts nothing and
   * resets nothing: the retry reads when its wait ends, and a read that began before the change is followed by one more
   * read when it ends well. `forced` (the poll cannot go on without a read of the key: a version of `false` or a denied
   * ask) ends the wait and reads once: it takes the place of the retry, and the wait that has built up stays.
   * `wait` is the time before the read. The poll has spread its calls already, and a signal spreads its read here.
   */
  function onVersionChange(forced = false, answeredAt?: number, wait = LIVE_JOIN_MS) {
    if (disposed)
      return
    // The poll tells its tiles after a random delay. A read that started after the poll got its answer already covers it.
    if (forced && answeredAt !== undefined && lastReadStartAt > answeredAt) {
      // It covers the answer only when it lands: the poll has ended, so nothing else would read after a failure.
      if (flights.size > 0 || operationToken !== undefined) {
        armRetry(false)
        return
      }
      if (state.status !== 'error' || versionRetryTimer !== undefined)
        return
    }
    changeEpoch++
    armRetry(false)
    if (forced) {
      clear(versionRetryTimer)
      versionRetryTimer = undefined
    }
    else if (versionRetryTimer !== undefined) {
      return
    }
    // A slow run that the tile follows is not started again, else data that changes faster than the run ends never shows.
    if (flights.size > 0 || operationToken !== undefined)
      return
    onSignal(wait)
  }

  /** A read that began before a change ended well: read once more, joined like a signal. The wait is not reset. */
  function followUp() {
    armRetry(false)
    onSignal()
  }

  /**
   * The next read must land: a read of it that fails or is refused is tried again, with waits of 1 s, 2 s, 4 s, up to 60 s.
   * `fresh` (a first read, or a new input) starts with the short wait. A change never does: the wait is reset by a good read.
   */
  function armRetry(fresh: boolean) {
    versionStale = true
    if (fresh)
      versionRetryMs = VERSION_RETRY_MS
  }

  /** Called with each outcome: ends the wait for a read that a version change started, or arms its retry. */
  function trackVersionRead(outcome: Outcome) {
    if (outcome.kind === 'ready' || outcome.kind === 'empty' || outcome.kind === 'denied') {
      // A good read, or a refusal that clears the tile, ends the run of failures and resets the wait.
      failures = 0
      versionRetryMs = VERSION_RETRY_MS
    }
    if (!versionStale)
      return
    clear(versionRetryTimer)
    versionRetryTimer = undefined
    if (outcome.kind === 'error') {
      versionRetryTimer = setTimeout(() => {
        versionRetryTimer = undefined
        // A read in flight (a viewer's refresh, for example) ends with an outcome that arms the next retry or ends the
        // need. Starting a read now would abort it, and a slow read would never end.
        if (!disposed && versionStale && flights.size === 0)
          read()
      }, outcome.away ? Math.min(versionRetryMs, NO_ANSWER_RETRY_MS) : versionRetryMs)
      const longer = Math.min(outcome.away ? NO_ANSWER_RETRY_MS : MAX_RETRY_MS, versionRetryMs * 2)
      versionRetryMs = Math.max(versionRetryMs, longer)
    }
    else if (outcome.kind !== 'computing') {
      versionStale = false
    }
  }

  function onSignal(wait = LIVE_JOIN_MS) {
    if (disposed || joinTimer !== undefined)
      return
    joinTimer = setTimeout(() => {
      joinTimer = undefined
      // A read in flight is not aborted: if it began before the change, one more read follows when it ends well. A retry that
      // waits reads when its wait ends.
      if (flights.size > 0 || versionRetryTimer !== undefined)
        return
      if (deps.isVisible())
        read()
      else
        missed = true
    }, wait)
  }

  function scheduleRefresh() {
    clear(refreshTimer)
    refreshTimer = undefined
    if (disposed || refreshMs === null || refreshMs <= 0)
      return
    // A failed read waits for its retry, which reads. Without one, the wait grows with each failure in a row.
    if (versionRetryTimer !== undefined)
      return
    const wait = Math.max(refreshMs, Math.min(MAX_RETRY_MS, refreshMs * 2 ** Math.min(failures, 10)))
    refreshTimer = setTimeout(() => {
      refreshTimer = undefined
      if (disposed)
        return
      // The read on a page that shows again starts the interval anew.
      if (deps.isVisible())
        read()
      else
        missed = true
    }, wait)
  }

  /** The metadata of a result that carries data, kept for the footer. */
  function metaOf(env: Record<string, unknown>): Partial<InputState> {
    const warnings: InputState['warnings'] = []
    if (Array.isArray(env.warnings)) {
      for (const item of env.warnings) {
        if (!isRecord(item))
          continue
        const { code, message } = item
        if (typeof code === 'string' && /^[a-z][a-z0-9_]{0,63}$/.test(code)
          && typeof message === 'string' && message.length > 0 && message.length <= 300)
          warnings.push({ code, message })
        if (warnings.length === 10)
          break
      }
    }
    return {
      readAt: new Date().toISOString(),
      warnings,
      dataAsOfBasis: str(env.data_as_of_basis),
      computedAt: str(env.computed_at),
      dataAsOf: str(env.data_as_of),
      sourceTitle: str(env.source_title),
      completeness: str(env.completeness),
    }
  }

  /** A result's live object replaces every setting. Without one, the current settings stay in effect. */
  function adoptHints(env: Record<string, unknown>) {
    hasRead = true
    if (isRecord(env.live)) {
      const live = env.live
      const nextRefresh = live.refresh_ms
      refreshMs = typeof nextRefresh === 'number' && Number.isFinite(nextRefresh) && nextRefresh > 0 ? nextRefresh : null
      clear(refreshTimer)
      refreshTimer = undefined
      version = isRecord(live.version) ? live.version : undefined
      syncTopic(isRecord(live.signal) ? str(live.signal.topic) : null)
      syncSubscription(isRecord(live.subscribe) ? str(live.subscribe.url) : null)
    }
    syncVersion(isRecord(env.live))
  }

  function settle(patch: Partial<InputState>) {
    publish({ ...patch, settled: true })
    scheduleRefresh()
  }

  function apply(outcome: Outcome, operation: string | undefined, fromSubscription = false) {
    trackVersionRead(outcome)
    clear(followTimer)
    followTimer = undefined
    operationToken = outcome.kind === 'computing' ? outcome.operation : undefined
    if (outcome.env)
      adoptHints(outcome.env)
    switch (outcome.kind) {
      case 'ready':
        settle({ status: 'ready', data: outcome.env.data, stale: false, error: null, ...metaOf(outcome.env) })
        return
      case 'empty':
        settle({ status: 'empty', data: null, stale: false, error: null, ...metaOf(outcome.env) })
        return
      case 'computing': {
        // The result may carry the last good value, which then shows as stale.
        const carried = outcome.env.data !== undefined && outcome.env.data !== null
        const data = carried ? outcome.env.data : state.data
        publish({ status: 'computing', data, stale: data !== null && data !== undefined, error: null, ...(carried ? { ...metaOf(outcome.env), readAt: state.readAt } : {}) })
        followTimer = setTimeout(() => {
          followTimer = undefined
          if (!disposed)
            void fetchOnce(outcome.operation)
        }, outcome.retryAfterMs)
        return
      }
      case 'denied':
        // Nothing that was read before may show, and nothing still in flight may bring it back.
        abortAll('superseded')
        passed = counter
        if (!fromSubscription || subscriptionActive) {
          syncSubscription(null)
          syncVersion()
        }
        settle({ ...initialInputState(name), status: 'denied', error: outcome.error })
        return
      case 'error':
        // An expired token of a follow-up read starts one fresh read, and only one.
        if (outcome.error.code === 'expired' && operation !== undefined && !expiredRetried) {
          expiredRetried = true
          void fetchOnce(undefined)
          return
        }
        // The timed refresh keeps its pace while the server is away.
        if (!outcome.away)
          failures++
        settle({ status: 'error', stale: state.data !== null && state.data !== undefined, error: outcome.error })
    }
  }

  async function fetchOnce(operation: string | undefined) {
    // A newer read supersedes every older one in flight.
    abortAll('superseded')
    // A run that a `computing` result follows keeps the number of the read that started it.
    const epoch = operation === undefined ? (chainEpoch = changeEpoch) : chainEpoch
    if (operation === undefined) {
      lastReadStartAt = Date.now()
      missed = false
      // This read starts after every change seen so far, so a read that waits for the join delay would only repeat it.
      clear(joinTimer)
      joinTimer = undefined
    }
    passed = counter
    const flight: Flight = { seq: ++counter, id: nextId ? nextId() : counter, controller: new AbortController(), ended: null, timer: undefined, epoch }
    flights.add(flight)
    flight.timer = setTimeout(() => {
      flight.timer = undefined
      if (flight.ended !== null)
        return
      end(flight, 'deadline')
      flight.controller.abort()
      flights.delete(flight)
      // The deadline is the outcome of this read. Its error shows when no newer read exists.
      if (!disposed && flight.seq > passed) {
        passed = flight.seq
        apply({ kind: 'error', env: null, error: { code: 'timeout', message: 'The data did not arrive in time.' } }, operation)
      }
    }, deps.readDeadlineMs ?? READ_DEADLINE_MS)
    let outcome: Outcome
    try {
      const res = await deps.http.get(readUrlOf(source, operation), flight.controller.signal)
      outcome = classifyResponse(res)
    }
    catch {
      outcome = { kind: 'error', env: null, error: { code: 'network_error', message: 'The data could not be reached.' }, away: true }
    }
    flights.delete(flight)
    // A read that already ended (superseded, cancelled or past its deadline) was traced and is never applied.
    if (flight.ended !== null)
      return
    if (disposed || flight.seq <= passed) {
      end(flight, disposed ? 'cancelled' : 'superseded')
      return
    }
    end(flight, 'applied')
    passed = flight.seq
    apply(outcome, operation)
    // A change came while this read was out, and its data may be older than the change.
    if (!disposed && (outcome.kind === 'ready' || outcome.kind === 'empty') && changeEpoch > flight.epoch)
      followUp()
  }

  function refresh() {
    if (disposed)
      return
    if (state.status === 'computing' && operationToken !== undefined) {
      // The run is still going: ask for its result now, with its token, instead of waiting for the timer.
      clear(followTimer)
      followTimer = undefined
      void fetchOnce(operationToken)
      return
    }
    read()
  }

  function read() {
    if (disposed)
      return
    clear(followTimer)
    followTimer = undefined
    expiredRetried = false
    operationToken = undefined
    // Data on screen: the new read shows as `refreshing`. Without data the status stays as it is.
    if (inputHasData(state) && state.status !== 'computing' && state.status !== 'refreshing')
      publish({ status: 'refreshing', stale: false, error: null })
    void fetchOnce(undefined)
  }

  function applyResult(result: unknown, seq: number, order?: number) {
    if (disposed || seq < externalSeq || (order !== undefined && order <= passed))
      return
    externalSeq = seq
    if (order !== undefined)
      passed = order
    // A plain read that started before this result must not overwrite it.
    abortAll('superseded')
    const outcome = classifyResponse({ status: 200, data: result })
    const started = order === undefined ? undefined : readEpochs.get(order)
    if (order !== undefined) {
      for (const key of [...readEpochs.keys()]) {
        if (key <= order)
          readEpochs.delete(key)
      }
    }
    apply(outcome, undefined, true)
    // A change came after the read of this result began (a read of the viewer that it replaced may have seen it): the data
    // may be older than the change, so one more read follows.
    if (!disposed && started !== undefined && changeEpoch > started && (outcome.kind === 'ready' || outcome.kind === 'empty'))
      followUp()
  }

  /**
   * The server did not register the subscription, and it read nothing. A tile that shows its data keeps its state, and
   * its poll, timer or signal topic goes on. A tile with no good data on screen, or with nothing else that keeps it
   * current, reads once for each refused registration: the waits between the registrations pace these reads.
   */
  function onUnregistered() {
    if (flights.size > 0 || followTimer !== undefined || versionRetryTimer !== undefined)
      return
    const shown = state.status === 'ready' || state.status === 'empty'
    if (shown && (poll !== null || refreshMs !== null || topic !== null))
      return
    armRetry(!hasRead)
    read()
  }

  function report(status: LiveReport, error?: TileError | null) {
    if (disposed)
      return
    if (status === 'refreshing') {
      beforeRefresh = state.status === 'refreshing' ? null : { status: state.status, stale: state.stale, error: state.error }
      if (inputHasData(state) && state.status !== 'computing')
        publish({ status: 'refreshing', stale: false, error: null })
      return
    }
    if (status === 'unchanged') {
      // Another read that is out ends the mark itself.
      if (state.status === 'refreshing' && beforeRefresh !== null && flights.size === 0)
        publish(beforeRefresh)
      return
    }
    if (status === 'unregistered') {
      onUnregistered()
      return
    }
    // The tile stops to follow a slow run here. Without its token, the next change can start a read.
    clear(followTimer)
    followTimer = undefined
    operationToken = undefined
    if (status === 'denied') {
      // A read that is still in flight must not bring the data back: drop every earlier response.
      abortAll('superseded')
      passed = counter
      syncSubscription(null)
      syncVersion()
      settle({ ...initialInputState(name), status: 'denied', error: error ?? { code: 'denied', message: 'You may not see this data.' } })
      return
    }
    failures++
    settle({
      status: 'error',
      stale: state.data !== null && state.data !== undefined,
      error: error ?? { code: 'source_error', message: 'The data could not be read.' },
    })
  }

  function start() {
    if (disposed)
      return
    offShow = onPageShow(deps.isVisible, () => {
      if (missed)
        onSignal(signalWait())
    })
    if (!source.url) {
      publish({ status: 'error', error: { code: 'invalid_config', message: 'The data source has no URL.' }, settled: true })
      return
    }
    syncTopic(source.live_topic ?? source.live?.signal?.topic ?? null)
    // The poll starts with the first read, so its baseline is as old as the data of that read.
    syncVersion()
    const url = source.live?.subscribe?.url
    if (url) {
      syncSubscription(url)
      return
    }
    // The first read must land too: a page with many tiles, or one viewer in several tabs, can pass the read limit at
    // once, and a refused first read (429) would leave the tile with no data until the next change.
    armRetry(true)
    read()
  }

  function drop() {
    if (disposed)
      return
    clear(followTimer)
    followTimer = undefined
    abortAll('superseded')
    passed = counter
    expiredRetried = false
    operationToken = undefined
    publish({ status: 'loading', data: null, stale: false, error: null, settled: false })
    failures = 0
    clear(versionRetryTimer)
    versionRetryTimer = undefined
    armRetry(true)
    void fetchOnce(undefined)
  }

  function dispose() {
    disposed = true
    syncSubscription(null)
    abortAll('cancelled')
    clear(followTimer)
    clear(refreshTimer)
    clear(joinTimer)
    poll?.leave()
    poll = null
    clear(versionRetryTimer)
    unsubscribe?.()
    unsubscribe = null
    offShow?.()
    offShow = null
    topic = null
  }

  return { start, drop, read, refresh, applyResult, report, dispose, state: () => state }
}
