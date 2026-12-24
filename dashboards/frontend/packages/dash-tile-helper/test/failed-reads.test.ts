// SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import { LIVE_JOIN_MS, createInputReader } from '../package/reader.ts'
import type { InputReader } from '../package/reader.ts'
import type { DataSource, HttpResponse, ReadTrace, TileHttp } from '../package/types.ts'

// A tile whose reads fail backs off (live contract sections 5.4 item 4, 7, 12.3 and 8). Waits grow
// 1, 2, 4, ... up to 60 s. Only a good read resets them. A change that the tile sees while a retry waits (a signal,
// a reconnect, a version poll) starts nothing and never resets the wait, and a read in flight is never aborted by a
// change. Time is fake, so every time below is exact (in ms since the start of the test).

const URL = '/api/v1/dashboards/pages/p/points/broken'
const SUB = '/api/v1/dashboards/pages/p/points/broken/subscriptions'
const ARGS = { dataset: 'rooms' }
const VERSION = { version: { poll_ms: 3000 } }
const S = 1000
/** The poll tells its tiles about a change after a random time of up to 1 s. The random part is 0 here, and a timer of 0 ms runs 1 ms later. */
const POLL_NOTICE_MS = 1

/** The start times of the reads of a tile whose reads always fail, up to the cap of 60 s: 0, 1, 3, 7, 15, 31, 63, 123, 183 s. */
const THROUGH_THE_CAP = [0, 1 * S, 3 * S, 7 * S, 15 * S, 31 * S, 63 * S, 123 * S, 183 * S]

function source(live: DataSource['live'] = VERSION, refreshMs: number | null = null, topic: string | null = null): DataSource {
  return { url: URL, args: ARGS, refresh_ms: refreshMs, live_topic: topic, live }
}

function failed(code = 'mapping_failed'): HttpResponse {
  return { status: 200, data: { point: 'broken', state: 'failed', error: { code, message: 'The data could not be mapped' } } }
}

function ready(text = 'hello'): HttpResponse {
  return { status: 200, data: { point: 'broken', state: 'ready', data: { text } } }
}

function serverError(): HttpResponse {
  return { status: 500, data: null }
}

function versionOf(v: string | false): HttpResponse {
  return { status: 200, data: { point: 'broken', state: 'version', version: v } }
}

/** What a read gives: a response, or an error that the transport rejects with (no connection, for example). */
type Answer = HttpResponse | Error

/** The answer of a subscribe or a renewal of the subscription of the tile. */
function subscribed(): HttpResponse {
  return { status: 200, data: { point: 'broken', state: 'ready', data: { text: 'hello' }, subscription: 's1', topic: 'dash:sub:tile', renew_ms: 600_000, seq: 0 } }
}

interface Transport {
  http: TileHttp
  /** The fake time of each full read, in ms since the start. */
  reads: number[]
  asks: number[]
  posts: number[]
  puts: number[]
}

/**
 * Full reads and version asks answer at once, each with the fake time of the call in ms since the start. With
 * `subscribing`, the subscribe (POST) and the renewals (PUT) answer well, so only the plain reads of signals can fail.
 */
function transport(read: (n: number) => Answer, version: (ask: number) => HttpResponse = () => versionOf('v1'), subscribing = false): Transport {
  const start = Date.now()
  const t: Transport = { http: undefined as never, reads: [], asks: [], posts: [], puts: [] }
  const now = () => Date.now() - start
  t.http = {
    get: (url) => {
      if (url.endsWith('?pulse=1'))
        return Promise.resolve({ status: 200, data: null })
      if (url.endsWith('&version=1')) {
        t.asks.push(now())
        return Promise.resolve(version(t.asks.length - 1))
      }
      t.reads.push(now())
      const answer = read(t.reads.length - 1)
      return answer instanceof Error ? Promise.reject(answer) : Promise.resolve(answer)
    },
    post: () => {
      t.posts.push(now())
      return subscribing ? Promise.resolve(subscribed()) : Promise.reject(new Error('unused'))
    },
    put: () => {
      t.puts.push(now())
      return subscribing ? Promise.resolve(subscribed()) : Promise.reject(new Error('unused'))
    },
    delete: () => Promise.resolve({ status: 200, data: null }),
  }
  return t
}

/** One full read that waits for the test. */
interface Pending {
  at: number
  aborted: boolean
  resolve: (res: HttpResponse) => void
  reject: (error: Error) => void
}

/** Every full read waits until the test answers it. An aborted read rejects, as a real client does. */
function deferred() {
  const start = Date.now()
  const reads: Pending[] = []
  const http: TileHttp = {
    get: (url, signal) => {
      if (url.endsWith('&version=1'))
        return Promise.resolve(versionOf('v1'))
      return new Promise<HttpResponse>((resolve, reject) => {
        const pending: Pending = { at: Date.now() - start, aborted: false, resolve, reject }
        reads.push(pending)
        signal?.addEventListener('abort', () => {
          pending.aborted = true
          reject(new Error('aborted'))
        })
      })
    },
    post: () => Promise.reject(new Error('unused')),
  }
  return { http, reads, times: () => reads.map(r => r.at) }
}

let readers: InputReader[] = []
let visible = true
let signals: Array<(message: unknown) => void> = []
let listeners = new Map<string, Array<(message: unknown) => void>>()
let traces: ReadTrace[] = []
let states: string[] = []
let page = new EventTarget()

function open(src: DataSource, http: TileHttp): InputReader {
  const reader = createInputReader('main', src, {
    http,
    subscribe: (_topic, callback) => {
      signals.push(callback)
      return () => {}
    },
    listen: (topic, callback) => {
      listeners.set(topic, [...(listeners.get(topic) ?? []), callback])
      return () => {
        listeners.set(topic, (listeners.get(topic) ?? []).filter(c => c !== callback))
      }
    },
    uuid: () => 'tile',
    isVisible: () => visible,
    trace: event => traces.push(event),
  }, state => states.push(state.status))
  readers.push(reader)
  return reader
}

/** What the host sends: a message on a topic of the live source. */
function fire(topic: string, payload: unknown) {
  for (const callback of listeners.get(topic) ?? [])
    callback(payload)
}

let seq = 0
/** A signal on the topic of the subscription of the tile. */
function subscriptionSignal() {
  fire('dash:sub:tile', { v: 1, kind: 'signal', seq: ++seq })
}

const tick = (ms = 0) => vi.advanceTimersByTimeAsync(ms)

beforeEach(() => {
  vi.useFakeTimers()
  vi.spyOn(Math, 'random').mockReturnValue(0)
  readers = []
  visible = true
  signals = []
  listeners = new Map()
  traces = []
  states = []
  seq = 0
  page = new EventTarget()
  vi.stubGlobal('document', page)
})
afterEach(() => {
  for (const reader of readers) reader.dispose()
  vi.restoreAllMocks()
  vi.unstubAllGlobals()
  vi.useRealTimers()
})

describe('failed reads back off', () => {
  it('reads at 0, 1, 3, 7, 15, 31, 63, 123 and 183 s: the waits double up to the cap of 60 s', async () => {
    const t = transport(() => failed())
    open(source(), t.http).start()
    await tick(183 * S)
    expect(t.reads).toEqual(THROUGH_THE_CAP)
    // and the wait stays at the cap
    await tick(60 * S)
    expect(t.reads).toEqual([...THROUGH_THE_CAP, 243 * S])
  })

  it('backs off a failed read with HTTP status 500 the same way', async () => {
    const t = transport(() => serverError())
    open(source(), t.http).start()
    await tick(183 * S)
    expect(t.reads).toEqual(THROUGH_THE_CAP)
  })

  it('tries a read that reaches no server every 2 s: the server restarts, and old data must not stay after it is back', async () => {
    const t = transport(() => new Error('offline'))
    const reader = open(source(), t.http)
    reader.start()
    await tick(9 * S)
    expect(t.reads).toEqual([0, 1 * S, 3 * S, 5 * S, 7 * S, 9 * S])
    expect(reader.state().error?.code).toBe('network_error')
  })

  it('does not read at the pace of the poll when the version differs at every ask', async () => {
    const t = transport(() => failed(), ask => versionOf(`v${ask}`))
    open(source(), t.http).start()
    await tick(183 * S)
    expect(t.asks.length).toBeGreaterThan(50)
    expect(t.reads).toEqual(THROUGH_THE_CAP)
  })

  it('does not reset the wait when the page is hidden and shown again, and the version stays', async () => {
    const t = transport(() => failed())
    open(source(), t.http).start()
    // hide and show at the end of every 2.5 s, up to 60 s
    for (let i = 0; i < 24; i++) {
      await tick(2500)
      visible = false
      page.dispatchEvent(new Event('visibilitychange'))
      visible = true
      page.dispatchEvent(new Event('visibilitychange'))
    }
    expect(t.reads).toEqual([0, 1 * S, 3 * S, 7 * S, 15 * S, 31 * S])
  })

  it('does not read at the pace of signals on the topic', async () => {
    const t = transport(() => failed())
    open(source({}, null, 'dash:broken'), t.http).start()
    for (let i = 0; i < 92; i++) {
      await tick(2 * S)
      for (const signal of signals) signal({})
    }
    expect(t.reads).toEqual(THROUGH_THE_CAP)
  })

  it('does not read at the pace of signals and reconnects of a source that has a subscription', async () => {
    const t = transport(() => serverError(), () => versionOf('v1'), true)
    const reader = open(source({ subscribe: { url: SUB } }), t.http)
    reader.start()
    await tick(0)
    // the subscribe answered well, and the tile listens to its topic and to the reconnect of the WebSocket
    expect(t.posts).toEqual([0])
    expect(listeners.get('dash:sub:tile')?.length).toBe(1)
    expect(listeners.get('@reconnect')?.length).toBe(1)
    expect(reader.state().status).toBe('ready')

    for (let i = 0; i < 93; i++) {
      await tick(2 * S)
      // the host reconnects the WebSocket, and a signal that was lost comes after it
      fire('@reconnect', undefined)
      subscriptionSignal()
    }
    // each reconnect renews at once: the reconnect path ran
    expect(t.puts.length).toBe(93)
    // the first signal (2 s) reads after the join delay. Each failed plain read waits 1, 2, 4, ... s, and no signal ends a wait.
    const first = 2 * S + LIVE_JOIN_MS
    expect(t.reads).toEqual(THROUGH_THE_CAP.map(at => at + first))
  })

  it('does not read every refresh_ms after a failed first read: the wait of its retry decides', async () => {
    const t = transport(() => failed())
    open(source({}, 5000), t.http).start()
    await tick(183 * S)
    expect(t.reads).toEqual(THROUGH_THE_CAP)
  })

  it('grows the wait of the timed refresh with each failure after a good read', async () => {
    const t = transport(n => n === 0 ? ready() : failed())
    const reader = open(source({}, 5000), t.http)
    reader.start()
    await tick(200 * S)
    // good at 0, then failures: waits of 5 s, 10 s, 20 s, 40 s, then the cap of 60 s
    expect(t.reads).toEqual([0, 5 * S, 15 * S, 35 * S, 75 * S, 135 * S, 195 * S])
    expect(reader.state().status).toBe('error')
    expect(reader.state().data).toEqual({ text: 'hello' })
    expect(reader.state().stale).toBe(true)
  })

  it('a good read resets the wait of the timed refresh', async () => {
    let good = false
    const t = transport(n => n === 0 || good ? ready() : failed())
    open(source({}, 5000), t.http).start()
    await tick(16 * S)
    // reads at 0, 5, 15: the next wait is 20 s
    expect(t.reads).toEqual([0, 5 * S, 15 * S])
    good = true
    await tick(20 * S)
    expect(t.reads).toEqual([0, 5 * S, 15 * S, 35 * S])
    // the good read at 35 s: the next one comes after 5 s again
    await tick(5 * S)
    expect(t.reads).toEqual([0, 5 * S, 15 * S, 35 * S, 40 * S])
  })

  it('a good read resets the wait: the next failed read after a change waits 1 s again', async () => {
    let answer: () => Answer = () => failed()
    let current = 'v1'
    const t = transport(() => answer(), () => versionOf(current))
    const reader = open(source(), t.http)
    reader.start()
    await tick(20 * S)
    // reads at 0, 1, 3, 7, 15: the next wait is 16 s
    expect(t.reads).toEqual([0, 1 * S, 3 * S, 7 * S, 15 * S])

    answer = () => ready()
    await tick(16 * S)
    expect(reader.state().status).toBe('ready')
    expect(t.reads.length).toBe(6)

    // a change, and the point breaks again: the first retry comes 1 s after the read of the change, not after 32 s
    answer = () => failed()
    current = 'v2'
    // the ask of 39 s sees the change: the read comes after the join delay, and its retry 1 s later
    await tick(5 * S)
    expect(t.reads.slice(6)).toEqual([39 * S + POLL_NOTICE_MS + LIVE_JOIN_MS, 40 * S + POLL_NOTICE_MS + LIVE_JOIN_MS])
  })

  it('a good read stops the retries', async () => {
    let answer: () => Answer = () => failed()
    const t = transport(() => answer())
    const reader = open(source(), t.http)
    reader.start()
    await tick(10 * S)
    answer = () => ready()
    await tick(10 * S)
    expect(reader.state().status).toBe('ready')
    const count = t.reads.length
    await tick(60 * S)
    expect(t.reads.length).toBe(count)
  })

  it('still reads once when a version ask is denied, also while a retry waits (live contract section 12.3 step 5)', async () => {
    const t = transport(() => failed(), ask => ask >= 3 ? { status: 403, data: { state: 'denied' } } : versionOf('v1'))
    open(source(), t.http).start()
    await tick(30 * S)
    // reads at 0, 1, 3, 7. The ask at 9 s is refused: one read after the join delay (the retry was due at 15 s) ...
    // ... and then the wait that had built up goes on: 16 s after that read, not 1 s
    expect(t.asks).toEqual([0, 3 * S, 6 * S, 9 * S])
    expect(t.reads).toEqual([0, 1 * S, 3 * S, 7 * S, 9 * S + POLL_NOTICE_MS + LIVE_JOIN_MS, 25 * S + POLL_NOTICE_MS + LIVE_JOIN_MS])
  })

  it('still reads when a change comes and no retry waits, and a change after a good read reads at once', async () => {
    let current = 'v1'
    const t = transport(() => ready(), () => versionOf(current))
    open(source(), t.http).start()
    await tick(7 * S)
    expect(t.reads.length).toBe(1)
    current = 'v2'
    await tick(4 * S)
    expect(t.reads.length).toBe(2)
  })
})

describe('a change while a read is out or a retry waits', () => {
  it('is not lost: a viewer reads while a retry waits, a signal comes, the read ends well with old data, and one more read follows', async () => {
    const d = deferred()
    const reader = open(source({}, null, 'dash:broken'), d.http)
    reader.start()
    // reads at 0, 1, 3, 7 fail at once. The retry is then due at 15 s.
    d.reads[0].resolve(serverError())
    await tick(1 * S)
    d.reads[1].resolve(serverError())
    await tick(2 * S)
    d.reads[2].resolve(serverError())
    await tick(4 * S)
    d.reads[3].resolve(serverError())
    await tick(1 * S)
    expect(d.times()).toEqual([0, 1 * S, 3 * S, 7 * S])
    expect(reader.state().status).toBe('error')

    // the viewer refreshes at 8 s: that read waits for the server
    reader.refresh()
    await tick()
    expect(d.times()).toEqual([0, 1 * S, 3 * S, 7 * S, 8 * S])
    // a signal comes at 9 s, while that read is out and the retry waits. It starts nothing.
    await tick(1 * S)
    for (const signal of signals) signal({})
    await tick(2 * S)
    expect(d.times()).toHaveLength(5)
    expect(d.reads[4].aborted).toBe(false)

    // the read that began before the signal ends well at 11 s, with old data
    d.reads[4].resolve(ready('old'))
    await tick()
    expect(reader.state().data).toEqual({ text: 'old' })
    // one more read follows, joined like a signal
    await tick(LIVE_JOIN_MS)
    expect(d.times()).toEqual([0, 1 * S, 3 * S, 7 * S, 8 * S, 11 * S + LIVE_JOIN_MS])
    d.reads[5].resolve(ready('new'))
    await tick()
    expect(reader.state().data).toEqual({ text: 'new' })
    expect(reader.state().status).toBe('ready')
    // the retry that was due at 15 s is gone, and nothing is left to read
    await tick(120 * S)
    expect(d.reads).toHaveLength(6)
  })

  it('does not reset the wait: when the read that began before the signal fails, the retry keeps the grown wait', async () => {
    const d = deferred()
    const reader = open(source({}, null, 'dash:broken'), d.http)
    reader.start()
    d.reads[0].resolve(serverError())
    await tick(1 * S)
    d.reads[1].resolve(serverError())
    await tick(2 * S)
    d.reads[2].resolve(serverError())
    await tick(4 * S)
    d.reads[3].resolve(serverError())
    await tick(1 * S)
    reader.refresh()
    await tick(1 * S)
    for (const signal of signals) signal({})
    await tick(1 * S)
    // the manual read fails at 10 s: the retry is armed with the wait that had built up (16 s), not with 1 s
    d.reads[4].resolve(serverError())
    await tick(15 * S + 900)
    expect(d.times()).toEqual([0, 1 * S, 3 * S, 7 * S, 8 * S])
    await tick(200)
    expect(d.times()).toEqual([0, 1 * S, 3 * S, 7 * S, 8 * S, 26 * S])
    expect(d.reads[4].aborted).toBe(false)
  })

  it('a read that is out is not aborted by a signal, and the signal gives one more read after it ends well', async () => {
    const d = deferred()
    const reader = open(source({}, null, 'dash:broken'), d.http)
    reader.start()
    await tick(500)
    // three signals while the first read is out
    for (let i = 0; i < 3; i++) {
      for (const signal of signals) signal({})
      await tick(500)
    }
    expect(d.times()).toEqual([0])
    expect(d.reads[0].aborted).toBe(false)
    d.reads[0].resolve(ready('old'))
    await tick(LIVE_JOIN_MS)
    // one follow-up read, not three
    expect(d.times()).toEqual([0, 2 * S + LIVE_JOIN_MS])
    d.reads[1].resolve(ready('new'))
    await tick(10 * S)
    expect(d.reads).toHaveLength(2)
    expect(reader.state().data).toEqual({ text: 'new' })
    expect(traces.map(e => e.outcome)).toEqual(['applied', 'applied'])
  })

  it('a change that comes before a read begins is covered by that read: no extra read follows', async () => {
    const d = deferred()
    const reader = open(source({}, null, 'dash:broken'), d.http)
    reader.start()
    d.reads[0].resolve(ready('first'))
    await tick()
    // a signal, and a viewer's refresh before the join delay ends: the new read began after the signal, so it covers it
    for (const signal of signals) signal({})
    await tick(100)
    reader.refresh()
    await tick()
    expect(d.reads).toHaveLength(2)
    d.reads[1].resolve(ready('second'))
    await tick(10 * S)
    expect(d.reads).toHaveLength(2)
    expect(reader.state().data).toEqual({ text: 'second' })
  })

  it('a viewer refresh still replaces a read that is out, and the late answer of the old read is dropped', async () => {
    const d = deferred()
    const reader = open(source({}, null, null), d.http)
    reader.start()
    await tick()
    reader.refresh()
    await tick()
    expect(d.reads).toHaveLength(2)
    expect(d.reads[0].aborted).toBe(true)
    d.reads[1].resolve(ready('new'))
    await tick()
    d.reads[0].resolve(ready('old'))
    await tick()
    expect(reader.state().data).toEqual({ text: 'new' })
    expect(traces.map(e => e.outcome).sort()).toEqual(['applied', 'superseded'])
  })

  it('a slow read that a retry started is not aborted by signals, so the wait of the failures goes on', async () => {
    // Every read takes 3 s and then fails. A signal comes every 2 s.
    const reads: number[] = []
    let aborted = 0
    const start = Date.now()
    const http: TileHttp = {
      get: (url, signal) => {
        if (url.endsWith('&version=1'))
          return Promise.resolve(versionOf('v1'))
        reads.push(Date.now() - start)
        return new Promise<HttpResponse>((resolve, reject) => {
          const timer = setTimeout(() => resolve(serverError()), 3 * S)
          signal?.addEventListener('abort', () => {
            aborted++
            clearTimeout(timer)
            reject(new Error('aborted'))
          })
        })
      },
      post: () => Promise.reject(new Error('unused')),
    }
    open(source({}, null, 'dash:broken'), http).start()
    for (let i = 0; i < 45; i++) {
      await tick(2 * S)
      for (const signal of signals) signal({})
    }
    expect(aborted).toBe(0)
    // a read ends 3 s after it starts, and the next one starts 1, 2, 4, 8, 16 and 32 s after that
    expect(reads).toEqual([0, 4 * S, 9 * S, 16 * S, 27 * S, 46 * S, 81 * S])
  })

  it('a version change while a retry started read is out does not abort it either', async () => {
    const d = deferred()
    let current = 'v1'
    const http: TileHttp = {
      ...d.http,
      get: (url, signal) => url.endsWith('&version=1') ? Promise.resolve(versionOf(current)) : d.http.get(url, signal),
    }
    const reader = open(source(), http)
    reader.start()
    await tick()
    // a failed envelope has the settings of the point, so the version poll starts with its baseline
    d.reads[0].resolve(failed())
    // the retry reads at 1 s, and the read waits for the server while the version changes at the ask of 3 s
    await tick(1 * S)
    expect(d.times()).toEqual([0, 1 * S])
    current = 'v2'
    await tick(5 * S)
    expect(d.times()).toEqual([0, 1 * S])
    expect(d.reads[1].aborted).toBe(false)
    d.reads[1].resolve(ready('old'))
    await tick(LIVE_JOIN_MS)
    expect(d.times()).toEqual([0, 1 * S, 6 * S + LIVE_JOIN_MS])
    d.reads[2].resolve(ready('new'))
    await tick()
    expect(reader.state().data).toEqual({ text: 'new' })
  })

  it('a forced change before the deadline of the retry gives exactly one read, and keeps the wait', async () => {
    let denied = false
    const t = transport(() => failed(), () => denied ? { status: 403, data: { state: 'denied' } } : versionOf('v1'))
    open(source(), t.http).start()
    await tick(8 * S)
    expect(t.reads).toEqual([0, 1 * S, 3 * S, 7 * S])
    denied = true
    // the ask of 9 s is refused. The retry is due at 15 s, and the forced read is one read that replaces it.
    await tick(14 * S)
    expect(t.reads).toEqual([0, 1 * S, 3 * S, 7 * S, 9 * S + POLL_NOTICE_MS + LIVE_JOIN_MS])
    // the wait is the one that had built up: 16 s after the forced read, so the next read is at 25.25 s
    await tick(3 * S + POLL_NOTICE_MS + LIVE_JOIN_MS - 1)
    expect(t.reads).toHaveLength(5)
    await tick(1)
    expect(t.reads).toHaveLength(6)
    expect(t.reads[5]).toBe(25 * S + POLL_NOTICE_MS + LIVE_JOIN_MS)
  })

  it('a forced change while a read is out does not abort it and gives one more read after it ends well', async () => {
    const d = deferred()
    let denied = false
    const http: TileHttp = {
      ...d.http,
      get: (url, signal) => url.endsWith('&version=1')
        ? Promise.resolve(denied ? { status: 403, data: { state: 'denied' } } : versionOf('v1'))
        : d.http.get(url, signal),
    }
    const reader = open(source(), http)
    reader.start()
    await tick()
    // the first read ends, and the poll asks for its baseline at once
    d.reads[0].resolve(ready('old'))
    await tick()
    reader.refresh()
    await tick()
    expect(d.times()).toEqual([0, 0])
    expect(d.reads[0].aborted).toBe(false)
    denied = true
    // the ask of 3 s is refused: the poll forces a read while the viewer's read is out
    await tick(4 * S)
    expect(d.times()).toEqual([0, 0])
    expect(d.reads[1].aborted).toBe(false)
    d.reads[1].resolve(ready('older'))
    await tick(LIVE_JOIN_MS)
    expect(d.times()).toEqual([0, 0, 4 * S + LIVE_JOIN_MS])
    d.reads[2].resolve(ready('new'))
    await tick()
    expect(reader.state().data).toEqual({ text: 'new' })
  })
  it('a renewal that began before a public signal and replaces a viewer read does not use the signal up: one more read follows', async () => {
    // A tile with a public signal topic and a subscription. The order: a viewer read is out, a renewal starts, the signal
    // comes, the renewal ends well with data from before the signal and replaces the viewer read.
    const reads: Pending[] = []
    const renewals: Array<{ resolve: (res: HttpResponse) => void }> = []
    const start = Date.now()
    const renewed = (text: string): HttpResponse => ({ status: 200, data: { point: 'broken', state: 'ready', data: { text }, subscription: 's1', topic: 'dash:sub:tile', renew_ms: 600_000, seq: 0 } })
    const http: TileHttp = {
      get: (url, signal) => {
        if (url.endsWith('&version=1'))
          return Promise.resolve(versionOf('v1'))
        return new Promise<HttpResponse>((resolve, reject) => {
          const pending: Pending = { at: Date.now() - start, aborted: false, resolve, reject }
          reads.push(pending)
          signal?.addEventListener('abort', () => {
            pending.aborted = true
            reject(new Error('aborted'))
          })
        })
      },
      post: () => Promise.resolve(renewed('first')),
      put: () => new Promise<HttpResponse>(resolve => renewals.push({ resolve })),
      delete: () => Promise.resolve({ status: 200, data: null }),
    }
    const reader = open(source({ subscribe: { url: SUB } }, null, 'dash:broken'), http)
    reader.start()
    await tick()
    expect(reader.state().data).toEqual({ text: 'first' })
    expect(signals).toHaveLength(1)

    reader.refresh()
    await tick()
    expect(reads).toHaveLength(1)
    fire('@reconnect', undefined)
    await tick()
    expect(renewals).toHaveLength(1)
    // the public signal: the viewer read is out, so it starts nothing
    await tick(1 * S)
    signals[0]({})
    await tick(LIVE_JOIN_MS)
    expect(reads).toHaveLength(1)
    // the renewal ends with data from before the signal. It replaces the viewer read.
    renewals[0].resolve(renewed('old'))
    await tick()
    expect(reads[0].aborted).toBe(true)
    expect(reader.state().data).toEqual({ text: 'old' })
    // one more read follows, joined like a signal
    await tick(LIVE_JOIN_MS)
    expect(reads).toHaveLength(2)
    expect(reads[1].at).toBe(1 * S + 2 * LIVE_JOIN_MS)
    reads[1].resolve(ready('new'))
    await tick(10 * S)
    expect(reader.state().data).toEqual({ text: 'new' })
    expect(reads).toHaveLength(2)
  })

  it('a forced change that the poll heard before a read started is covered by that read, also after a random delay', async () => {
    // The retry is due at 15 s. The ask of 12 s answers 403 at 14.8 s, and the call reaches the tile 0.3 s later.
    vi.spyOn(Math, 'random').mockReturnValue(0.3)
    const t = transport(() => failed(), () => versionOf('v1'))
    const http: TileHttp = {
      ...t.http,
      get: (url, signal) => {
        if (url.endsWith('&version=1')) {
          t.asks.push(Date.now())
          if (t.asks.length < 5)
            return Promise.resolve(versionOf('v1'))
          return new Promise<HttpResponse>(resolve => setTimeout(() => resolve({ status: 403, data: { state: 'denied' } }), 2800))
        }
        return t.http.get(url, signal)
      },
    }
    open(source(), http).start()
    await tick(20 * S)
    // reads at 0, 1, 3, 7 and 15 s. The call at 15.1 s (14.8 s plus the delay) is covered by the read of 15 s.
    expect(t.reads).toEqual([0, 1 * S, 3 * S, 7 * S, 15 * S])
    // the wait goes on as it had built up: 16 s after the read of 15 s
    await tick(11 * S)
    expect(t.reads).toEqual([0, 1 * S, 3 * S, 7 * S, 15 * S, 31 * S])
  })
})

describe('a renewal that the server cannot check in time', () => {
  const busy: HttpResponse = { status: 503, data: { error: { code: 'live_unavailable', message: 'Live updates are not available' } } }

  /** A tile with a subscription: the test answers the plain reads, and `renewal` gives the answers of the renewals. */
  function tile(renewal: (n: number) => HttpResponse, live: DataSource['live'] = { subscribe: { url: SUB } }) {
    const d = deferred()
    let puts = 0
    const http = {
      ...d.http,
      post: () => Promise.resolve(subscribed()),
      put: () => Promise.resolve(renewal(puts++)),
      delete: () => Promise.resolve({ status: 200, data: null }),
    } as TileHttp
    const reader = open(source(live), http)
    reader.start()
    return { reads: d.reads, puts: () => puts }
  }

  it('goes back to the state before it: ready data stays ready', async () => {
    const t = tile(() => busy)
    await tick()
    fire('@reconnect', {})
    await tick()
    expect(t.puts()).toBe(1)
    expect(states.slice(-2)).toEqual(['refreshing', 'ready'])
  })

  it('goes back to the error of a failed renewal', async () => {
    const t = tile(n => n === 0 ? serverError() : busy)
    await tick()
    fire('@reconnect', {})
    await tick(1000)
    expect(t.puts()).toBe(2)
    expect(states.slice(-3)).toEqual(['error', 'refreshing', 'error'])
  })

  it('does not make the denial of a read that is out look old', async () => {
    const t = tile(() => busy)
    await tick()
    subscriptionSignal()
    await tick(LIVE_JOIN_MS)
    expect(t.reads).toHaveLength(1)
    fire('@reconnect', {})
    await tick()
    expect(t.puts()).toBe(1)
    t.reads[0].resolve({ status: 403, data: { state: 'denied', error: { code: 'denied', message: 'No' } } })
    await tick()
    expect(states.at(-1)).toBe('denied')
  })
})
