// SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
import { buildReadUrl } from './attrs.ts'
import { isServerAway } from './pulse.ts'
import type { TileHttp } from './types.ts'

/**
 * The version poll of a point that declares `live.version` (real-time contract section 12).
 *
 * The engine does not watch the data. The tile asks for the version of its point on an interval, and
 * reads again when the version changes, by the same path as a live signal. The version read runs as the
 * viewer, so it sees what the viewer may read, and it runs no function of the point.
 *
 * One poll serves one key: a point with one set of effective arguments on one page. Every tile that holds the
 * key joins it, so a page with ten tiles on one point asks once for each interval. The polls live in a
 * map on `globalThis`, so tile packages that each bundle their own copy of this helper share them (see `REGISTRY_KEY`).
 *
 * - The baseline comes from a normal read: the engine takes the version BEFORE the data of that read and puts it
 *   in the result (`live.version.value`). The poll starts with that value, so the data on screen is never older than
 *   the baseline. A result with no value (an older engine, or a version function that failed) makes the first ask the
 *   baseline instead. Nothing is asked before a read has ended.
 * - A different version calls every subscriber, each after a small random delay, so ten tiles do not read in the same
 *   moment and meet the read limit. A subscriber keeps its own retry until its read succeeds (see reader.ts). A subscriber
 *   whose reads fail and which waits to try again reads at the end of that wait, not at each change: the waits grow and
 *   only a good read resets them. A `false` version and a denied ask are the exception, and call with `forced`.
 * - A subscriber whose own read gave another version than the poll has (its read began before a change, and it ended
 *   after the poll started or went on) is called at the next answer that still differs, once for each version of the poll.
 *   Without this, its old rows would stay until the next change.
 * - While the page is hidden nothing is asked. When it shows again (also after a quick hide and show), the
 *   next version is asked at once, the wait after failed asks is reset, and every subscriber reads.
 * - A failed ask (a status that is not 200, a body that is not a version, or no answer in 10 s) waits twice as
 *   long as the last wait, up to 60 s. A good answer ends the wait. The baseline stays.
 * - An ask that reached no server (a refused connection, or a 502, 503 or 504 of a proxy) is asked again after the normal
 *   interval: the server restarts, and a longer wait would only keep old data on screen after it is back.
 * - A tile with a subscription whose messages do not arrive needs its changes as fast as a tile that gets them. The poll
 *   then asks twice as often and spreads the calls over half the time (`setQuick`).
 * - An ask that the read limit refuses (429) is not such a failure: the next ask comes after one interval plus a random
 *   part of one more, and the wait does not grow.
 * - A version of `false` means "this point has no version" (for example a source that cannot tell). The poll stops for the
 *   key and asks each subscriber to read once. A denied ask also stops the poll and asks each subscriber to read.
 *   A full result that carries version settings can start the poll again.
 * - The poll ends when the last subscriber leaves, and an ask that is still running is aborted.
 * - It is a plain HTTP read. It never waits for or uses the WebSocket or the relay. A tile pauses it only while messages
 *   arrive on the topic of its subscription: with the socket never connected, a change shows at the next ask.
 */

/** The longest wait after an ask that reached no server. The read after a change waits up to 1.25 s more, and the view has 3 s. */
const AWAY_RETRY_MS = 1500

/** The shortest interval between two asks, whatever the engine says. */
export const MIN_POLL_MS = 1000
/** The longest wait after failed asks. */
export const MAX_BACKOFF_MS = 60_000
/** An ask that gets no answer in this time is a failed ask, and is aborted. */
export const ASK_TIMEOUT_MS = 10_000
/** After a change, each subscriber waits a random time up to this long before it reads. */
export const JITTER_MS = 1000

export interface PollDeps {
  http: Pick<TileHttp, 'get'>
  isVisible: () => boolean
}

/**
 * What a subscriber hears. `forced` is true when the poll cannot go on without a read of the key (the version is `false`
 * or the ask was denied): the subscriber reads once, also while it waits to try a failed read again. `answeredAt` is the time
 * (`Date.now()`) at which the poll got its answer, before the random delay of the call: a read that started after it covers the change.
 */
export type PollChange = (forced?: boolean, answeredAt?: number) => void

interface Poller {
  key: string
  url: string
  args: Record<string, unknown>
  pollMs: number
  deps: PollDeps
  subscribers: Set<PollChange>
  paused: Set<PollChange>
  /** Subscribers with a subscription that delivers nothing. While there is one, the poll asks twice as often. */
  quick: Set<PollChange>
  /** The version that the last read of each subscriber gave. A subscriber whose read gave none has no entry. */
  held: Map<PollChange, string>
  /** The version of the poll at which each subscriber was last called. It is called once for each version. */
  called: Map<PollChange, string>
  /** False until a read gave the baseline (or the fallback ask started). Nothing is asked before. */
  started: boolean
  baseline: string | null
  failures: number
  timer: ReturnType<typeof setTimeout> | undefined
  /** The ask in flight. */
  controller: AbortController | undefined
  /** Raised for each ask, so the answer of an ask that was replaced is dropped. */
  generation: number
  /** True while the page was hidden at some point since the last good answer: the next answer makes every subscriber read. */
  resumed: boolean
  /** True after the engine answered `false`: nothing is asked until a subscriber reads in full. */
  unversioned: boolean
  /** True when a 404 ended the poll. The point may still have a version, so a good read starts the poll also when it names none. */
  gone: boolean
  closed: boolean
  onVisibility: (() => void) | undefined
}

/** What a subscriber holds. */
export interface VersionPollHandle {
  leave: () => void
  /** A subscription whose messages arrive pauses ordinary asks and change notices for this tile. */
  setPaused: (paused: boolean) => void
  /** The messages of this tile's subscription do not arrive, so the poll must be quick. */
  setQuick: (quick: boolean) => void
  /** A read of the key ended with this `live.version.value` (undefined when the result had none). */
  seed: (value: unknown, fresh?: boolean) => void
}

/**
 * The helpers of a page that have the same form of `Poller` share this map. The number is the version of that form: raise
 * it with every change of `Poller`. Tile packages carry their own copy of the helper, so a page can hold two versions, and
 * one must never use an entry of the other. Version 0.0.10 uses the name without a number. Two versions then ask apart.
 */
const REGISTRY_KEY = Symbol.for('kickside.dashboards.version-polls/3')

function pollsOf(): Map<string, Poller> {
  const holder = globalThis as unknown as Record<symbol, Map<string, Poller> | undefined>
  holder[REGISTRY_KEY] ??= new Map()
  return holder[REGISTRY_KEY]
}

/** Text form of an object with sorted keys, so two tiles with the same arguments get one key. */
function stable(value: unknown): string {
  if (Array.isArray(value))
    return `[${value.map(stable).join(',')}]`
  if (typeof value === 'object' && value !== null) {
    const record = value as Record<string, unknown>
    return `{${Object.keys(record).sort().map(k => `${JSON.stringify(k)}:${stable(record[k])}`).join(',')}}`
  }
  return JSON.stringify(value) ?? 'null'
}

/** A version as text that keeps its type (1 and "1" differ), or null when it is neither a string nor a finite number. */
function tag(value: unknown): string | null {
  if (typeof value === 'string')
    return `s:${value}`
  if (typeof value === 'number' && Number.isFinite(value))
    return `n:${value}`
  return null
}

/** The version of an answer, `false` for "no version", or null when the answer is not a version. */
function versionOf(res: { status: number, data: unknown }): string | false | null {
  if (res.status !== 200 || typeof res.data !== 'object' || res.data === null)
    return null
  const body = res.data as Record<string, unknown>
  if (body.state !== 'version')
    return null
  return body.version === false ? false : tag(body.version)
}

/** The time between two asks now. */
function interval(poller: Poller): number {
  return poller.quick.size > 0 ? Math.max(MIN_POLL_MS, poller.pollMs / 2) : poller.pollMs
}

function stop(poller: Poller) {
  if (poller.timer !== undefined)
    clearTimeout(poller.timer)
  poller.timer = undefined
  poller.generation++
  poller.controller?.abort()
  poller.controller = undefined
}

function schedule(poller: Poller, wait: number) {
  if (poller.closed || poller.unversioned)
    return
  if (poller.timer !== undefined)
    clearTimeout(poller.timer)
  poller.timer = setTimeout(() => {
    poller.timer = undefined
    void ask(poller)
  }, wait)
}

/** Every subscriber reads (or the given ones), each after its own random delay. */
function notifyAll(poller: Poller, includePaused = false, forced = false, targets: Iterable<PollChange> = poller.subscribers) {
  const answeredAt = Date.now()
  for (const notify of [...targets])
    setTimeout(() => {
      if (!poller.closed && poller.subscribers.has(notify) && (includePaused || !poller.paused.has(notify)))
        notify(forced, answeredAt)
    }, Math.random() * (poller.quick.size > 0 ? JITTER_MS / 2 : JITTER_MS))
}

async function ask(poller: Poller) {
  if (poller.closed || !poller.started || poller.unversioned)
    return
  if (poller.timer !== undefined)
    clearTimeout(poller.timer)
  poller.timer = undefined
  poller.controller?.abort()
  const generation = ++poller.generation
  if (!poller.deps.isVisible()) {
    poller.controller = undefined
    poller.resumed = true
    schedule(poller, interval(poller))
    return
  }
  const controller = new AbortController()
  poller.controller = controller
  let deadline: ReturnType<typeof setTimeout> | undefined
  const expired = new Promise<null>((resolve) => {
    deadline = setTimeout(() => {
      controller.abort()
      resolve(null)
    }, ASK_TIMEOUT_MS)
  })
  let answer: { status: number, version: string | false | null, away: boolean } | null = null
  let unreached = false
  try {
    const request = poller.deps.http.get(`${buildReadUrl(poller.url, poller.args)}&version=1`, controller.signal)
      .then(res => ({ status: res.status, version: versionOf(res), away: isServerAway(res) }))
    request.catch(() => {})
    answer = await Promise.race([request, expired])
  }
  catch {
    answer = null
    unreached = !controller.signal.aborted
  }
  clearTimeout(deadline)
  // An ask that was replaced (a show of the page, a leave) is dropped.
  if (poller.closed || generation !== poller.generation)
    return
  poller.controller = undefined
  const version = answer?.version ?? null
  // 404: the page is gone, or a host hides it from this viewer. A read decides what the tile shows, and a good read
  // starts the poll again.
  if (version === false || answer?.status === 403 || answer?.status === 404) {
    poller.failures = 0
    poller.unversioned = true
    poller.gone = answer?.status === 404
    poller.started = false
    poller.baseline = null
    poller.resumed = false
    notifyAll(poller, true, true)
    return
  }
  if (version === null) {
    if (answer?.status === 429) {
      // The read limit refused the ask: the source is fine, the bucket was empty for a moment. Ask again after one
      // interval plus a random part of one more, so the keys of a page spread out. The back-off does not grow, else a
      // short burst of refusals delays a change by up to a minute. The asks never come faster than the normal poll.
      schedule(poller, poller.pollMs + Math.random() * poller.pollMs)
      return
    }
    if (unreached || answer?.away) {
      schedule(poller, Math.min(interval(poller), AWAY_RETRY_MS))
      return
    }
    poller.failures++
    schedule(poller, Math.min(MAX_BACKOFF_MS, poller.pollMs * 2 ** poller.failures))
    return
  }
  poller.failures = 0
  const hadBaseline = poller.baseline !== null
  const changed = hadBaseline && version !== poller.baseline
  const wasHidden = poller.resumed
  poller.baseline = version
  poller.resumed = false
  schedule(poller, interval(poller))
  const everyone = changed || (wasHidden && hadBaseline)
  const targets = [...poller.subscribers].filter((notify) => {
    // A paused subscriber hears nothing now. It catches up when it polls again.
    if (poller.paused.has(notify))
      return false
    const held = poller.held.get(notify)
    return everyone || (held !== undefined && held !== version && poller.called.get(notify) !== version)
  })
  for (const notify of targets)
    poller.called.set(notify, version)
  notifyAll(poller, false, false, targets)
}

function begin(poller: Poller, baseline: string | null) {
  poller.started = true
  poller.baseline = baseline
  if (baseline === null)
    void ask(poller)
  else
    schedule(poller, interval(poller))
}

/**
 * Join the poll of one key. `onChange` is called when the version changed, and when the page shows again after it
 * was hidden. Nothing is asked until a read of the key hands over its baseline with `seed`.
 */
export function acquireVersionPoll(
  source: { url: string, args: Record<string, unknown> },
  pollMs: number,
  deps: PollDeps,
  onChange: PollChange,
  paused = false,
): VersionPollHandle {
  const key = `${source.url}\n${stable(source.args)}`
  const polls = pollsOf()
  let poller = polls.get(key)
  if (!poller) {
    const created: Poller = {
      key,
      url: source.url,
      args: source.args,
      pollMs: Math.max(MIN_POLL_MS, pollMs),
      deps,
      subscribers: new Set(),
      paused: new Set(),
      quick: new Set(),
      held: new Map(),
      called: new Map(),
      started: false,
      baseline: null,
      failures: 0,
      timer: undefined,
      controller: undefined,
      generation: 0,
      resumed: false,
      unversioned: false,
      gone: false,
      closed: false,
      onVisibility: undefined,
    }
    // A page that shows again asks at once, with the wait after failed asks reset. A quick hide and show
    // also makes the catch-up read, because a change may have passed while the page was away.
    created.onVisibility = () => {
      if (created.closed)
        return
      created.resumed = true
      if (!created.started || created.unversioned || !created.deps.isVisible())
        return
      created.failures = 0
      void ask(created)
    }
    const doc = (globalThis as { document?: { addEventListener?: (type: string, fn: () => void) => void } }).document
    doc?.addEventListener?.('visibilitychange', created.onVisibility)
    polls.set(key, created)
    poller = created
  }
  poller.subscribers.add(onChange)
  const joined = poller
  if (paused)
    joined.paused.add(onChange)

  function stopWhenIdle() {
    if (joined.subscribers.size !== joined.paused.size)
      return
    stop(joined)
    joined.started = false
    joined.baseline = null
    joined.failures = 0
    joined.resumed = false
  }

  return {
    leave: () => {
      joined.subscribers.delete(onChange)
      joined.paused.delete(onChange)
      joined.quick.delete(onChange)
      joined.held.delete(onChange)
      joined.called.delete(onChange)
      if (joined.subscribers.size > 0) {
        stopWhenIdle()
        return
      }
      if (joined.closed)
        return
      joined.closed = true
      stop(joined)
      const doc = (globalThis as { document?: { removeEventListener?: (type: string, fn: () => void) => void } }).document
      if (joined.onVisibility)
        doc?.removeEventListener?.('visibilitychange', joined.onVisibility)
      if (polls.get(key) === joined)
        polls.delete(key)
    },
    setPaused: (next) => {
      if (!next) {
        joined.paused.delete(onChange)
      }
      else if (joined.subscribers.has(onChange) && !joined.paused.has(onChange)) {
        joined.paused.add(onChange)
        stopWhenIdle()
      }
    },
    setQuick: (next) => {
      if (next && joined.subscribers.has(onChange))
        joined.quick.add(onChange)
      else
        joined.quick.delete(onChange)
    },
    seed: (value, fresh) => {
      if (joined.closed || joined.paused.has(onChange))
        return
      const baseline = tag(value)
      if (baseline === null)
        joined.held.delete(onChange)
      else
        joined.held.set(onChange, baseline)
      if (fresh && value !== false && (baseline !== null || joined.gone)) {
        joined.unversioned = false
        joined.gone = false
      }
      if (joined.unversioned)
        return
      if (value === false) {
        // The engine says this key has no version (any more): stop asking until the next full read.
        stop(joined)
        joined.unversioned = true
        joined.started = false
        joined.baseline = null
        joined.resumed = false
        return
      }
      if (joined.started)
        return
      begin(joined, baseline)
    },
  }
}

/** The interval of a `version` object of a live settings value, or null. */
export function pollMsOf(value: unknown): number | null {
  if (typeof value !== 'object' || value === null)
    return null
  const ms = (value as Record<string, unknown>).poll_ms
  if (typeof ms !== 'number' || !Number.isFinite(ms) || ms <= 0)
    return null
  return Math.max(MIN_POLL_MS, ms)
}
