// SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import { parseTileAttributes } from '../package/attrs.ts'
import { createTileController } from '../package/controller.ts'
import { createInputReader } from '../package/reader.ts'
import { acquireVersionPoll } from '../package/version-poll.ts'
import type { DataSource, HttpResponse, InputState, RenderStateDetail } from '../package/types.ts'

// How a tile stays current, and recovers, when its live channel is slow, refused, silent or hidden. The real input
// reader, live source and version poll run against a fake network: a request waits until the test answers it, or
// `auto` answers it. Time is fake.

const POINT = '/api/v1/dashboards/pages/p/points/rooms'
const SUBSCRIBE = `${POINT}/subscriptions`
const TOPIC = 'dash:sub:tile'
const LIVE = { subscribe: { url: SUBSCRIBE }, version: { poll_ms: 3000, value: 'v1' } }

interface Call {
  method: 'GET' | 'POST' | 'PUT' | 'DELETE'
  url: string
  body: unknown
  answer: (res: HttpResponse) => Promise<void>
}

let shows: Array<() => void> = []
/** Every tile of a test. They share the polls of the page, so a failed test must not leave one open for the next. */
const open: Array<{ dispose: () => void }> = []
const tick = (ms = 0) => vi.advanceTimersByTimeAsync(ms)
const isPulse = (call: Call) => call.method === 'GET' && call.url.endsWith('?pulse=1')
const isAsk = (call: Call) => call.method === 'GET' && call.url.endsWith('&version=1')

function result(value: unknown, extra: Record<string, unknown> = {}): HttpResponse {
  return { status: 200, data: { point: 'rooms', state: 'ready', data: { value }, live: LIVE, ...extra } }
}
function registered(value: unknown, extra: Record<string, unknown> = {}): HttpResponse {
  return result(value, { subscription: 's1', topic: TOPIC, renew_ms: 30_000, seq: 0, ...extra })
}
const version = (v: string): HttpResponse => ({ status: 200, data: { point: 'rooms', state: 'version', version: v } })

function tile(source: Partial<DataSource> = {}, auto: (call: Call) => HttpResponse | null | undefined = () => null) {
  const calls: Call[] = []
  const handlers = new Map<string, Array<(payload: unknown) => void>>()
  const states: InputState[] = []
  const page = { visible: true }
  function request(method: Call['method'], url: string, body?: unknown, signal?: AbortSignal) {
    return new Promise<HttpResponse>((resolve, reject) => {
      const call: Call = {
        method,
        url,
        body,
        answer: async (res) => {
          resolve(res)
          await tick()
        },
      }
      calls.push(call)
      signal?.addEventListener('abort', () => reject(new Error('aborted')))
      const now = auto(call)
      if (now)
        resolve(now)
    })
  }
  function listen(topic: string, handler: (payload: unknown) => void) {
    handlers.set(topic, [...(handlers.get(topic) ?? []), handler])
    return () => {
      handlers.set(topic, (handlers.get(topic) ?? []).filter(h => h !== handler))
    }
  }
  const reader = createInputReader('main', { url: POINT, args: {}, refresh_ms: null, live_topic: null, ...source }, {
    http: {
      get: (url, signal) => request('GET', url, undefined, signal),
      post: (url, body, signal) => request('POST', url, body, signal),
      put: (url, body, signal) => request('PUT', url, body, signal),
      delete: (url, signal) => request('DELETE', url, undefined, signal),
    },
    listen,
    subscribe: (topic, callback) => listen(topic, () => callback()),
    uuid: () => 'tile',
    isVisible: () => page.visible,
  }, state => states.push(state))
  open.push(reader)
  return {
    reader,
    calls,
    states,
    of: (method: Call['method']) => calls.filter(c => c.method === method && !isAsk(c) && !isPulse(c)),
    asks: () => calls.filter(isAsk),
    pulses: () => calls.filter(isPulse),
    fire(topic: string, payload?: unknown) {
      for (const handler of handlers.get(topic) ?? [])
        handler(payload)
    },
    signal(seq: number) {
      this.fire(TOPIC, { v: 1, kind: 'signal', seq })
    },
    /** The message that proves that the socket delivers (live contract section 5.3). */
    alive() {
      this.fire(TOPIC, { v: 1, kind: 'alive' })
    },
    show(visible: boolean) {
      page.visible = visible
      for (const fn of [...shows])
        fn()
    },
    value: () => (reader.state().data as { value?: unknown } | null)?.value,
  }
}

beforeEach(() => {
  vi.useFakeTimers()
  vi.spyOn(Math, 'random').mockReturnValue(0)
  shows = []
  ;(globalThis as Record<string, unknown>).document = {
    addEventListener: (_type: string, fn: () => void) => { shows.push(fn) },
    removeEventListener: (_type: string, fn: () => void) => { shows = shows.filter(s => s !== fn) },
  }
})
afterEach(() => {
  for (const reader of open.splice(0))
    reader.dispose()
  delete (globalThis as Record<string, unknown>).document
  vi.restoreAllMocks()
  vi.useRealTimers()
})

describe('signals that go on during slow reads', () => {
  it('shows each slow result while signals continue, so the data on screen is never far behind', async () => {
    const t = tile({ live: LIVE })
    t.reader.start()
    await t.of('POST')[0].answer(registered(0))
    t.alive()
    // a row changes every 2 s, and each read takes 2.5 s and gives the value at its start
    const answered = new Set<Call>()
    let stored = 0
    let worst = 0
    for (let now = 0; now < 24_000; now += 250) {
      if (now % 2000 === 0)
        t.signal(++stored)
      const read = t.of('GET').find(c => !answered.has(c))
      if (read) {
        answered.add(read)
        const value = stored
        setTimeout(() => void read.answer(result(value)), 2500)
      }
      await tick(250)
      if (now >= 6000)
        worst = Math.max(worst, stored - Number(t.value()))
    }
    expect(Number(t.value())).toBeGreaterThanOrEqual(10)
    expect(worst).toBeLessThanOrEqual(3)
    // the signals end: one more read brings the last value, and nothing follows it
    await tick(3000)
    const last = t.of('GET').find(c => !answered.has(c))
    await last?.answer(result(stored))
    expect(t.value()).toBe(stored)
    const reads = t.of('GET').length
    await tick(10_000)
    expect(t.of('GET')).toHaveLength(reads)
  })
})

describe('a tile that joins a version poll with other data than the poll', () => {
  it('reads once more when its data is older than the version of the poll, and then stays quiet', async () => {
    const auto = (call: Call) => isAsk(call) ? version('v1') : null
    const fast = tile({ live: { version: { poll_ms: 3000 } } }, auto)
    const slow = tile({ live: { version: { poll_ms: 3000 } } }, auto)
    fast.reader.start()
    slow.reader.start()
    const live = (value: string) => ({ live: { version: { poll_ms: 3000, value } } })
    await fast.of('GET')[0].answer(result('new', live('v1')))
    // this read began before the change, and it ends after the poll started with the newer version
    await slow.of('GET')[0].answer(result('old', live('v0')))
    await tick(3000 + 1300)
    expect(slow.of('GET')).toHaveLength(2)
    await slow.of('GET')[1].answer(result('new', live('v1')))
    expect(slow.value()).toBe('new')
    await tick(30_000)
    expect([fast.of('GET').length, slow.of('GET').length]).toEqual([1, 2])
  })

  it('does not read again and again when the version of a read never equals the version of the poll', async () => {
    const t = tile({ live: { version: { poll_ms: 3000 } } }, call => isAsk(call)
      ? version('41')
      : result('x', { live: { version: { poll_ms: 3000, value: 'v41' } } }))
    t.reader.start()
    await tick(60_000)
    expect(t.of('GET')).toHaveLength(2)
  })

  it('catches up a tile that was paused while the version changed', async () => {
    let current = 'v1'
    const http = { get: () => Promise.resolve(version(current)) }
    const source = { url: POINT, args: { paused: true } }
    const heard: string[] = []
    const polling = acquireVersionPoll(source, 3000, { http, isVisible: () => true }, () => heard.push('polling'))
    const paused = acquireVersionPoll(source, 3000, { http, isVisible: () => true }, () => heard.push('paused'), true)
    polling.seed('v1')
    current = 'v2'
    await tick(3100)
    expect(heard).toEqual(['polling'])
    polling.seed('v2')
    // its subscription ends, and its data is still of v1
    paused.setPaused(false)
    paused.seed('v1', true)
    await tick(9000)
    expect(heard).toEqual(['polling', 'paused'])
    polling.leave()
    paused.leave()
  })
})

describe('a page that turned the stream off for a tile', () => {
  const sources = (live: Record<string, unknown>) =>
    parseTileAttributes({ 'data-sources': { main: { url: POINT, args: {}, live } } }).dataSources.main

  it('says so in each plain read, so the settings of the answer keep the choice', async () => {
    const t = tile(sources({ stream: false, version: { poll_ms: 3000 } }))
    t.reader.start()
    expect(t.of('GET')[0].url).toContain('&stream=0')
    await t.of('GET')[0].answer(result(1, { live: { version: { poll_ms: 3000, value: 'v1' } } }))
    t.reader.refresh()
    expect(t.of('GET')[1].url).toContain('&stream=0')
  })

  it('says so in the read that a signal starts', async () => {
    const t = tile(sources({ stream: false, subscribe: { url: `${SUBSCRIBE}?stream=0` } }))
    t.reader.start()
    await t.of('POST')[0].answer(registered(1, { live: { subscribe: { url: `${SUBSCRIBE}?stream=0` } } }))
    t.signal(1)
    await tick(1000)
    expect(t.of('GET')[0].url).toContain('&stream=0')
  })

  it('sends nothing more for a tile that takes the stream', () => {
    const t = tile(sources({ version: { poll_ms: 3000 } }))
    t.reader.start()
    expect(t.of('GET')[0].url).not.toContain('stream')
  })
})

describe('a helper of version 0.0.10 on the same page', () => {
  const OLD = Symbol.for('kickside.dashboards.version-polls')
  const holder = globalThis as unknown as Record<symbol, Map<string, unknown> | undefined>
  const source = { live: { version: { poll_ms: 3000 } } }
  afterEach(() => {
    Reflect.deleteProperty(holder, OLD)
  })

  it('loaded first: its poll of the same key does not break the tile', async () => {
    // The entry that 0.0.10 keeps for a key: it has no `paused` set.
    const entry = {
      key: `${POINT}\n{}`, url: POINT, args: {}, pollMs: 3000, deps: {}, subscribers: new Set([() => {}]), started: true,
      baseline: 's:v1', failures: 0, timer: undefined, controller: undefined, generation: 1, resumed: false, unversioned: false,
      closed: false, onVisibility: undefined,
    }
    holder[OLD] = new Map([[entry.key, entry]])
    let current = 'v1'
    const t = tile(source, call => isAsk(call) ? version(current) : result(current, { live: { version: { poll_ms: 3000, value: current } } }))
    expect(() => t.reader.start()).not.toThrow()
    await tick(100)
    current = 'v2'
    await tick(4500)
    expect(t.value()).toBe('v2')
    t.reader.dispose()
    expect(entry.subscribers.size).toBe(1)
    expect(holder[OLD]?.get(entry.key)).toBe(entry)
  })

  it('loaded second: it finds no entry of this version in its map', async () => {
    const t = tile(source, call => isAsk(call) ? version('v1') : result(1))
    t.reader.start()
    await tick(100)
    expect(holder[OLD]?.size ?? 0).toBe(0)
  })
})

describe('a registration that the server refuses', () => {
  /** What the subscribe endpoint answers at the limit of subscriptions of one viewer (src/live/api.lua). */
  const FULL: HttpResponse = { status: 429, data: { error: { code: 'rate_limited', message: 'Too many subscriptions' } } }

  /** The first read gives data and the subscribe URL, and then each registration is refused. */
  async function refused(t: ReturnType<typeof tile>) {
    t.reader.start()
    await t.of('GET')[0].answer(result('good'))
    await t.of('POST')[0].answer(FULL)
  }

  it('changes nothing on a tile with good data, and the version poll goes on', async () => {
    const t = tile({}, call => isAsk(call) ? version('v1') : null)
    await refused(t)
    expect(t.reader.state()).toMatchObject({ status: 'ready', stale: false, error: null, data: { value: 'good' } })
    expect(t.states.some(s => s.stale || s.status === 'error')).toBe(false)
    await tick(3000)
    expect(t.asks().length).toBeGreaterThan(0)
    expect(t.of('GET')).toHaveLength(1)
  })

  it('does not stop a read that is out: its result shows', async () => {
    const t = tile({}, call => isAsk(call) ? version('v1') : null)
    await refused(t)
    t.reader.refresh()
    await tick(1000)
    // the next registration goes out and is refused while the read of the viewer still runs
    await t.of('POST')[1].answer(FULL)
    await t.of('GET')[1].answer(result('newer'))
    expect(t.reader.state()).toMatchObject({ status: 'ready', stale: false, data: { value: 'newer' } })
  })

  it('gives a tile with no data its first data by a plain read', async () => {
    const t = tile({ live: LIVE }, call => isAsk(call) ? version('v1') : null)
    t.reader.start()
    await t.of('POST')[0].answer(FULL)
    expect(t.of('GET')).toHaveLength(1)
    await t.of('GET')[0].answer(result('first'))
    expect(t.reader.state()).toMatchObject({ status: 'ready', error: null, data: { value: 'first' } })
  })

  it('reads at the pace of the registrations when nothing else keeps the tile current', async () => {
    const only = { subscribe: { url: SUBSCRIBE } }
    const t = tile({}, call => call.method === 'POST' ? FULL : result('x', { live: only }))
    t.reader.start()
    await tick(91_000)
    expect(t.of('POST').length).toBeGreaterThanOrEqual(6)
    expect(t.of('GET').length).toBeGreaterThanOrEqual(6)
    expect(t.of('GET').length).toBeLessThanOrEqual(t.of('POST').length + 1)
    expect(t.states.some(s => s.status === 'error')).toBe(false)
  })

  it('keeps the time of the next try across reconnects of the WebSocket', async () => {
    const t = tile({}, call => isAsk(call) ? version('v1') : null)
    await refused(t)
    await tick(1000)
    await t.of('POST')[1].answer(FULL)
    for (let i = 0; i < 4; i++) {
      await tick(400)
      t.fire('@reconnect')
    }
    expect(t.of('POST')).toHaveLength(2)
    await tick(400)
    expect(t.of('POST')).toHaveLength(3)
  })
})

describe('a renewal answer that comes after a newer read', () => {
  async function renewing(t: ReturnType<typeof tile>) {
    t.reader.start()
    await t.of('POST')[0].answer(registered('a'))
    t.alive()
    await tick(30_000)
    expect(t.of('PUT')).toHaveLength(1)
    // a viewer reads again while the renewal is out, and that newer read ends first
    t.reader.refresh()
    await t.of('GET')[0].answer(result('newer'))
  }

  it.each([
    ['404', { status: 404, data: { error: { code: 'not_found', message: 'Unknown subscription' } } }],
    ['an answer with no subscription', result('late')],
  ])('still ends the subscription: %s', async (_name, answer) => {
    const t = tile({ live: LIVE }, call => isAsk(call) ? version('v1') : null)
    await renewing(t)
    await t.of('PUT')[0].answer(answer)
    expect(t.value()).toBe('newer')
    expect(t.reader.state().status).toBe('ready')
    // the tile subscribes again at once, not at the next renewal
    expect(t.of('POST')).toHaveLength(2)
  })
})

describe('a socket that delivers nothing', () => {
  it('keeps the version poll while a registered subscription is silent, and a change shows at the next poll', async () => {
    let current = 'v1'
    const t = tile({ live: LIVE }, (call) => {
      if (isAsk(call))
        return version(current)
      return call.method === 'GET' ? result(current, { live: { ...LIVE, version: { poll_ms: 3000, value: current } } }) : null
    })
    t.reader.start()
    await t.of('POST')[0].answer(registered('v1'))
    await tick(10_000)
    current = 'v2'
    await tick(3000 + 1300)
    expect(t.value()).toBe('v2')
    expect(t.of('PUT')).toHaveLength(0)
  })

  it('asks the server to prove the socket, and pauses the poll once a message arrives', async () => {
    const t = tile({ live: LIVE }, call => isAsk(call) ? version('v1') : null)
    t.reader.start()
    expect(t.of('POST')[0].body).toMatchObject({ alive: true })
    await t.of('POST')[0].answer(registered('a'))
    t.alive()
    await tick(29_000)
    expect(t.asks()).toHaveLength(0)
  })

  it('does not take a message of another protocol version as proof, because the tile cannot read it', async () => {
    const t = tile({ live: LIVE }, call => isAsk(call) ? version('v1') : null)
    t.reader.start()
    await t.of('POST')[0].answer(registered('a'))
    t.fire(TOPIC, { v: 2, kind: 'signal', seq: 1 })
    await tick(7000)
    // A silent subscription: the poll asks every 1.5 s in place of 3 s.
    expect(t.asks()).toHaveLength(4)
  })

  it('starts the poll again when a renewal is answered and no message proves the socket', async () => {
    const t = tile({ live: LIVE }, call => isAsk(call) ? version('v1') : null)
    t.reader.start()
    await t.of('POST')[0].answer(registered('a'))
    t.alive()
    await tick(30_000)
    expect(t.of('PUT')[0].body).toMatchObject({ alive: true })
    await t.of('PUT')[0].answer(registered('a'))
    await tick(6000)
    expect(t.asks().length).toBeGreaterThan(0)
    // the socket works again: the next message pauses the poll
    t.alive()
    const asks = t.asks().length
    await tick(15_000)
    expect(t.asks()).toHaveLength(asks)
  })
})

describe('a hidden tab, and tabs that get one signal together', () => {
  it('a hidden tile with a subscription remembers its signals and reads once when the page shows', async () => {
    const t = tile({ live: LIVE }, call => call.method === 'GET' ? result('read') : null)
    t.reader.start()
    await t.of('POST')[0].answer(registered('a'))
    t.alive()
    t.show(false)
    for (let seq = 1; seq <= 5; seq++) {
      t.signal(seq)
      await tick(2000)
    }
    expect(t.of('GET')).toHaveLength(0)
    t.show(true)
    await tick(1000)
    expect(t.of('GET')).toHaveLength(1)
    // a page that shows again with no signal in between reads nothing
    t.show(false)
    t.show(true)
    await tick(1000)
    expect(t.of('GET')).toHaveLength(1)
  })

  it('remembers a signal that comes while a renewal of the hidden page runs, also when an earlier signal waits', async () => {
    const t = tile({ live: LIVE }, call => call.method === 'GET' ? result('read') : null)
    t.reader.start()
    await t.of('POST')[0].answer(registered('a'))
    t.alive()
    t.show(false)
    t.signal(1)
    await tick(30_000)
    expect(t.of('PUT')).toHaveLength(1)
    // the renewal began after the first signal and before the second one
    t.signal(2)
    await tick(1000)
    await t.of('PUT')[0].answer(registered('b', { seq: 1 }))
    t.show(true)
    await tick(1000)
    expect(t.of('GET')).toHaveLength(1)
  })

  it('reads nothing at the show when a renewal began after the last signal', async () => {
    const t = tile({ live: LIVE }, call => call.method === 'GET' ? result('read') : null)
    t.reader.start()
    await t.of('POST')[0].answer(registered('a'))
    t.alive()
    t.show(false)
    t.signal(1)
    await tick(30_000)
    await t.of('PUT')[0].answer(registered('b', { seq: 1 }))
    t.show(true)
    await tick(1000)
    expect(t.of('GET')).toHaveLength(0)
  })

  it('a hidden tile with a signal topic does the same', async () => {
    const t = tile({ live_topic: 'dash:rooms:changed' }, call => call.method === 'GET' ? { status: 200, data: { state: 'ready', data: { value: 1 } } } : null)
    t.reader.start()
    await tick()
    t.show(false)
    for (let i = 0; i < 5; i++) {
      t.fire('dash:rooms:changed')
      await tick(2000)
    }
    expect(t.of('GET')).toHaveLength(1)
    t.show(true)
    await tick(1000)
    expect(t.of('GET')).toHaveLength(2)
  })

  it.each(['subscription', 'topic'])('spreads the reads of one signal over at most half a second after the join (%s)', async (way) => {
    const started: number[] = []
    for (const random of [0, 0.5, 0.99]) {
      vi.mocked(Math.random).mockReturnValue(random)
      const t = way === 'topic' ? tile({ live_topic: 'dash:rooms:changed' }) : tile({ live: LIVE })
      t.reader.start()
      if (way === 'topic') {
        await t.of('GET')[0].answer({ status: 200, data: { state: 'ready', data: { value: 1 } } })
        t.fire('dash:rooms:changed')
      }
      else {
        await t.of('POST')[0].answer(registered('a'))
        t.alive()
        t.signal(1)
      }
      const before = t.of('GET').length
      let waited = 0
      while (t.of('GET').length === before && waited < 2000) {
        await tick(10)
        waited += 10
      }
      started.push(waited)
    }
    expect(started[0]).toBe(250)
    expect(started[1]).toBe(500)
    expect(started[2]).toBeGreaterThan(700)
    expect(started[2]).toBeLessThanOrEqual(750)
  })
})

describe('the data time of a stream', () => {
  it('follows each message, and does not stay at the time of the first read', async () => {
    const live = { subscribe: { url: SUBSCRIBE } }
    const t = tile({ live })
    t.reader.start()
    await t.of('POST')[0].answer(registered(1, { live, computed_at: '2026-12-15T10:00:00Z', data_as_of: '2026-12-15T09:00:00Z', data_as_of_basis: 'source' }))
    expect(t.reader.state()).toMatchObject({ dataAsOf: '2026-12-15T09:00:00Z', dataAsOfBasis: 'source' })
    await tick(1000)
    t.fire(TOPIC, { v: 1, kind: 'stream', seq: 1, mode: 'replace', sent_at: '2026-12-15T10:05:00Z', data: { value: 2 } })
    await tick()
    expect(t.value()).toBe(2)
    expect(t.reader.state()).toMatchObject({ computedAt: '2026-12-15T10:05:00Z', dataAsOf: '2026-12-15T10:05:00Z', dataAsOfBasis: 'fetched' })
  })
})

describe('a version ask that the engine answers with 404', () => {
  const missing = (): HttpResponse => ({ status: 404, data: { error: { code: 'not_found', message: 'Unknown page or data point' } } })
  const polled = (value: string) => ({ live: { version: { poll_ms: 3000, value } } })

  it('reads at once, so a page that the viewer may no longer see does not show its old data as good', async () => {
    let gone = false
    const t = tile({ live: { version: { poll_ms: 3000 } } }, (call) => {
      if (gone)
        return missing()
      return isAsk(call) ? version('v1') : result('old', polled('v1'))
    })
    t.reader.start()
    await tick(3100)
    expect(t.reader.state().status).toBe('ready')
    gone = true
    await tick(3000 + 1300)
    expect(t.reader.state()).toMatchObject({ status: 'error', stale: true, error: { code: 'not_found' } })
  })

  it('recovers by itself when the page is there again, as after a restart of the server', async () => {
    let gone = false
    let current = 'v1'
    const t = tile({ live: { version: { poll_ms: 3000 } } }, (call) => {
      if (gone)
        return missing()
      return isAsk(call) ? version(current) : result(current, polled(current))
    })
    t.reader.start()
    await tick(3100)
    gone = true
    await tick(5000)
    gone = false
    current = 'v2'
    await tick(5000)
    expect(t.reader.state()).toMatchObject({ status: 'ready', stale: false })
    expect(t.value()).toBe('v2')
    // the poll goes on too
    current = 'v3'
    await tick(5000)
    expect(t.value()).toBe('v3')
  })
})

describe('a version ask with 404, and then a good read that brings no version', () => {
  it('starts the poll again, so the next change shows', async () => {
    let mode: 'good' | 'gone' | 'slow' = 'good'
    let current = 'v1'
    const t = tile({ live: { version: { poll_ms: 3000 } } }, (call) => {
      if (mode === 'gone')
        return { status: 404, data: { error: { code: 'not_found', message: 'Unknown page or data point' } } }
      return isAsk(call) ? version(current) : result(current, { live: { version: { poll_ms: 3000, ...(mode === 'good' ? { value: current } : {}) } } })
    })
    t.reader.start()
    await tick(3100)
    mode = 'gone'
    await tick(3500)
    // the version function did not answer in time for the read, so the result names no version
    mode = 'slow'
    await tick(3000)
    expect(t.reader.state().status).toBe('ready')
    current = 'v2'
    await tick(5000)
    expect(t.value()).toBe('v2')
  })
})

describe('a version poll that ends while the viewer refreshes', () => {
  // The poll tells its tiles after a random delay. Here that delay is 500 ms.
  const setup = async () => {
    vi.mocked(Math.random).mockReturnValue(0.5)
    const t = tile({ live: { version: { poll_ms: 3000 } } }, call => isAsk(call) ? { status: 200, data: { point: 'rooms', state: 'version', version: false } } : null)
    t.reader.start()
    await t.of('GET')[0].answer(result('old', { live: { version: { poll_ms: 3000, value: 'v1' } } }))
    await tick(3100)
    return t
  }
  const failed: HttpResponse = { status: 500, data: null }

  it('reads again when the refresh failed during the delay, because nothing else keeps the tile current', async () => {
    const t = await setup()
    t.reader.read()
    await t.of('GET')[1].answer(failed)
    await tick(1500)
    expect(t.of('GET')).toHaveLength(3)
    await t.of('GET')[2].answer(failed)
    await tick(1500)
    expect(t.of('GET')).toHaveLength(4)
  })

  it('tries again when the refresh fails after the delay', async () => {
    const t = await setup()
    t.reader.read()
    await tick(1500)
    expect(t.of('GET')).toHaveLength(2)
    await t.of('GET')[1].answer(failed)
    await tick(1500)
    expect(t.of('GET')).toHaveLength(3)
  })

  it('reads nothing more when the refresh brought data', async () => {
    const t = await setup()
    t.reader.read()
    await t.of('GET')[1].answer(result('new', { live: {} }))
    await tick(5000)
    expect(t.of('GET')).toHaveLength(2)
  })
})

describe('data that changes faster than a slow run ends', () => {
  it('reads for a change after a failed renewal ended the follow-up of the run', async () => {
    let current = 'v1'
    const running = { state: 'computing', data: undefined, operation: 'op1', retry_after_ms: 700 }
    const t = tile({ live: LIVE }, (call) => {
      if (isAsk(call))
        return version(current)
      if (call.method === 'GET')
        return call.url.includes('operation=') ? result(null, running) : result(current)
      return null
    })
    t.reader.start()
    await t.of('POST')[0].answer(registered(null, running))
    t.alive()
    await tick(30_000)
    await t.of('PUT')[0].answer({ status: 500, data: null })
    expect(t.reader.state().status).toBe('error')
    const reads = () => t.of('GET').filter(c => !c.url.includes('operation=')).length
    expect(reads()).toBe(0)
    await tick(3100)
    current = 'v2'
    await tick(5000)
    expect(reads()).toBeGreaterThan(0)
    expect(t.value()).toBe('v2')
  })

  it('follows the run to its result, and then reads once for the changes', async () => {
    let asked = 0
    let runs = 0
    const ends = new Map<string, number>()
    const t = tile({ live: { version: { poll_ms: 3000 } } }, (call) => {
      if (isAsk(call))
        return version(`v${++asked}`)
      const followed = /operation=(op\d+)/.exec(call.url)?.[1]
      if (followed !== undefined && Date.now() >= (ends.get(followed) ?? Infinity))
        return result(followed, { live: { version: { poll_ms: 3000, value: `v${asked}` } } })
      const operation = followed ?? `op${++runs}`
      if (followed === undefined)
        ends.set(operation, Date.now() + 10_000)
      return { status: 200, data: { point: 'rooms', state: 'computing', operation, retry_after_ms: 1000, live: { version: { poll_ms: 3000, value: `v${asked}` } } } }
    })
    t.reader.start()
    await tick(12_000)
    expect(t.value()).toBe('op1')
    expect(runs).toBe(2)
    await tick(12_000)
    expect(t.value()).toBe('op2')
  })
})

// A server that restarts closes the WebSocket with code 1000, and the host then opens no new one: no message and no
// `@reconnect` ever comes again. The limit of the acceptance is 3 s from a change to the view.
describe('a server restart without a new WebSocket', () => {
  const offline: HttpResponse = { status: 502, data: null }

  /** A tile on a server that the test stops and starts. A change sets `server.version`. */
  function served(source: Partial<DataSource> = { live: LIVE }, base: Record<string, unknown> = LIVE) {
    const server = { up: true, version: 'v1', subscriptions: new Set<string>(), made: 0, socket: true }
    const t = tile(source, (call) => {
      if (!server.up)
        return offline
      if (isPulse(call))
        return { status: 200, data: null }
      if (isAsk(call))
        return version(server.version)
      const live = { ...base, version: { poll_ms: 3000, value: server.version } }
      if (call.method === 'POST') {
        const id = `s${++server.made}`
        server.subscriptions.add(id)
        return registered(server.version, { live, subscription: id })
      }
      if (call.method === 'PUT') {
        const id = call.url.split('/').at(-1) ?? ''
        return server.subscriptions.has(id) ? registered(server.version, { live, subscription: id }) : { status: 404, data: null }
      }
      return result(server.version, { live })
    })
    return { t, server, restart: async (downMs: number) => {
      server.up = false
      server.subscriptions.clear()
      await tick(downMs)
      server.up = true
    } }
  }

  async function timeToView(t: ReturnType<typeof tile>, value: string) {
    for (let ms = 0; ms <= 40_000; ms += 100) {
      if (t.value() === value)
        return ms
      await tick(100)
    }
    return Infinity
  }

  it('shows a change within 3 s after the server is back, and each later change too', async () => {
    vi.spyOn(Math, 'random').mockReturnValue(0.999)
    const { t, server, restart } = served()
    t.reader.start()
    await tick()
    t.alive()
    await tick(5000)
    expect(t.value()).toBe('v1')
    await restart(20_000)
    server.version = 'v2'
    expect(await timeToView(t, 'v2')).toBeLessThanOrEqual(3000)
    for (const [wait, next] of [[7100, 'v3'], [8600, 'v4']] as const) {
      await tick(wait)
      server.version = next
      expect(await timeToView(t, next)).toBeLessThanOrEqual(3000)
    }
  })

  it('does the same for a tile whose messages never arrived, and after a long stop', async () => {
    vi.spyOn(Math, 'random').mockReturnValue(0.999)
    const { t, server, restart } = served()
    t.reader.start()
    await tick(10_000)
    await restart(300_000)
    server.version = 'v2'
    expect(await timeToView(t, 'v2')).toBeLessThanOrEqual(3000)
  })

  it('asks once for all tiles of the page while messages arrive, and stops when the last tile leaves', async () => {
    const first = served()
    const second = served()
    first.t.reader.start()
    second.t.reader.start()
    await tick()
    first.t.alive()
    second.t.alive()
    await tick(20_000)
    const pulses = () => first.t.pulses().length + second.t.pulses().length
    const asks = pulses()
    expect(first.t.asks().length + second.t.asks().length).toBe(0)
    expect(asks).toBeGreaterThanOrEqual(8)
    expect(asks).toBeLessThanOrEqual(10)
    first.t.reader.dispose()
    second.t.reader.dispose()
    await tick(20_000)
    expect(pulses()).toBe(asks)
  })

  it('asks at one pace when the last tile leaves during a request and another tile joins', async () => {
    let held: Call | undefined
    const first = tile({ live: LIVE }, (call) => {
      if (!isPulse(call))
        return registered('v1')
      held = call
      return null
    })
    first.reader.start()
    await tick()
    first.alive()
    await tick(2000)
    expect(held).toBeDefined()
    first.reader.dispose()
    const second = served()
    second.t.reader.start()
    await tick()
    second.t.alive()
    await held?.answer({ status: 200, data: null })
    await tick(20_000)
    expect(second.t.pulses().length).toBeLessThanOrEqual(10)
  })

  it('gives a request that hangs 5 s, so a proxy that holds it cannot delay the recovery for long', async () => {
    vi.spyOn(Math, 'random').mockReturnValue(0.999)
    const server = { hangs: false, made: 0, version: 'v1' }
    const t = tile({ live: LIVE }, (call) => {
      if (server.hangs)
        return null
      if (call.method === 'PUT')
        return { status: 404, data: null }
      return isPulse(call) ? { status: 200, data: null } : registered(server.version)
    })
    t.reader.start()
    await tick()
    t.alive()
    await tick(1900)
    server.hangs = true
    await tick(1000)
    server.hangs = false
    server.version = 'v2'
    expect(await timeToView(t, 'v2')).toBeLessThanOrEqual(8000)
  })

  it.each([0, 500, 1000, 1500, 2000, 2500])('shows a change within 3 s on a tile that only asks for the version (the server is back %i ms later)', async (phase) => {
    vi.spyOn(Math, 'random').mockReturnValue(0.999)
    const { t, server, restart } = served({ live: { version: { poll_ms: 3000 } } }, {})
    t.reader.start()
    await tick(10_000)
    await restart(20_000 + phase)
    server.version = 'v2'
    expect(await timeToView(t, 'v2')).toBeLessThanOrEqual(3000)
  })
})

describe('what the tile says about its subscription and its last read', () => {
  it('is live only while messages arrive on the topic, and says nothing without a subscription', async () => {
    const t = tile({ live: LIVE })
    t.reader.start()
    expect(t.reader.state().live).not.toBe(true)
    await t.of('POST')[0].answer(registered(0))
    expect(t.reader.state().live).toBe(false)
    t.alive()
    expect(t.reader.state().live).toBe(true)
    expect(t.states[t.states.length - 1]?.live).toBe(true)
    // The next renewal brings no message.
    await tick(30_000)
    await t.of('PUT')[0].answer(registered(0))
    await tick(10_000)
    expect(t.reader.state().live).toBe(false)
    const plain = tile({})
    plain.reader.start()
    await plain.of('GET')[0].answer(result('a', { live: null }))
    expect(plain.reader.state().live).toBeNull()
  })

  it('keeps the time of the last good read, also when a later read fails', async () => {
    const t = tile({})
    t.reader.start()
    expect(t.reader.state().readAt).toBeNull()
    await t.of('GET')[0].answer(result('a'))
    const first = new Date(Date.now()).toISOString()
    expect(t.reader.state().readAt).toBe(first)
    await tick(5000)
    t.reader.read()
    await t.of('GET')[1].answer({ status: 500, data: {} })
    expect(t.reader.state()).toMatchObject({ status: 'error', readAt: first })
  })

  it('is not live while a new filter value waits for its own subscription', async () => {
    const handlers = new Set<(payload: unknown) => void>()
    const posts: Array<(response: HttpResponse) => void> = []
    const details: RenderStateDetail[] = []
    const never = () => new Promise<HttpResponse>(() => {})
    const config = (request: string, m: number) => parseTileAttributes({ 'tile-id': 't', 'request-id': request, 'actions': {}, 'data-sources': { main: { url: POINT, args: { m }, refresh_ms: null, live_topic: null, live: LIVE } } })
    const controller = createTileController(config('r1', 1), {
      http: { get: never, put: never, delete: never, post: () => new Promise(resolve => posts.push(resolve)) },
      subscribe: () => () => {},
      listen: (_topic, handler) => {
        handlers.add(handler)
        return () => handlers.delete(handler)
      },
      confirm: async () => true,
      uuid: () => 'u',
      isVisible: () => true,
    }, (name, detail) => {
      if (name === 'render-state')
        details.push(detail as unknown as RenderStateDetail)
    }, () => {})
    controller.start()
    posts[0](registered(0))
    await tick()
    for (const handler of handlers)
      handler({ v: 1, kind: 'alive' })
    expect(details[details.length - 1].live).toBe(true)
    controller.reconfigure(config('r2', 2))
    await tick()
    expect(details[details.length - 1]).toMatchObject({ request_id: 'r2', has_data: true, live: false })
    controller.dispose()
  })
})
