// SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import { parseTileAttributes } from '../package/attrs.ts'
import { createInputReader } from '../package/reader.ts'
import { ASK_TIMEOUT_MS, MAX_BACKOFF_MS, MIN_POLL_MS, acquireVersionPoll } from '../package/version-poll.ts'
import type { DataSource, HttpResponse, InputState, TileHttp } from '../package/types.ts'

// The version poll of a point with a version function (real-time contract section 12).

const URL = '/api/v1/dashboards/pages/p/points/rooms'
const ARGS = { dataset: 'rooms' }
const SOURCE: DataSource = { url: URL, args: ARGS, refresh_ms: null, live_topic: null, live: { version: { poll_ms: 3000 } } }
const VERSION_URL = `${URL}?args=%7B%22dataset%22%3A%22rooms%22%7D&version=1`

function version(v: string | number | false): HttpResponse {
  return { status: 200, data: { point: 'rooms', state: 'version', version: v } }
}

function ready(): HttpResponse {
  return { status: 200, data: { point: 'rooms', state: 'ready', data: { text: 'hello' } } }
}

/** A transport: version reads answer `answer()`, every other read answers a ready result. */
function fakeHttp(answer: () => HttpResponse | Error) {
  const urls: string[] = []
  const http: TileHttp = {
    get: (url) => {
      urls.push(url)
      if (!url.endsWith('&version=1'))
        return Promise.resolve(ready())
      const next = answer()
      return next instanceof Error ? Promise.reject(next) : Promise.resolve(next)
    },
    post: () => Promise.reject(new Error('unused')),
  }
  return {
    http,
    urls,
    versionAsks: () => urls.filter(u => u.endsWith('&version=1')).length,
    reads: () => urls.filter(u => !u.endsWith('&version=1')).length,
  }
}

function readerOf(http: TileHttp, visible: () => boolean = () => true, source: DataSource = SOURCE) {
  const states: InputState[] = []
  const reader = createInputReader('main', source, { http, subscribe: () => () => {}, listen: () => () => {}, uuid: () => 'tile', isVisible: visible }, s => states.push(s))
  return { reader, states }
}

const tick = () => vi.advanceTimersByTimeAsync(0)

beforeEach(() => {
  vi.useFakeTimers()
  // no random delay unless a test asks for one
  vi.spyOn(Math, 'random').mockReturnValue(0)
})
afterEach(() => {
  vi.restoreAllMocks()
  vi.useRealTimers()
})

describe('the version poll of a tile', () => {
  it('asks for the version with the first read, and the first version is the baseline: no second read', async () => {
    const t = fakeHttp(() => version('v1'))
    const { reader } = readerOf(t.http)
    reader.start()
    await tick()
    expect(t.urls).toContain(VERSION_URL)
    expect(t.reads()).toBe(1)
    await vi.advanceTimersByTimeAsync(3000)
    expect(t.versionAsks()).toBe(2)
    expect(t.reads()).toBe(1)
    reader.dispose()
  })

  it('does nothing when the version does not change, and reads again when it changes', async () => {
    let current: string | number = 'v1'
    const t = fakeHttp(() => version(current))
    const { reader } = readerOf(t.http)
    reader.start()
    await tick()
    await vi.advanceTimersByTimeAsync(9000)
    expect(t.versionAsks()).toBe(4)
    expect(t.reads()).toBe(1)

    current = 'v2'
    await vi.advanceTimersByTimeAsync(3000)
    // the change joins 250 ms like a live signal, then one read
    await vi.advanceTimersByTimeAsync(300)
    expect(t.reads()).toBe(2)
    await vi.advanceTimersByTimeAsync(6000)
    expect(t.reads()).toBe(2)
    reader.dispose()
  })

  it('tells 1 from "1" and works with a number', async () => {
    let current: string | number = 1
    const t = fakeHttp(() => version(current))
    const { reader } = readerOf(t.http)
    reader.start()
    await tick()
    current = '1'
    await vi.advanceTimersByTimeAsync(3300)
    expect(t.reads()).toBe(2)
    reader.dispose()
  })

  it('shares one poll among the tiles that hold one key, and reads once for each tile on a change', async () => {
    let current: string | number = 'v1'
    const t = fakeHttp(() => version(current))
    const a = readerOf(t.http)
    const b = readerOf(t.http)
    // the same arguments in another order are the same key
    const c = readerOf(t.http, () => true, { ...SOURCE, args: { dataset: 'rooms' } })
    a.reader.start()
    b.reader.start()
    c.reader.start()
    await tick()
    expect(t.versionAsks()).toBe(1)
    await vi.advanceTimersByTimeAsync(3000)
    expect(t.versionAsks()).toBe(2)
    expect(t.reads()).toBe(3)

    current = 'v2'
    await vi.advanceTimersByTimeAsync(3300)
    expect(t.versionAsks()).toBe(3)
    expect(t.reads()).toBe(6)
    a.reader.dispose()
    b.reader.dispose()
    c.reader.dispose()
  })

  it('polls another set of arguments, and another point, apart', async () => {
    const t = fakeHttp(() => version('v1'))
    const a = readerOf(t.http)
    const b = readerOf(t.http, () => true, { ...SOURCE, args: { dataset: 'other' } })
    a.reader.start()
    b.reader.start()
    await tick()
    expect(t.versionAsks()).toBe(2)
    a.reader.dispose()
    b.reader.dispose()
  })

  it('stops when the last tile leaves, and a tile that stays keeps the poll', async () => {
    const t = fakeHttp(() => version('v1'))
    const a = readerOf(t.http)
    const b = readerOf(t.http)
    a.reader.start()
    b.reader.start()
    await tick()
    a.reader.dispose()
    await vi.advanceTimersByTimeAsync(3000)
    expect(t.versionAsks()).toBe(2)
    b.reader.dispose()
    await vi.advanceTimersByTimeAsync(30000)
    expect(t.versionAsks()).toBe(2)
  })

  it('asks nothing while the page is hidden, and reads once when it shows again', async () => {
    let visible = true
    const t = fakeHttp(() => version('v1'))
    const { reader } = readerOf(t.http, () => visible)
    reader.start()
    await tick()
    visible = false
    await vi.advanceTimersByTimeAsync(30000)
    expect(t.versionAsks()).toBe(1)
    expect(t.reads()).toBe(1)
    visible = true
    await vi.advanceTimersByTimeAsync(3000)
    expect(t.versionAsks()).toBe(2)
    await vi.advanceTimersByTimeAsync(300)
    // the version is the same, and the full read happens all the same
    expect(t.reads()).toBe(2)
    await vi.advanceTimersByTimeAsync(9000)
    expect(t.reads()).toBe(2)
    reader.dispose()
  })

  it('waits twice as long after each failed ask, up to 60 s, and a good answer ends the wait with the baseline kept', async () => {
    let mode: 'fail' | 'ok' = 'ok'
    let current = 'v1'
    const t = fakeHttp(() => mode === 'ok' ? version(current) : { status: 500, data: 'oops' })
    const { reader, states } = readerOf(t.http)
    reader.start()
    await tick()
    expect(t.versionAsks()).toBe(1)

    mode = 'fail'
    await vi.advanceTimersByTimeAsync(3000)
    expect(t.versionAsks()).toBe(2)
    // the next ask comes after 6 s, then 12 s, then 24 s
    await vi.advanceTimersByTimeAsync(5999)
    expect(t.versionAsks()).toBe(2)
    await vi.advanceTimersByTimeAsync(1)
    expect(t.versionAsks()).toBe(3)
    await vi.advanceTimersByTimeAsync(12000)
    expect(t.versionAsks()).toBe(4)
    await vi.advanceTimersByTimeAsync(24000)
    expect(t.versionAsks()).toBe(5)
    await vi.advanceTimersByTimeAsync(48000)
    expect(t.versionAsks()).toBe(6)
    // 3 s * 2^6 is more than 60 s
    await vi.advanceTimersByTimeAsync(MAX_BACKOFF_MS)
    expect(t.versionAsks()).toBe(7)

    // the source is back with a new version: one read, and the wait is over
    mode = 'ok'
    current = 'v2'
    await vi.advanceTimersByTimeAsync(MAX_BACKOFF_MS)
    expect(t.versionAsks()).toBe(8)
    await vi.advanceTimersByTimeAsync(300)
    expect(t.reads()).toBe(2)
    await vi.advanceTimersByTimeAsync(3000)
    expect(t.versionAsks()).toBe(9)
    // a failed ask never changes what the tile shows
    expect(states.every(s => s.status !== 'error')).toBe(true)
    reader.dispose()
  })

  it('asks again soon after the read limit refuses an ask (429): the wait does not grow, and a change shows within one more interval', async () => {
    let mode: 'refused' | 'ok' = 'ok'
    let current = 'v1'
    const refused: HttpResponse = { status: 429, data: { point: 'rooms', state: 'failed', error: { code: 'rate_limited', message: 'Too many reads' } } }
    const t = fakeHttp(() => mode === 'ok' ? version(current) : refused)
    const { reader, states } = readerOf(t.http)
    reader.start()
    await tick()
    expect(t.versionAsks()).toBe(1)

    // five refusals in a row: each next ask comes after one interval (3 s with no random part), never 6, 12, 24 s
    mode = 'refused'
    for (let asks = 2; asks <= 6; asks++) {
      await vi.advanceTimersByTimeAsync(2999)
      expect(t.versionAsks()).toBe(asks - 1)
      await vi.advanceTimersByTimeAsync(1)
      expect(t.versionAsks()).toBe(asks)
    }

    expect(t.reads()).toBe(1)

    // the data changed while the asks were refused: the next ask sees it, and the tile reads
    mode = 'ok'
    current = 'v2'
    await vi.advanceTimersByTimeAsync(3000)
    expect(t.versionAsks()).toBe(7)
    await vi.advanceTimersByTimeAsync(300)
    expect(t.reads()).toBe(2)
    expect(states.every(s => s.status !== 'error')).toBe(true)
    reader.dispose()
  })

  it('spreads the asks after a refusal over one more interval at most', async () => {
    vi.spyOn(Math, 'random').mockReturnValue(0.5)
    let mode: 'refused' | 'ok' = 'ok'
    const t = fakeHttp(() => mode === 'ok' ? version('v1') : { status: 429, data: { state: 'failed' } })
    const { reader } = readerOf(t.http)
    reader.start()
    await tick()
    mode = 'refused'
    await vi.advanceTimersByTimeAsync(3000)
    expect(t.versionAsks()).toBe(2)
    // 3 s plus half of 3 s
    await vi.advanceTimersByTimeAsync(4499)
    expect(t.versionAsks()).toBe(2)
    await vi.advanceTimersByTimeAsync(1)
    expect(t.versionAsks()).toBe(3)
    reader.dispose()
  })

  it('an answer that is not a version counts as a failed ask', async () => {
    const t = fakeHttp(() => ({ status: 200, data: { state: 'ready', data: {} } }))
    const { reader } = readerOf(t.http)
    reader.start()
    await tick()
    await vi.advanceTimersByTimeAsync(5999)
    expect(t.versionAsks()).toBe(1)
    await vi.advanceTimersByTimeAsync(1)
    expect(t.versionAsks()).toBe(2)
    reader.dispose()
  })

  it('never asks faster than the floor, and a point with no version asks nothing', async () => {
    const t = fakeHttp(() => version('v1'))
    const source: DataSource = { ...SOURCE, args: { dataset: 'fast' }, live: { version: { poll_ms: 10 } } }
    const { reader } = readerOf(t.http, () => true, source)
    reader.start()
    await tick()
    await vi.advanceTimersByTimeAsync(MIN_POLL_MS - 1)
    expect(t.versionAsks()).toBe(1)
    await vi.advanceTimersByTimeAsync(1)
    expect(t.versionAsks()).toBe(2)
    reader.dispose()

    const plain = fakeHttp(() => version('v1'))
    const other = readerOf(plain.http, () => true, { ...SOURCE, live: undefined })
    other.reader.start()
    await vi.advanceTimersByTimeAsync(30000)
    expect(plain.versionAsks()).toBe(0)
    other.reader.dispose()
  })

  it('takes the interval from the result of a read when the data source has none', async () => {
    const urls: string[] = []
    const http: TileHttp = {
      get: (url) => {
        urls.push(url)
        if (url.endsWith('&version=1'))
          return Promise.resolve(version('v1'))
        return Promise.resolve({ status: 200, data: { point: 'rooms', state: 'ready', data: { text: 'x' }, live: { version: { poll_ms: 5000 } } } })
      },
      post: () => Promise.reject(new Error('unused')),
    }
    const { reader } = readerOf(http, () => true, { ...SOURCE, args: { dataset: 'late' }, live: undefined })
    reader.start()
    await tick()
    expect(urls.filter(u => u.endsWith('&version=1'))).toHaveLength(1)
    await vi.advanceTimersByTimeAsync(5000)
    expect(urls.filter(u => u.endsWith('&version=1'))).toHaveLength(2)
    reader.dispose()
  })

  it('acquireVersionPoll counts its subscribers: one leaves, the other still hears a change', async () => {
    let current = 'v1'
    const { http } = fakeHttp(() => version(current))
    const deps = { http, isVisible: () => true }
    const source = { url: '/x/points/p', args: {} }
    const heard: string[] = []
    const a = acquireVersionPoll(source, 3000, deps, () => heard.push('a'))
    const b = acquireVersionPoll(source, 3000, deps, () => heard.push('b'))
    // nothing is asked before a read hands over the baseline
    await tick()
    a.seed('v1')
    await tick()
    a.leave()
    current = 'v2'
    await vi.advanceTimersByTimeAsync(3000)
    await vi.advanceTimersByTimeAsync(1)
    expect(heard).toEqual(['b'])
    b.leave()
  })
})

describe('a point with no version, and the socket', () => {
  it('reads after false and switches from version to refresh and back without restoring declared settings', async () => {
    const reads = [
      { version: { poll_ms: 3000, value: 'v1' } },
      { refresh_ms: 5000 },
      { version: { poll_ms: 3000, value: 'v2' } },
    ]
    let readCount = 0
    let askCount = 0
    const http: TileHttp = {
      get: (url) => {
        if (url.endsWith('&version=1'))
          return Promise.resolve(version(++askCount === 1 ? false : 'v2'))
        return Promise.resolve({ status: 200, data: { state: 'ready', data: {}, live: reads[readCount++] } })
      },
      post: () => Promise.reject(new Error('unused')),
    }
    const source = { ...SOURCE, refresh_ms: 1000, live_topic: 'declared' }
    const subscribe = vi.fn(() => vi.fn())
    const reader = createInputReader('main', source, { http, subscribe, isVisible: () => true }, () => {})
    reader.start()
    await vi.advanceTimersByTimeAsync(3300)
    expect([readCount, askCount]).toEqual([2, 1])
    await vi.advanceTimersByTimeAsync(4000)
    expect([readCount, askCount]).toEqual([2, 1])
    await vi.advanceTimersByTimeAsync(1000)
    expect([readCount, askCount]).toEqual([3, 1])
    await vi.advanceTimersByTimeAsync(9000)
    expect([readCount, askCount]).toEqual([3, 4])
    expect(subscribe).toHaveBeenCalledTimes(1)
    expect(subscribe.mock.results[0].value).toHaveBeenCalledTimes(1)
    reader.dispose()
  })

  it('keeps current live settings on omission and stops the timer, poll and topic on empty live', async () => {
    const requests: string[] = []
    const answers: HttpResponse[] = [
      { status: 200, data: { ...ready().data as object, live: { refresh_ms: 5000, signal: { topic: 'result' }, version: { poll_ms: 3000, value: 'v1' } } } },
      ready(),
      { status: 200, data: { ...ready().data as object, live: {} } },
    ]
    const closeTopic = vi.fn()
    const subscribe = vi.fn(() => closeTopic)
    const http: TileHttp = {
      get: (url) => {
        requests.push(url)
        return Promise.resolve(url.endsWith('&version=1') ? version('v1') : answers.shift() ?? ready())
      },
      post: () => Promise.reject(new Error('unused')),
    }
    const reader = createInputReader('main', SOURCE, { http, subscribe, isVisible: () => true }, () => {})
    reader.start()
    await vi.advanceTimersByTimeAsync(5000)
    expect(requests).toHaveLength(3)
    expect(subscribe).toHaveBeenCalledTimes(1)
    expect(closeTopic).not.toHaveBeenCalled()
    await vi.advanceTimersByTimeAsync(5000)
    expect(requests).toHaveLength(6)
    expect(closeTopic).toHaveBeenCalledTimes(1)
    await vi.advanceTimersByTimeAsync(20_000)
    expect(requests).toHaveLength(6)
    reader.dispose()
  })

  it('polls during registration failures, pauses while subscribed, and switches mode on renewal', async () => {
    const live = { subscribe: { url: '/subscriptions' }, version: { poll_ms: 1000, value: 'v1' } }
    const signalRead = { state: 'ready', data: {}, live }
    const get = vi.fn((url: string) => Promise.resolve(url.endsWith('&version=1') ? version('v1') : { status: 200, data: signalRead }))
    const refused = { status: 429, data: { state: 'failed' } }
    const post = vi.fn<TileHttp['post']>()
      .mockResolvedValueOnce(refused)
      .mockResolvedValueOnce(refused)
      .mockResolvedValue({ status: 200, data: { ...signalRead, subscription: 'sub', renew_ms: 4000 } })
    const put = vi.fn().mockResolvedValue({ status: 200, data: { ...signalRead, live: { version: live.version } } })
    const end = vi.fn().mockResolvedValue({ status: 200, data: {} })
    const asks = () => get.mock.calls.filter(([url]) => url.endsWith('&version=1')).length
    const reader = createInputReader('main', { ...SOURCE, live: undefined }, {
      http: { get, post, put, delete: end },
      subscribe: () => () => {},
      // the socket works: it delivers the message that proves it
      listen: (topic, handler) => {
        if (topic.startsWith('dash:sub:'))
          setTimeout(() => handler({ v: 1, kind: 'alive' }), 1)
        return () => {}
      },
      isVisible: () => true,
      uuid: () => 'tile',
    }, () => {})
    reader.start()
    await tick()
    expect(post).toHaveBeenCalledTimes(1)
    await vi.advanceTimersByTimeAsync(1001)
    expect(post).toHaveBeenCalledTimes(2)
    expect(asks()).toBe(1)
    await vi.advanceTimersByTimeAsync(1998)
    expect(post).toHaveBeenCalledTimes(2)
    await vi.advanceTimersByTimeAsync(2)
    expect(post).toHaveBeenCalledTimes(3)
    const before = asks()
    await vi.advanceTimersByTimeAsync(3998)
    expect(asks()).toBe(before)
    expect(put).not.toHaveBeenCalled()
    await vi.advanceTimersByTimeAsync(1002)
    expect(put).toHaveBeenCalledTimes(1)
    expect(end).toHaveBeenCalledTimes(1)
    expect(asks()).toBe(before + 1)
    expect(post).toHaveBeenCalledTimes(3)
    reader.dispose()
  })

  it('reads every tile of the version key after a denied ask, including a subscribed tile', async () => {
    let reads = 0
    let asks = 0
    const denied = { status: 403, data: { state: 'denied' } }
    const subscribe = { url: '/subscriptions' }
    const end = vi.fn().mockResolvedValue({ status: 200, data: {} })
    const http: TileHttp = {
      get: (url) => {
        if (url.endsWith('&version=1')) {
          asks++
          return Promise.resolve(denied)
        }
        return Promise.resolve(++reads === 1 ? readWith('v1') : denied)
      },
      post: () => Promise.resolve({ status: 200, data: {
        state: 'ready', data: {}, subscription: 'sub', live: { subscribe, version: { poll_ms: 3000, value: 'v1' } },
      } }),
      put: () => Promise.reject(new Error('unused')),
      delete: end,
    }
    const active = createInputReader('main', { ...SOURCE, live: { ...SOURCE.live, subscribe } }, {
      http, subscribe: () => () => {}, listen: () => () => {}, isVisible: () => true, uuid: () => 'tile',
    }, () => {})
    const tiles = [readerOf(http).reader, active]
    tiles.forEach(tile => tile.start())
    await tick()
    expect(tiles.map(tile => tile.state().status)).toEqual(['ready', 'ready'])
    await vi.advanceTimersByTimeAsync(10_000)
    expect([reads, asks]).toEqual([3, 1])
    expect(end).toHaveBeenCalledTimes(1)
    for (const tile of tiles) {
      expect(tile.state()).toMatchObject({ status: 'denied', data: null })
      tile.dispose()
    }
  })

  it('reads once after a persistent version 403 and waits for a new baseline', async () => {
    let baseline: string | undefined
    const get = vi.fn((url: string) => Promise.resolve(url.endsWith('&version=1')
      ? { status: 403, data: { state: 'denied' } }
      : readWith(baseline)))
    const { reader } = readerOf({ get, post: vi.fn() })
    const asks = () => get.mock.calls.filter(([url]) => url.endsWith('&version=1')).length
    const reads = () => get.mock.calls.length - asks()
    reader.start()
    await vi.advanceTimersByTimeAsync(60_000)
    expect([reads(), asks()]).toEqual([2, 1])
    expect(reader.state().status).toBe('ready')

    baseline = 'v2'
    reader.refresh()
    await tick()
    baseline = undefined
    await vi.advanceTimersByTimeAsync(60_000)
    expect([reads(), asks()]).toEqual([4, 2])
    reader.dispose()
  })

  it('ignores a renewal that started before a pending refresh clears live mode', async () => {
    const subscribe = { url: '/subscriptions' }
    let completeRenewal!: (response: HttpResponse) => void
    let completeRefresh!: (response: HttpResponse) => void
    const live = { subscribe, version: { poll_ms: 1000, value: 'v1' } }
    const reader = readerOf({
      get: vi.fn(() => new Promise<HttpResponse>(resolve => { completeRefresh = resolve })),
      post: vi.fn().mockResolvedValue({
        status: 200, data: { state: 'ready', data: 'initial', subscription: 'sub', renew_ms: 1000, live },
      }),
      put: vi.fn(() => new Promise<HttpResponse>(resolve => { completeRenewal = resolve })),
      delete: vi.fn().mockResolvedValue({ status: 200, data: {} }),
    }, undefined, { ...SOURCE, live }).reader
    reader.start()
    await vi.advanceTimersByTimeAsync(1000)
    reader.refresh()
    completeRenewal({ status: 200, data: { state: 'ready', data: 'old renewal', subscription: 'sub', live } })
    await tick()
    expect(reader.state()).toMatchObject({ status: 'refreshing', data: 'initial' })
    completeRefresh({ status: 200, data: { state: 'ready', data: 'new refresh', live: {} } })
    await tick()
    expect(reader.state()).toMatchObject({ status: 'ready', data: 'new refresh' })
    reader.dispose()
  })

  it('resumes polling with a paused read baseline after a sibling gets a 403 and the subscription fails', async () => {
    const live = { subscribe: { url: '/subscriptions' }, version: { poll_ms: 3000, value: 'v1' } }
    const version403 = { status: 403, data: { state: 'denied' } }
    const asks = vi.fn().mockResolvedValueOnce(version403).mockResolvedValue(version('v2'))
    const plain = readerOf({
      get: url => url.endsWith('&version=1') ? asks() : Promise.resolve(readWith(undefined)),
      post: vi.fn(),
    }).reader
    const get = vi.fn((url: string) => url.endsWith('&version=1')
      ? Promise.resolve(version('v2'))
      : Promise.resolve({ status: 200, data: { state: 'ready', data: 'refreshed', live } }))
    const active = readerOf({
      get,
      post: vi.fn().mockResolvedValueOnce({
        status: 200, data: { state: 'ready', data: 'initial', subscription: 'sub', renew_ms: 1000, live },
      }).mockResolvedValue({ status: 503, data: null }),
      put: vi.fn().mockResolvedValue({ status: 503, data: { state: 'failed' } }),
      delete: vi.fn().mockResolvedValue({ status: 200, data: {} }),
    }, undefined, { ...SOURCE, live }).reader
    plain.start()
    active.start()
    await vi.advanceTimersByTimeAsync(999)
    expect(active.state().data).toBe('refreshed')
    expect(asks).toHaveBeenCalledTimes(1)
    await vi.advanceTimersByTimeAsync(3500)
    expect(asks).toHaveBeenCalledTimes(2)
    // two reads: after the 403 of the sibling, and one for the resumed poll, which finds v2 where the tile holds v1, and the
    // refused registration together (the silent subscription had made the poll quick, so both come at 2 s)
    expect(get).toHaveBeenCalledTimes(2)
    expect(active.state()).toMatchObject({ status: 'ready', stale: false })
    plain.dispose()
    active.dispose()
  })

  it('does not depend on the socket: with no signal ever delivered, a change shows at the next poll', async () => {
    let current: string | number = 'v1'
    const t = fakeHttp(() => version(current))
    const subscribed: string[] = []
    // the socket never connects: the subscription is made and no message arrives
    const http = t.http
    const states: InputState[] = []
    const source: DataSource = { ...SOURCE, args: { dataset: 'socket' }, live_topic: 'dash:rooms:socket:changed' }
    const reader = createInputReader('main', source, {
      http,
      subscribe: (topic) => {
        subscribed.push(topic)
        return () => {}
      },
      isVisible: () => true,
    }, s => states.push(s))
    reader.start()
    await tick()
    expect(subscribed).toEqual(['dash:rooms:socket:changed'])
    current = 'v2'
    await vi.advanceTimersByTimeAsync(3000)
    await vi.advanceTimersByTimeAsync(300)
    expect(t.reads()).toBe(2)
    reader.dispose()
  })

  it('does not depend on the socket: a tile with no subscribe function at all still polls', async () => {
    let current: string | number = 'v1'
    const t = fakeHttp(() => version(current))
    const reader = createInputReader('main', { ...SOURCE, args: { dataset: 'nosocket' } }, {
      http: t.http,
      subscribe: () => {
        throw new Error('the socket is down')
      },
      isVisible: () => true,
    }, () => {})
    // a source with no topic never calls subscribe, so the thrown error would show if the poll used it
    reader.start()
    await tick()
    current = 'v2'
    await vi.advanceTimersByTimeAsync(3300)
    expect(t.reads()).toBe(2)
    reader.dispose()
  })
})

function readWith(value: string | number | false | undefined): HttpResponse {
  const live = value === undefined ? { version: { poll_ms: 3000 } } : { version: { poll_ms: 3000, value } }
  return { status: 200, data: { point: 'rooms', state: 'ready', data: { text: 'hello' }, live } }
}

describe('the baseline comes from the read', () => {
  it('asks nothing before a read ended, and starts with the version that the read carried: a change after it is read', async () => {
    const urls: string[] = []
    const versionNow: string | number | false = 'v2'
    const http: TileHttp = {
      get: (url) => {
        urls.push(url)
        return Promise.resolve(url.endsWith('&version=1') ? version(versionNow) : readWith('v1'))
      },
      post: () => Promise.reject(new Error('unused')),
    }
    const { reader } = readerOf(http, () => true, { ...SOURCE, args: { dataset: 'seeded' } })
    reader.start()
    await tick()
    // the data of the read is as old as v1: no ask yet, so v2 cannot become the baseline
    expect(urls.filter(u => u.endsWith('&version=1'))).toHaveLength(0)
    await vi.advanceTimersByTimeAsync(3000)
    expect(urls.filter(u => u.endsWith('&version=1'))).toHaveLength(1)
    await vi.advanceTimersByTimeAsync(300)
    expect(urls.filter(u => !u.endsWith('&version=1'))).toHaveLength(2)
    reader.dispose()
  })

  it('a read that carries false stops the poll, and a read with no value falls back to the first ask', async () => {
    const stopped = fakeHttp(() => version('v1'))
    const http: TileHttp = { get: (url, signal) => url.endsWith('&version=1') ? stopped.http.get(url, signal) : Promise.resolve(readWith(false)), post: () => Promise.reject(new Error('unused')) }
    const { reader } = readerOf(http, () => true, { ...SOURCE, args: { dataset: 'seeded_false' } })
    reader.start()
    await tick()
    await vi.advanceTimersByTimeAsync(30000)
    expect(stopped.versionAsks()).toBe(0)
    reader.dispose()

    const fallback = fakeHttp(() => version('v1'))
    const other = readerOf(fallback.http, () => true, { ...SOURCE, args: { dataset: 'seeded_none' } })
    other.reader.start()
    await tick()
    expect(fallback.versionAsks()).toBe(1)
    other.reader.dispose()
  })
})

describe('a change reaches every tile', () => {
  it('spreads the reads of the tiles with a random delay', async () => {
    let current: string | number = 'v1'
    const t = fakeHttp(() => version(current))
    const tiles = [0, 1, 2].map(() => readerOf(t.http))
    tiles.forEach(x => x.reader.start())
    await tick()
    expect(t.reads()).toBe(3)
    current = 'v2'
    const delays = [0.1, 0.5, 0.9]
    vi.spyOn(Math, 'random').mockImplementation(() => delays.shift() ?? 0)
    await vi.advanceTimersByTimeAsync(3000)
    // after the 250 ms join of the first tile, one tile has read and the others wait
    await vi.advanceTimersByTimeAsync(400)
    expect(t.reads()).toBe(4)
    await vi.advanceTimersByTimeAsync(1000)
    expect(t.reads()).toBe(6)
    tiles.forEach(x => x.reader.dispose())
  })

  it('a tile whose read is refused or fails reads again with back-off, until a read succeeds', async () => {
    let current: string | number = 'v1'
    let readStatus = 200
    const urls: string[] = []
    const http: TileHttp = {
      get: (url) => {
        urls.push(url)
        if (url.endsWith('&version=1'))
          return Promise.resolve(version(current))
        if (readStatus === 429)
          return Promise.resolve({ status: 429, data: { point: 'rooms', state: 'failed', error: { code: 'rate_limited', message: 'Too many reads' } } })
        if (readStatus === 0)
          return Promise.reject(new Error('offline'))
        return Promise.resolve(ready())
      },
      post: () => Promise.reject(new Error('unused')),
    }
    const { reader } = readerOf(http, () => true, { ...SOURCE, args: { dataset: 'retry' } })
    const reads = () => urls.filter(u => !u.endsWith('&version=1')).length
    reader.start()
    await tick()
    expect(reads()).toBe(1)

    current = 'v2'
    readStatus = 429
    await vi.advanceTimersByTimeAsync(3000 + 300)
    expect(reads()).toBe(2)
    // the new baseline is already taken, and the tile keeps trying: 1 s, 2 s, 4 s
    await vi.advanceTimersByTimeAsync(1000)
    expect(reads()).toBe(3)
    readStatus = 0
    await vi.advanceTimersByTimeAsync(2000)
    expect(reads()).toBe(4)
    // the server cannot be reached: the wait is 2 s and does not grow
    await vi.advanceTimersByTimeAsync(2000)
    expect(reads()).toBe(5)
    readStatus = 200
    await vi.advanceTimersByTimeAsync(8000)
    expect(reads()).toBe(6)
    expect(reader.state().status).toBe('ready')
    // and it stops once a read succeeded
    await vi.advanceTimersByTimeAsync(60000)
    expect(reads()).toBe(6)
    reader.dispose()
  })
})

describe('an ask that does not answer, and a page that shows again', () => {
  it('counts an ask with no answer in 10 s as a failed ask, and aborts the ask that runs when the last tile leaves', async () => {
    const signals: AbortSignal[] = []
    const http: TileHttp = {
      get: (url, signal) => {
        if (!url.endsWith('&version=1'))
          return Promise.resolve(ready())
        if (signal)
          signals.push(signal)
        return new Promise<HttpResponse>(() => {})
      },
      post: () => Promise.reject(new Error('unused')),
    }
    const { reader } = readerOf(http, () => true, { ...SOURCE, args: { dataset: 'hang' } })
    reader.start()
    await tick()
    expect(signals).toHaveLength(1)
    await vi.advanceTimersByTimeAsync(ASK_TIMEOUT_MS)
    expect(signals[0].aborted).toBe(true)
    // the next ask comes after the back-off of 6 s
    await vi.advanceTimersByTimeAsync(5999)
    expect(signals).toHaveLength(1)
    await vi.advanceTimersByTimeAsync(1)
    expect(signals).toHaveLength(2)
    reader.dispose()
    expect(signals[1].aborted).toBe(true)
    await vi.advanceTimersByTimeAsync(120000)
    expect(signals).toHaveLength(2)
  })

  describe('visibilitychange', () => {
    let listeners: Array<() => void> = []
    beforeEach(() => {
      listeners = []
      ;(globalThis as Record<string, unknown>).document = {
        addEventListener: (_type: string, fn: () => void) => { listeners.push(fn) },
        removeEventListener: (_type: string, fn: () => void) => { listeners = listeners.filter(l => l !== fn) },
      }
    })
    afterEach(() => {
      delete (globalThis as Record<string, unknown>).document
    })
    const fire = () => listeners.forEach(fn => fn())

    it('asks at once when the page shows again, and reads once even after a quick hide and show', async () => {
      let visible = true
      const t = fakeHttp(() => version('v1'))
      const { reader } = readerOf(t.http, () => visible, { ...SOURCE, args: { dataset: 'quick' } })
      reader.start()
      await tick()
      expect(t.versionAsks()).toBe(1)
      await vi.advanceTimersByTimeAsync(1000)
      visible = false
      fire()
      visible = true
      fire()
      await tick()
      // the ask came at once, 1 s into the 3 s wait, and the catch-up read followed
      expect(t.versionAsks()).toBe(2)
      await vi.advanceTimersByTimeAsync(300)
      expect(t.reads()).toBe(2)
      reader.dispose()
      expect(listeners).toHaveLength(0)
    })

    it('resets the back-off when the page shows again', async () => {
      let mode: 'ok' | 'fail' = 'ok'
      const t = fakeHttp(() => mode === 'ok' ? version('v1') : { status: 500, data: 'oops' })
      const { reader } = readerOf(t.http, () => true, { ...SOURCE, args: { dataset: 'reset' } })
      reader.start()
      await tick()
      mode = 'fail'
      await vi.advanceTimersByTimeAsync(3000)
      await vi.advanceTimersByTimeAsync(6000)
      await vi.advanceTimersByTimeAsync(12000)
      expect(t.versionAsks()).toBe(4)
      // the next ask is 24 s away; the page shows and asks at once
      mode = 'ok'
      fire()
      await tick()
      expect(t.versionAsks()).toBe(5)
      await vi.advanceTimersByTimeAsync(3000)
      expect(t.versionAsks()).toBe(6)
      reader.dispose()
    })
  })
})

describe('the version settings in the attribute data-sources', () => {
  it('keeps live.version with a positive poll_ms and drops anything else', () => {
    const config = parseTileAttributes({
      'tile-id': 't',
      'request-id': 'r1:t',
      'data-sources': {
        a: { url: '/a', args: {}, live: { version: { poll_ms: 3000 } } },
        b: { url: '/b', args: {}, live: { version: { poll_ms: -1 } } },
        c: { url: '/c', args: {}, live: { version: 'yes' } },
      },
    })
    expect(config.dataSources.a.live?.version).toEqual({ poll_ms: 3000 })
    expect(config.dataSources.b.live?.version).toBeUndefined()
    expect(config.dataSources.c.live?.version).toBeUndefined()
  })
})
