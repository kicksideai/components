// SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
import { readUrlOf } from './attrs.ts'
import { onPageShow } from './default-deps.ts'
import { NO_ANSWER_RETRY_MS, isServerAway, joinPulse } from './pulse.ts'
import type { DataSource, HttpResponse, TileDeps, TileError } from './types.ts'

/**
 * What a live source follows (real-time contract sections 5 to 8): one data source entry that has
 * `live.subscribe`. The input reader starts the live source when the settings give a subscription URL.
 * If the initial settings give a URL, the subscribe request is the first read.
 *
 * Options:
 * - `input`: the input name of the data source entry.
 * - `source`: the data source entry, with `live.subscribe.url`.
 * - `deps`: the tile's outside world (HTTP, topic subscription, visibility, uuid).
 * - `apply(result, seq)`: hand a result envelope to the controller as if a read had returned it.
 *   `seq` orders results of this live source: a result with a lower `seq` than the last one
 *   applied is dropped, and an applied result also drops any plain read that is still in flight.
 *   The live source keeps `seq` rising across its own subscriptions, so a new subscription never
 *   looks older than the last one.
 * - `report(status, error)`: tell the controller about a state without a new result:
 *   `refreshing` (a read is under way, the value stays), `unchanged` (that read was not made: back to the state
 *   before it), `error` (the stream or a renewal failed, the last value stays, marked stale), `denied` (the viewer may
 *   no longer see the data) or `unregistered` (the server refused a subscription without a read, so nothing is known
 *   about the data).
 * - `onActive(active)`: tell the input reader when a subscription is registered or ends.
 * - `onDelivery(working)`: tell the input reader whether messages arrive on the topic of the subscription. A
 *   registration is an HTTP answer, so it does not show that the WebSocket delivers. The tile asks for an `alive` message
 *   with each subscribe and renewal, and every message on the topic counts. `working` turns false when a renewal brings
 *   none in `ALIVE_WAIT_MS`, or when it fails. The input reader pauses its version poll only while it is true.
 * - `requestRead()`: kept for callers. The live source reads over the plain `source.url`
 *   itself when a signal asks for it, so that the read goes through the same order as every
 *   other result (see below).
 *
 * `createLiveSource` returns `{ start(), stop() }`. `stop()` ends the subscription and releases
 * every timer and topic the source holds. The input reader calls it when the URL is removed or the tile is disposed.
 *
 * What the live source does:
 * - `start()` chooses the topic of the subscription, `dash:sub:<uuid>`, and listens to it first.
 *   Then it sends `POST <live.subscribe.url>` with `{ args, topic, alive: true }`. The answer is a normal result
 *   envelope plus `{ subscription, topic, renew_ms, seq }`. The messages that arrive before the
 *   answer are kept and checked by the sequence rules after the result is applied. The engine
 *   sends only to the hub of the viewer's own session, so a chosen topic gives nobody else access.
 * - Every `renew_ms` it sends `PUT <url>/<subscription>` with `{ args, alive: true }`, which is another real
 *   read. One subscribe or renewal runs at a time. A read that has no answer after
 *   `READ_TIMEOUT_MS` is reported as an error and aborted (every request carries an
 *   `AbortSignal`); the retry waits until the request has settled. A transport that ignores the
 *   signal is given `ABORT_GRACE_MS` more, then the request is given up on and a late answer only
 *   ends the subscription it may carry. So no request can block the retries and the reconnect.
 *   When the WebSocket reconnects (`@reconnect`) it renews at once. A query in the subscribe URL
 *   (`?stream=0`) stays in every URL.
 * - Sequence rules (section 5.2). `last` is the sequence position of the data on screen, and `heard` is
 *   the position of the last signal. A signal brings no data, so it never moves `last`: a read that runs
 *   while signals go on still shows its result.
 *   A read result labelled `seq` S is applied when S >= last, and last becomes S. A lower S means
 *   a newer message is already shown: the data is ignored and the result only counts as a renewal.
 *   A message with data is applied when its `seq` is higher than `last`. Reads are numbered, and a result
 *   whose number is lower than that of a result already applied is ignored.
 * - A signal (`kind: signal`, or the `{}` of version 0.0.1) asks for one plain read. Signals that
 *   arrive within `LIVE_JOIN_MS` become one read. The plain read is labelled with the last message that
 *   the tile heard before it started and is numbered like the others, so a result that is older than data on screen is
 *   ignored. It has the same deadline and retries after a failure, with waits of 1, 2, 4 s and so on up to 60 s. While
 *   that wait runs, a signal starts nothing and ends nothing: the retry reads. A signal that comes while the read is out
 *   waits for it, and it gives one more read only when that read ends well. Resubscribing and `stop()` abort it.
 *   The read waits a random part of `SIGNAL_SPREAD_MS` after the join. A hidden page reads nothing for a signal: the tile
 *   remembers it and reads once when the page shows. A renewal that begins after the signal covers it.
 * - A stream message (`kind: stream`) swaps in its result, at most `max_rate_hz` times a second
 *   (`source.live.stream.max_rate_hz`, copied from the tile's claim, default `DEFAULT_MAX_RATE_HZ`):
 *   only the newest result waits for the next draw. With `replace`, nothing is lost by drawing
 *   less often. A result that holds empty cells arrives as JSON text in `data_json`.
 * - A `stream_error` reports a data error and keeps the last value, marked stale. It replaces a
 *   result that waits for the next draw, and it wins over every read result that is older by
 *   sequence: such a result only counts as a renewal and the error stays.
 * - Tiles that subscribed or renewed together, for example after a restart of the server, do not go on together: the
 *   next renewal comes after a random 50 to 100 percent of `renew_ms`. The renewals after it keep the full interval.
 * - A `503` with the code `live_unavailable` (the server could not check the viewer in time) keeps the subscription and
 *   the shown data. The renewal runs again after 1 s, 2 s and then every 4 s. The first two such answers report
 *   `unchanged`, the later ones an error.
 * - A `404` of a renewal drops the subscription, `last` and the listener, and subscribes again
 *   at once. A subscribe that fails waits 1, 2, 4, 8, 16 and then 30 seconds between attempts. A reconnect of the
 *   WebSocket does not end that wait. A subscribe that the server refuses (429, or an answer without a result
 *   envelope) is no data error.
 *   An answer that ends the subscription ends it also when a newer read is already shown: only its data is ignored.
 *   A renewal that is denied or failed ends the subscription: the controller gets the result
 *   (a denied result drops the data), and the source subscribes again with the same waits.
 * - `stop()` sends `DELETE <url>/<subscription>?args=...` (best effort) and clears every timer.
 *
 * Beyond `TileDeps`, the source uses optional members of `deps`: `listen(topic, handler)`, which
 * `on()` of `@wippy-fe/proxy` provides and which hands over the message payload, and a richer
 * `http`: when `http.put` exists, every verb goes through `http` with the signal as the last
 * argument. Without it the source sends the requests itself with the proxy's `api`. Unit tests set them.
 */
export interface LiveSourceOptions {
  input: string
  source: DataSource
  deps: LiveDeps
  apply: (result: unknown, seq: number, order?: number) => void
  beginRead?: () => number
  isCurrentRead?: (order: number) => boolean
  report: (status: 'refreshing' | 'unchanged' | 'error' | 'denied' | 'unregistered', error?: TileError | null) => void
  requestRead: () => void
  onActive?: (active: boolean) => void
  onDelivery?: (working: boolean) => void
}

/** A live source of one input. */
export interface LiveSource {
  start: () => void
  stop: () => void
}

/** Listens to a topic and hands over the payload of each message. Returns the function that stops listening. */
export type ListenFn = (topic: string, handler: (payload: unknown) => void) => () => void

/** The deps that the live source uses: `TileDeps`, whose optional `http.put`, `http.delete` and `listen` it calls. */
export type LiveDeps = Pick<TileDeps, 'http' | 'listen' | 'uuid'> & Partial<TileDeps>

/** Signals that arrive within this many milliseconds become one read. */
export const LIVE_JOIN_MS = 250
/**
 * A read that a signal starts waits a random part of this after the join, so that the tiles and tabs that get one signal
 * do not read in the same moment. The server sends signals at most every 2 s (live contract section 5.4), so a change is
 * asked for at most 2.75 s after it is stored.
 */
export const SIGNAL_SPREAD_MS = 500

/** The wait between a signal and its read. */
export function signalWait(): number {
  return LIVE_JOIN_MS + Math.random() * SIGNAL_SPREAD_MS
}

/** Waits between failed attempts to subscribe, in milliseconds. The last value repeats. */
export const BACKOFF_MS: readonly number[] = [1000, 2000, 4000, 8000, 16000, 30000]
/** A subscribe or renewal without an answer after this long is reported as an error. */
export const READ_TIMEOUT_MS = 20000
/** After the abort, a request that has still not settled is given up on after this long. */
export const ABORT_GRACE_MS = 5000
/** After a renewal answer, this long without a message since the renewal began means that the socket delivers nothing. */
export const ALIVE_WAIT_MS = 2000
/** This many `live_unavailable` answers in a row are tried again with no error on the tile. */
const CALM_RETRIES = 2
/** The longest wait after such an answer. The subscription ends 30 s after a renewal was due, so several tries must fit. */
const TEMPORARY_RETRY_MS = 4000
/** Used when the renewal interval of an answer is missing or not a number. */
export const DEFAULT_RENEW_MS = 30000
/** The most stream messages drawn per second when the tile does not say. */
export const DEFAULT_MAX_RATE_HZ = 10
/** Messages kept while the subscribe answer is on its way. */
const MAX_EARLY = 64

const FRAME = 'kickside.dashboard_frame'

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === 'object' && value !== null && !Array.isArray(value)
}

async function proxy() {
  return await import('@wippy-fe/proxy')
}

type Verb = 'GET' | 'POST' | 'PUT' | 'DELETE'

/** The requests of the live source over the proxy's authenticated client, which can be aborted. */
async function proxyRequest(method: Verb, url: string, body: unknown, signal: AbortSignal): Promise<HttpResponse> {
  const { api } = await proxy()
  const res = await api.request({ method, url, data: body, signal, validateStatus: () => true })
  return { status: res.status, data: res.data as unknown }
}

/** `on(topic, callback)` of the proxy gives `{ topic, data }`. This hands over `data`. It may arrive after the caller stopped. */
export const defaultListen: ListenFn = (topic, handler) => {
  let cancelled = false
  let off: (() => void) | null = null
  void proxy().then(({ on }) => {
    if (cancelled)
      return
    off = on(topic, (message: unknown) => handler(isRecord(message) ? message.data : undefined))
  })
  return () => {
    cancelled = true
    off?.()
    off = null
  }
}

/** The result of a stream message holds no rows or no fields: the tile shows its empty state. */
function isEmptyResult(data: Record<string, unknown>): boolean {
  if (data.schema === FRAME)
    return Array.isArray(data.rows) && data.rows.length === 0
  return Object.keys(data).length === 0
}

function failure(res: HttpResponse): TileError {
  if (res.status === 429)
    return { code: 'rate_limited', message: 'Too many live updates were asked for.' }
  return { code: `http_${res.status}`, message: 'The live update could not be made.' }
}

function isReadable(body: Record<string, unknown>): boolean {
  return body.state === 'ready' || body.state === 'empty' || body.state === 'computing'
}

/** The server could not check the viewer in time. This is no refusal, and the subscription lives. */
function isTemporary(res: HttpResponse, body: Record<string, unknown> | null): boolean {
  return res.status === 503 && isRecord(body?.error) && body.error.code === 'live_unavailable'
}

type Kind = 'subscribe' | 'renew'

/** The topic that the tile chose, the listener on it, and what arrived before the answer. */
interface Attempt {
  topic: string
  off: () => void
  early: unknown[]
}

export function createLiveSource(options: LiveSourceOptions): LiveSource {
  const { source } = options
  const { deps } = options
  const http = deps.http
  const listen: ListenFn = deps.listen ?? defaultListen
  const rich = typeof http.put === 'function'

  /** One request that can be aborted. */
  function send(method: Verb, url: string, body: unknown, signal: AbortSignal): Promise<HttpResponse> {
    if (!rich)
      return proxyRequest(method, url, body, signal)
    if (method === 'GET')
      return http.get(url, signal)
    if (method === 'POST')
      return http.post(url, body, signal)
    if (method === 'PUT' && http.put)
      return http.put(url, body, signal)
    if (http.delete)
      return http.delete(url, signal)
    return proxyRequest(method, url, body, signal)
  }
  const subscribeUrl = source.live?.subscribe?.url ?? ''
  // A query of the subscribe URL (such as ?stream=0) belongs to every URL of the subscription.
  const queryAt = subscribeUrl.indexOf('?')
  const basePath = queryAt < 0 ? subscribeUrl : subscribeUrl.slice(0, queryAt)
  const baseQuery = queryAt < 0 ? '' : subscribeUrl.slice(queryAt)
  const rate = (source.live as { stream?: { max_rate_hz?: unknown } } | undefined)?.stream?.max_rate_hz
  const drawInterval = 1000 / (typeof rate === 'number' && rate > 0 ? rate : DEFAULT_MAX_RATE_HZ)

  let started = false
  let stopped = false
  /** Changes whenever the subscription is dropped, so an answer to an older attempt is recognised. */
  let generation = 0
  let sub: { id: string, topic: string, renewMs: number } | null = null
  let offTopic: (() => void) | null = null
  let attempt: Attempt | null = null
  let offReconnect: (() => void) | null = null

  /** The sequence position of the data on screen. */
  let last = 0
  /** The sequence position of the last signal heard. A read that starts now has data at least as new. */
  let heard = 0
  /** Added to every `seq` handed to `apply`, so a new subscription's numbers never look older than the last one. */
  let offset = 0
  let emitted = 0
  let lastEnvelope: unknown = null
  /** The data error that is on screen, until a later result replaces it. */
  let lastError: TileError | null = null
  let title: string | null = null

  let readCounter = 0
  let appliedRead = 0
  /** The number of the newest read that began. */
  let begun = 0
  /** Signals came while the page was hidden. The value is `begun` at the last one: only a later read covers them all. */
  let missedAfter: number | null = null
  let offShow: (() => void) | null = null
  /** A subscribe or a renewal is out. Only one at a time, also when it has not answered for long. */
  let inFlight = false
  let queued: Kind | null = null
  /** The request of a signal that is out, with the way to abort it. */
  let plain: { ctl: AbortController } | null = null
  let plainQueued = false
  let plainRetryTimer: ReturnType<typeof setTimeout> | undefined
  let plainRetryMs = BACKOFF_MS[0]
  /** The request of the subscribe or renewal that is out, and which of the two it is. */
  let flightCtl: AbortController | null = null
  let flightKind: Kind | null = null
  let failures = 0
  /** Other tiles may subscribe or renew in this moment too, so the next renewal comes after a random part of its interval. */
  let spreadNext = true

  let renewTimer: ReturnType<typeof setTimeout> | undefined
  let retryTimer: ReturnType<typeof setTimeout> | undefined
  let joinTimer: ReturnType<typeof setTimeout> | undefined
  let drawTimer: ReturnType<typeof setTimeout> | undefined
  let readTimer: ReturnType<typeof setTimeout> | undefined
  let graceTimer: ReturnType<typeof setTimeout> | undefined
  let pending: { envelope: Record<string, unknown>, seq: number } | null = null
  let lastDrawAt = -Infinity
  /** Messages arrive on the topic of the subscription. */
  let delivering = false
  let leavePulse: (() => void) | null = null
  let heardSinceRenew = false
  let aliveTimer: ReturnType<typeof setTimeout> | undefined

  function clear(timer: ReturnType<typeof setTimeout> | undefined) {
    if (timer !== undefined)
      clearTimeout(timer)
  }

  function itemUrl(id: string): string {
    return `${basePath}/${encodeURIComponent(id)}${baseQuery}`
  }

  /** Ends a subscription on the server. Nobody waits for the answer. */
  function endOnServer(id: string) {
    const args = `args=${encodeURIComponent(JSON.stringify(source.args))}`
    const url = `${basePath}/${encodeURIComponent(id)}${baseQuery === '' ? '?' : `${baseQuery}&`}${args}`
    // The request is bounded: nothing of it is still pending ABORT_GRACE_MS after it was sent.
    const ctl = new AbortController()
    const timer = setTimeout(() => ctl.abort(), ABORT_GRACE_MS)
    void send('DELETE', url, undefined, ctl.signal).catch(() => {}).finally(() => clearTimeout(timer))
  }

  /** A late or superseded answer may carry a subscription nobody tracks. End it. */
  function orphan(res: HttpResponse) {
    const body = isRecord(res.data) ? res.data : null
    const id = body?.subscription
    if (typeof id === 'string' && id !== sub?.id)
      endOnServer(id)
  }

  function isCurrentRead(order: number) {
    return options.isCurrentRead?.(order) ?? true
  }

  function emit(envelope: unknown, seq: number, order?: number) {
    if (order !== undefined && !isCurrentRead(order))
      return
    const outgoing = offset + seq
    emitted = Math.max(emitted, outgoing)
    options.apply(envelope, outgoing, order)
  }

  function cancelDraw() {
    pending = null
    clear(drawTimer)
    drawTimer = undefined
  }

  /** Puts a result on screen now, in place of any result that waits for the next draw. */
  function draw(envelope: Record<string, unknown>, seq: number, order?: number) {
    cancelDraw()
    lastEnvelope = envelope
    lastError = null
    lastDrawAt = Date.now()
    emit(envelope, seq, order)
  }

  function flushDraw() {
    drawTimer = undefined
    if (pending)
      draw(pending.envelope, pending.seq)
  }

  /** A stream result is drawn at most `max_rate_hz` times a second. Only the newest one waits. */
  function drawStream(envelope: Record<string, unknown>, seq: number) {
    const wait = lastDrawAt + drawInterval - Date.now()
    if (wait <= 0 && drawTimer === undefined) {
      draw(envelope, seq)
      return
    }
    pending = { envelope, seq }
    if (drawTimer === undefined)
      drawTimer = setTimeout(flushDraw, Math.max(wait, 0))
  }

  /**
   * Applies the result of a read by the sequence rules (section 5.2). `s` labels the read: the `seq`
   * of the answer of a subscribe or renewal, or the position at which a plain read started.
   */
  function applyRead(body: Record<string, unknown>, number: number, s: number) {
    if (number < appliedRead || !isCurrentRead(number))
      return
    appliedRead = number
    if (missedAfter !== null && number > missedAfter)
      missedAfter = null
    if (typeof body.source_title === 'string' && body.source_title !== '')
      title = body.source_title
    if (s >= last) {
      last = s
      draw(body, s, number)
      return
    }
    // A newer message is already shown. The result only counts as a renewal. Put what is shown back
    // (a data error that is newer than this read stays), so the controller drops its "refreshing" mark.
    if (lastError)
      options.report('error', lastError)
    else if (lastEnvelope !== null)
      emit(lastEnvelope, last, number)
  }

  function labelOf(body: Record<string, unknown>): number {
    return typeof body.seq === 'number' && Number.isFinite(body.seq) && body.seq >= 0 ? body.seq : 0
  }

  function closeAttempt() {
    attempt?.off()
    attempt = null
  }

  function setDelivering(working: boolean) {
    if (working) {
      clear(aliveTimer)
      aliveTimer = undefined
    }
    if (working === delivering)
      return
    delivering = working
    syncPulse()
    options.onDelivery?.(working)
  }

  /** While messages arrive, the tile asks for nothing. The pulse of the page finds out when the server was away. */
  function syncPulse() {
    if (delivering && !leavePulse) {
      leavePulse = joinPulse({
        ask: signal => send('GET', `${source.url}${source.url.includes('?') ? '&' : '?'}pulse=1`, undefined, signal),
        isVisible: () => deps.isVisible?.() !== false,
        onBack: onReconnect,
      })
    }
    else if (!delivering) {
      leavePulse?.()
      leavePulse = null
    }
  }

  /** A renewal was answered. Its `alive` message comes over the socket, before or after the answer. */
  function expectAlive() {
    clear(aliveTimer)
    aliveTimer = undefined
    if (!heardSinceRenew)
      aliveTimer = setTimeout(() => {
        aliveTimer = undefined
        setDelivering(false)
      }, ALIVE_WAIT_MS)
  }

  function dropSubscription() {
    offTopic?.()
    offTopic = null
    closeAttempt()
    const wasActive = sub !== null
    sub = null
    clear(aliveTimer)
    aliveTimer = undefined
    delivering = false
    syncPulse()
    if (wasActive)
      options.onActive?.(false)
    generation++
    last = 0
    heard = 0
    missedAfter = null
    lastError = null
    offset = emitted
    plain?.ctl.abort()
    plain = null
    cancelDraw()
    clear(renewTimer)
    renewTimer = undefined
    clear(joinTimer)
    joinTimer = undefined
    queued = null
    plainQueued = false
    clear(plainRetryTimer)
    plainRetryTimer = undefined
    plainRetryMs = BACKOFF_MS[0]
  }

  function scheduleRenew(ms: number) {
    if (stopped)
      return
    clear(renewTimer)
    renewTimer = setTimeout(() => {
      renewTimer = undefined
      run('renew')
    }, ms)
  }

  /** The wait between a good subscribe or renewal and the next renewal. */
  function renewWait(renewMs: number): number {
    const part = spreadNext ? Math.random() / 2 : 0
    spreadNext = false
    return renewMs * (1 - part)
  }

  function nextBackoff(): number {
    failures++
    return BACKOFF_MS[Math.min(failures, BACKOFF_MS.length) - 1]
  }

  /** The wait after a request that failed. One that reached no server waits a short time (see pulse.ts). */
  function waitAfter(away: boolean): number {
    if (!away)
      return nextBackoff()
    failures = Math.max(failures, Math.min(failures + 1, 2))
    return Math.min(NO_ANSWER_RETRY_MS, BACKOFF_MS[failures - 1] ?? NO_ANSWER_RETRY_MS)
  }

  function scheduleSubscribe(away = false) {
    if (stopped)
      return
    clear(retryTimer)
    retryTimer = setTimeout(() => {
      retryTimer = undefined
      run('subscribe')
    }, waitAfter(away))
  }

  /** Signals that arrive within `LIVE_JOIN_MS` become one read. */
  function requestJoined() {
    if (joinTimer !== undefined)
      return
    joinTimer = setTimeout(() => {
      joinTimer = undefined
      // A failed plain read waits to be tried again, and that retry reads: a signal does not end the wait, so a tile whose
      // reads fail never reads at the pace of its signals. A signal while a read is out is queued (`readPlain`).
      if (!stopped && sub && plainRetryTimer === undefined)
        readForSignal()
    }, signalWait())
  }

  /** The read of a signal. A hidden page only remembers it. */
  function readForSignal() {
    if (deps.isVisible?.() === false)
      missedAfter = begun
    else
      readPlain()
  }

  function onShow() {
    if (missedAfter !== null && !stopped && sub)
      requestJoined()
  }

  /**
   * One read over the plain url, which a signal asks for. It is numbered like a renewal and labelled
   * with the last message heard before it started, so its result goes through the same order as every other one.
   */
  function readPlain() {
    if (stopped || !sub)
      return
    if (plain) {
      plainQueued = true
      return
    }
    clear(plainRetryTimer)
    plainRetryTimer = undefined
    // This read starts after every signal heard so far, so a read that waits for the join delay would only repeat it.
    clear(joinTimer)
    joinTimer = undefined
    const me = { ctl: new AbortController() }
    plain = me
    const number = options.beginRead?.() ?? ++readCounter
    begun = number
    const gen = generation
    const s0 = Math.max(last, heard)
    let done = false
    let abandoned = false
    let grace: ReturnType<typeof setTimeout> | undefined
    // Clears what belongs to this read only. A new generation has its own.
    const release = () => {
      clear(deadline)
      clear(grace)
      if (plain !== me)
        return
      plain = null
      if (plainQueued && !stopped && sub) {
        plainQueued = false
        // A read that failed has armed its retry, which reads again: the queued signal does not end that wait.
        if (plainRetryTimer === undefined)
          readForSignal()
      }
    }
    const retry = () => {
      if (stopped || gen !== generation || plainRetryTimer !== undefined)
        return
      plainRetryTimer = setTimeout(() => {
        plainRetryTimer = undefined
        readForSignal()
      }, plainRetryMs)
      plainRetryMs = Math.min(60_000, plainRetryMs * 2)
    }
    const deadline = setTimeout(() => {
      if (done)
        return
      if (gen === generation && !stopped && isCurrentRead(number))
        options.report('error', { code: 'timeout', message: 'The data did not answer in time.' })
      me.ctl.abort()
      grace = setTimeout(() => {
        if (!done) {
          done = true
          abandoned = true
          retry()
          release()
        }
      }, ABORT_GRACE_MS)
    }, READ_TIMEOUT_MS)
    send('GET', readUrlOf(source), undefined, me.ctl.signal).then((res) => {
      done = true
      if (abandoned)
        return
      if (stopped || gen !== generation || !isCurrentRead(number)) {
        release()
        return
      }
      const body = isRecord(res.data) ? res.data : null
      if (res.status === 200 && body && isReadable(body) && !me.ctl.signal.aborted) {
        plainRetryMs = BACKOFF_MS[0]
        applyRead(body, number, s0)
      }
      else if (res.status === 403 || body?.state === 'denied') {
        // The viewer lost the right to see this data. Show the refusal, and end the subscription, its
        // listener and any draw that waits, so that a later push cannot replace the refusal with data.
        release()
        emit(body?.state === 'denied' ? body : { ...body, state: 'denied' }, last)
        stop()
        return
      }
      else if (me.ctl.signal.aborted) {
        retry()
      }
      else if (body && typeof body.state === 'string') {
        emit(body, last)
        retry()
      }
      else {
        options.report('error', failure(res))
        retry()
      }
      release()
    }, () => {
      done = true
      if (abandoned)
        return
      if (gen === generation && !stopped && !me.ctl.signal.aborted && isCurrentRead(number))
        options.report('error', { code: 'network_error', message: 'The data could not be reached.' })
      retry()
      release()
    })
  }

  /** The result envelope of a stream message, in the form of a read. Null when the data cannot be read. */
  function streamEnvelope(message: Record<string, unknown>): Record<string, unknown> | null {
    let data: unknown = message.data
    if (typeof message.data_json === 'string') {
      try {
        data = JSON.parse(message.data_json)
      }
      catch {
        return null
      }
    }
    if (!isRecord(data))
      return null
    const envelope: Record<string, unknown> = {
      state: isEmptyResult(data) ? 'empty' : 'ready',
      data,
      completeness: 'complete',
    }
    // The message is the data of this moment. Without its own data time, the frame would go on with the time of the first read.
    if (typeof message.sent_at === 'string') {
      envelope.computed_at = message.sent_at
      envelope.data_as_of = message.sent_at
      envelope.data_as_of_basis = 'fetched'
    }
    if (title !== null)
      envelope.source_title = title
    return envelope
  }

  function onMessage(payload: unknown) {
    if (stopped || !sub || !isRecord(payload))
      return
    // The `{}` that version 0.0.1 sends is a signal with no sequence number.
    const bare = payload.v === undefined && Object.keys(payload).length === 0
    // A message of a version that the tile cannot read is no proof: the tile would miss its changes.
    if (!bare && payload.v !== 1)
      return
    heardSinceRenew = true
    setDelivering(true)
    if (bare) {
      requestJoined()
      return
    }
    const seq = payload.seq
    // An older or repeated message is ignored.
    if (typeof seq !== 'number' || !Number.isFinite(seq) || seq <= last)
      return
    if (payload.kind === 'signal') {
      if (seq <= heard)
        return
      heard = seq
      requestJoined()
    }
    else if (payload.kind === 'stream') {
      last = seq
      const envelope = streamEnvelope(payload)
      if (envelope) {
        drawStream(envelope, seq)
      }
      else {
        cancelDraw()
        options.report('error', { code: 'invalid_response', message: 'A live update could not be read.' })
      }
    }
    else if (payload.kind === 'stream_error') {
      last = seq
      // The error is newer than a result that waits for the next draw.
      cancelDraw()
      const raw = isRecord(payload.error) ? payload.error : {}
      const error: TileError = {
        code: typeof raw.code === 'string' ? raw.code : 'format_mismatch',
        message: 'The live data does not fit this tile.',
      }
      if (typeof raw.input === 'string')
        error.input = raw.input
      if (typeof raw.field === 'string')
        error.field = raw.field
      lastError = error
      options.report('error', error)
    }
  }

  function onReconnect() {
    spreadNext = true
    // A lost message needs no catch-up with `replace`: renew at once, and the result corrects it. Without a subscription,
    // the next attempt keeps its time: a socket that drops again and again must not end the waits of a refused subscribe.
    if (sub) {
      clear(renewTimer)
      renewTimer = undefined
      run('renew')
    }
  }

  function afterRead() {
    const next = queued
    queued = null
    if (stopped)
      return
    if (next === 'subscribe' && !sub)
      run('subscribe')
    else if (next === 'renew' && sub)
      run('renew')
  }

  /** A read failed or timed out. The listener of a subscribe stays open while its request is still out. */
  function transportFailure(kind: Kind, gen: number, order: number, error: TileError, settled: boolean) {
    if (stopped || gen !== generation)
      return
    if (isCurrentRead(order))
      options.report('error', error)
    spreadNext = true
    if (kind === 'subscribe') {
      if (settled)
        closeAttempt()
      scheduleSubscribe(error.code === 'network_error')
    }
    else {
      setDelivering(false)
      scheduleRenew(waitAfter(error.code === 'network_error'))
    }
  }

  function handleSubscribe(number: number, res: HttpResponse, body: Record<string, unknown> | null, mine: Attempt | null) {
    if (res.status === 200 && body && isReadable(body) && typeof body.subscription === 'string' && mine) {
      const renew = body.renew_ms
      const topic = typeof body.topic === 'string' ? body.topic : mine.topic
      sub = {
        id: body.subscription,
        topic,
        renewMs: typeof renew === 'number' && renew > 0 ? renew : DEFAULT_RENEW_MS,
      }
      failures = 0
      clear(retryTimer)
      retryTimer = undefined
      const early = mine.early
      attempt = null
      if (topic === mine.topic) {
        offTopic = mine.off
      }
      else {
        // The engine made its own topic: listen to that one instead.
        mine.off()
        offTopic = listen(topic, onMessage)
      }
      options.onActive?.(true)
      applyRead(body, number, labelOf(body))
      spreadNext = true
      if (sub)
        scheduleRenew(renewWait(sub.renewMs))
      // What arrived before the result is checked by the same rules now.
      for (const payload of early)
        onMessage(payload)
      return
    }
    // No subscription. The tile shows the result of a read that was denied, failed or left the mode. An answer without
    // a result, or the refusal of a limit, is no state of the data. The source tries again.
    closeAttempt()
    if (res.status !== 429 && body && typeof body.state === 'string')
      emit(body, last, number)
    else
      options.report('unregistered', failure(res))
    scheduleSubscribe(isServerAway(res))
  }

  function handleRenew(number: number, res: HttpResponse, body: Record<string, unknown> | null) {
    // A newer read may be shown already. The answer still says whether the subscription lives, and only its data is
    // ignored (`applyRead` and `emit` check that).
    const current = isCurrentRead(number)
    if (res.status === 404) {
      // The service lost the subscription, for example after a restart. Start again at once.
      dropSubscription()
      failures = 0
      run('subscribe')
      return
    }
    const leftMode = body && isRecord(body.live) && !isRecord(body.live.subscribe)
    if (res.status === 200 && body && isReadable(body) && sub && body.subscription === sub.id && !leftMode) {
      failures = 0
      applyRead(body, number, labelOf(body))
      if (sub) {
        scheduleRenew(renewWait(sub.renewMs))
        expectAlive()
      }
      return
    }
    if (body && typeof body.state === 'string') {
      // Denied, failed, or a read with no subscription (the page changed): the subscription ended.
      // A denied result drops the data, a failed one marks it stale.
      const fresh = res.status === 200 && isReadable(body)
      const ended = sub
      dropSubscription()
      if (ended && fresh && leftMode)
        endOnServer(ended.id)
      emit(body, 0, number)
      // A late answer that left the mode does not decide the mode: the newer read did. The next subscribe gives the mode again.
      if (fresh && !(leftMode && current))
        run('subscribe')
      else if (!leftMode)
        scheduleSubscribe()
      return
    }
    // The server did not answer properly. The subscription may still live: try the renewal again.
    spreadNext = true
    const temporary = isTemporary(res, body)
    if (temporary && failures < CALM_RETRIES) {
      // No read was made, so this is no result: the tile goes back to the state before the renewal.
      options.report('unchanged')
    }
    else {
      if (current)
        options.report('error', failure(res))
      setDelivering(false)
    }
    const wait = waitAfter(isServerAway(res))
    scheduleRenew(temporary ? Math.min(wait, TEMPORARY_RETRY_MS) : wait)
  }

  function run(kind: Kind) {
    if (stopped)
      return
    if (kind === 'renew' && !sub)
      return
    if (inFlight) {
      // One at a time: it runs once, after the one that is out.
      if (kind === 'subscribe' || queued !== 'subscribe')
        queued = kind
      return
    }
    inFlight = true
    const number = options.beginRead?.() ?? ++readCounter
    begun = number
    const gen = generation
    const renewing = kind === 'renew' ? sub : null
    let timedOut = false
    let mine: Attempt | null = null
    if (renewing) {
      heardSinceRenew = false
      options.report('refreshing')
    }
    else {
      closeAttempt()
      // The tile chooses the topic and listens to it before it asks, so that no message is lost.
      const topic = `dash:sub:${deps.uuid()}`
      const early: unknown[] = []
      const made: Attempt = { topic, early, off: () => {} }
      made.off = listen(topic, (payload) => {
        if (stopped)
          return
        if (sub && sub.topic === topic)
          onMessage(payload)
        else if (attempt?.topic === topic && early.length < MAX_EARLY)
          early.push(payload)
      })
      attempt = made
      mine = made
    }

    const ctl = new AbortController()
    flightCtl = ctl
    flightKind = kind
    let settled = false
    let abandoned = false
    clear(readTimer)
    clear(graceTimer)
    const timer = setTimeout(() => {
      timedOut = true
      // The request is aborted, and `inFlight` stays until it has settled: the next read waits.
      transportFailure(kind, gen, number, { code: 'timeout', message: 'The live update did not answer in time.' }, false)
      ctl.abort()
      // A transport that ignores the signal is given a little longer, then given up on.
      graceTimer = setTimeout(() => {
        graceTimer = undefined
        if (!settled) {
          abandoned = true
          inFlight = false
          if (flightCtl === ctl)
            flightCtl = null
          afterRead()
        }
      }, ABORT_GRACE_MS)
    }, READ_TIMEOUT_MS)
    readTimer = timer

    const request = renewing
      ? send('PUT', itemUrl(renewing.id), { args: source.args, alive: true }, ctl.signal)
      : send('POST', basePath + baseQuery, { args: source.args, topic: mine?.topic, alive: true }, ctl.signal)
    const settle = () => {
      settled = true
      clearTimeout(timer)
      if (readTimer === timer)
        readTimer = undefined
      if (!abandoned) {
        clear(graceTimer)
        graceTimer = undefined
        if (flightCtl === ctl)
          flightCtl = null
      }
    }
    request.then((res) => {
      settle()
      if (abandoned) {
        orphan(res)
        return
      }
      inFlight = false
      if (stopped || gen !== generation) {
        orphan(res)
        return
      }
      const body = isRecord(res.data) ? res.data : null
      if (kind === 'subscribe')
        handleSubscribe(number, res, body, mine)
      else
        handleRenew(number, res, body)
      afterRead()
    }, () => {
      settle()
      if (abandoned)
        return
      inFlight = false
      if (!timedOut && !ctl.signal.aborted)
        transportFailure(kind, gen, number, { code: 'network_error', message: 'The live update could not be reached.' }, true)
      else if (kind === 'subscribe' && gen === generation)
        closeAttempt()
      afterRead()
    })
  }

  function start() {
    if (started || stopped)
      return
    started = true
    offReconnect = listen('@reconnect', onReconnect)
    offShow = onPageShow(() => deps.isVisible?.() !== false, onShow)
    run('subscribe')
  }

  function stop() {
    if (stopped)
      return
    stopped = true
    const current = sub
    dropSubscription()
    clear(retryTimer)
    retryTimer = undefined
    clear(readTimer)
    readTimer = undefined
    clear(graceTimer)
    graceTimer = undefined
    // A subscribe that is out may already be registered on the server. Aborting it would lose the answer, and
    // nobody could end that subscription: it would send to the viewer until its deadline. So the request is
    // given ABORT_GRACE_MS to answer, and the answer is ended (orphan). Any other request is aborted at once.
    const flight = flightCtl
    if (flight) {
      if (flightKind === 'subscribe')
        setTimeout(() => flight.abort(), ABORT_GRACE_MS)
      else
        flight.abort()
    }
    flightCtl = null
    flightKind = null
    offReconnect?.()
    offReconnect = null
    offShow?.()
    offShow = null
    if (current)
      endOnServer(current.id)
  }

  return { start, stop }
}
