// SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import { ABORT_GRACE_MS, BACKOFF_MS, READ_TIMEOUT_MS, createLiveSource } from '../package/live.ts'
import { LIVE_JOIN_MS } from '../package/reader.ts'
import type { HttpResponse, TileDeps, TileError } from '../package/types.ts'

// The live source against a fake network: every request waits until the test answers it, and every
// topic is a handler list the test fires. Time is fake, so renewals and waits are exact.

const SUB = '/api/v1/dashboards/pages/p/points/queue/subscriptions'
// The tile chooses its topics: dash:sub:u1 for the first attempt, then u2, u3 ...
const TOPIC = 'dash:sub:u1'

interface Call {
  method: 'GET' | 'POST' | 'PUT' | 'DELETE'
  url: string
  body: unknown
  resolve: (res: HttpResponse) => void
  reject: (error: Error) => void
  signal?: AbortSignal
}

interface Applied {
  result: Record<string, unknown>
  seq: number
}

function rig(options: { rate?: number, url?: string, ignoreAbort?: boolean } = {}) {
  let uuids = 0
  const calls: Call[] = []
  const handlers = new Map<string, Array<(payload: unknown) => void>>()
  const applied: Applied[] = []
  const reports: Array<{ status: string, error?: TileError | null }> = []
  const requestRead = vi.fn()

  // A request waits until the test answers it. It is rejected when its signal aborts, as a real
  // client does, unless the rig is told that the transport ignores the signal.
  function track(method: Call['method'], url: string, body?: unknown, signal?: AbortSignal): Promise<HttpResponse> {
    // The pulse of the page has its own tests (recovery.test.ts).
    if (url.endsWith('?pulse=1'))
      return Promise.resolve({ status: 200, data: null })
    return new Promise<HttpResponse>((resolve, reject) => {
      calls.push({ method, url, body, resolve, reject, signal })
      if (signal && !options.ignoreAbort)
        signal.addEventListener('abort', () => reject(new Error('aborted')))
    })
  }
  const deps = {
    http: {
      get: (url: string, signal?: AbortSignal) => track('GET', url, undefined, signal),
      post: (url: string, body: unknown, signal?: AbortSignal) => track('POST', url, body, signal),
      put: (url: string, body: unknown, signal?: AbortSignal) => track('PUT', url, body, signal),
      delete: (url: string, signal?: AbortSignal) => track('DELETE', url, undefined, signal),
    },
    listen: (topic: string, handler: (payload: unknown) => void) => {
      handlers.set(topic, [...(handlers.get(topic) ?? []), handler])
      return () => {
        handlers.set(topic, (handlers.get(topic) ?? []).filter(h => h !== handler))
      }
    },
    subscribe: () => () => {},
    confirm: () => Promise.resolve(true),
    uuid: () => `u${++uuids}`,
    isVisible: () => true,
  } as unknown as TileDeps

  const live = createLiveSource({
    input: 'main',
    source: {
      url: '/api/v1/dashboards/pages/p/points/queue',
      args: { base: 1 },
      refresh_ms: null,
      live_topic: null,
      live: { subscribe: { url: options.url ?? SUB }, ...(options.rate ? { stream: { max_rate_hz: options.rate } } : {}) },
    } as never,
    deps,
    apply: (result, seq) => applied.push({ result: result as Record<string, unknown>, seq }),
    report: (status, error) => reports.push({ status, error }),
    requestRead,
  })

  return {
    live,
    calls,
    applied,
    reports,
    requestRead,
    fire(topic: string, payload: unknown) {
      for (const handler of handlers.get(topic) ?? [])
        handler(payload)
    },
    listeners(topic: string) {
      return (handlers.get(topic) ?? []).length
    },
    methods() {
      return calls.map(c => c.method)
    },
    gets() {
      return calls.filter(c => c.method === 'GET')
    },
    /** The values of the results the controller got, in order. */
    values() {
      return applied.map(a => (a.result.data as { value?: number } | undefined)?.value)
    },
  }
}

type Rig = ReturnType<typeof rig>

function lastOf<T>(items: T[]): T | undefined {
  return items[items.length - 1]
}

const tick = (ms = 0) => vi.advanceTimersByTimeAsync(ms)

function envelope(value: number, extra: Record<string, unknown> = {}): Record<string, unknown> {
  return { point: 'queue', state: 'ready', data: { value }, computed_at: '2026-11-19T12:00:00Z', source_title: 'Queue', ...extra }
}

function subscribed(value: number, extra: Record<string, unknown> = {}): HttpResponse {
  return { status: 200, data: envelope(value, { subscription: 's1', topic: TOPIC, renew_ms: 30000, seq: 0, ...extra }) }
}

function renewed(value: number, seq = 0): HttpResponse {
  return subscribed(value, { seq })
}

function stream(seq: number, value: number): Record<string, unknown> {
  return { v: 1, kind: 'stream', seq, mode: 'replace', sent_at: '2026-11-19T12:00:01Z', data: { value } }
}

async function answer(call: Call, res: HttpResponse) {
  call.resolve(res)
  await tick()
}

/** Starts the source and answers the subscribe, so the next call is a renewal. */
async function running(r: Rig, value = 1, extra: Record<string, unknown> = {}) {
  r.live.start()
  await tick()
  await answer(r.calls[0], subscribed(value, extra))
}

beforeEach(() => {
  vi.useFakeTimers()
})
afterEach(() => {
  vi.useRealTimers()
})

describe('subscribing', () => {
  it('posts the arguments instead of a plain read, applies the result and listens on its topic', async () => {
    const r = rig()
    r.live.start()
    await tick()
    expect(r.calls).toHaveLength(1)
    expect(r.calls[0].method).toBe('POST')
    expect(r.calls[0].url).toBe(SUB)
    expect(r.calls[0].body).toEqual({ args: { base: 1 }, topic: TOPIC, alive: true })
    expect(r.requestRead).not.toHaveBeenCalled()
    expect(r.applied).toHaveLength(0)
    // the tile listens to its topic before it asks
    expect(r.listeners(TOPIC)).toBe(1)

    await answer(r.calls[0], subscribed(7))
    expect(r.values()).toEqual([7])
    expect(r.applied[0].seq).toBe(0)
    expect(r.listeners(TOPIC)).toBe(1)
    expect(r.listeners('@reconnect')).toBe(1)
    expect(r.requestRead).not.toHaveBeenCalled()
  })

  it('starts only once', async () => {
    const r = rig()
    r.live.start()
    r.live.start()
    await tick()
    expect(r.calls).toHaveLength(1)
  })

  it('shows the answer of a refused subscribe and tries again after a second', async () => {
    const r = rig()
    r.live.start()
    await tick()
    await answer(r.calls[0], { status: 403, data: { point: 'queue', state: 'denied', error: { code: 'denied', message: 'No' } } })
    expect(r.applied).toHaveLength(1)
    expect(r.applied[0].result.state).toBe('denied')
    expect(r.listeners(TOPIC)).toBe(0)
    await tick(BACKOFF_MS[0] - 1)
    expect(r.calls).toHaveLength(1)
    await tick(1)
    expect(r.calls).toHaveLength(2)
    expect(r.calls[1].method).toBe('POST')
  })

  it('reports an error when the subscribe cannot be reached, waits 1, 2, 2 seconds and then succeeds', async () => {
    const r = rig()
    r.live.start()
    await tick()
    r.calls[0].reject(new Error('offline'))
    await tick()
    expect(lastOf(r.reports)?.status).toBe('error')
    expect(lastOf(r.reports)?.error?.code).toBe('network_error')
    await tick(999)
    expect(r.calls).toHaveLength(1)
    await tick(1)
    expect(r.calls).toHaveLength(2)
    r.calls[1].reject(new Error('offline'))
    await tick(1999)
    expect(r.calls).toHaveLength(2)
    await tick(1)
    expect(r.calls).toHaveLength(3)
    r.calls[2].reject(new Error('offline'))
    await tick(1999)
    expect(r.calls).toHaveLength(3)
    await tick(1)
    expect(r.calls).toHaveLength(4)
    await answer(r.calls[3], subscribed(5))
    expect(r.values()).toEqual([5])
  })

  it('never waits longer than 30 seconds between attempts', async () => {
    const r = rig()
    r.live.start()
    await tick()
    let waited = 0
    for (let i = 0; i < 9; i++) {
      r.calls[i].resolve({ status: 404, data: { error: { code: 'not_found', message: 'x' } } })
      await tick()
      const wait = BACKOFF_MS[Math.min(i, BACKOFF_MS.length - 1)]
      await tick(wait - 1)
      expect(r.calls).toHaveLength(i + 1)
      await tick(1)
      expect(r.calls).toHaveLength(i + 2)
      waited = wait
    }
    expect(waited).toBe(30000)
  })

  it('an answer that carries no subscription is shown and followed by a new attempt', async () => {
    const r = rig()
    r.live.start()
    await tick()
    await answer(r.calls[0], { status: 200, data: envelope(3) })
    expect(r.values()).toEqual([3])
    expect(r.listeners(TOPIC)).toBe(0)
    await tick(1000)
    expect(r.calls).toHaveLength(2)
  })
})

describe('renewing', () => {
  it('renews with put every renew_ms, with the arguments, and applies each fresh result', async () => {
    const r = rig()
    await running(r, 1)
    await tick(29999)
    expect(r.calls).toHaveLength(1)
    await tick(1)
    expect(r.calls).toHaveLength(2)
    expect(r.calls[1].method).toBe('PUT')
    expect(r.calls[1].url).toBe(`${SUB}/s1`)
    expect(r.calls[1].body).toEqual({ args: { base: 1 }, alive: true })
    expect(lastOf(r.reports)?.status).toBe('refreshing')
    await answer(r.calls[1], renewed(2))
    expect(r.values()).toEqual([1, 2])
    await tick(30000)
    expect(r.calls).toHaveLength(3)
  })

  it('runs one read at a time: a renewal that falls due while one runs waits and runs once after it', async () => {
    const r = rig()
    await running(r, 1)
    await tick(30000)
    expect(r.calls).toHaveLength(2)
    // the socket reconnects twice while the renewal is still running
    r.fire('@reconnect', undefined)
    r.fire('@reconnect', undefined)
    await tick()
    expect(r.calls).toHaveLength(2)
    await answer(r.calls[1], renewed(2))
    expect(r.calls).toHaveLength(3)
    expect(r.calls[2].method).toBe('PUT')
    await tick(100)
    expect(r.calls).toHaveLength(3)
    await answer(r.calls[2], renewed(3))
    expect(r.values()).toEqual([1, 2, 3])
    expect(r.calls).toHaveLength(3)
  })

  it('renews at once when the WebSocket reconnects', async () => {
    const r = rig()
    await running(r, 1)
    await tick(5000)
    r.fire('@reconnect', undefined)
    await tick()
    expect(r.calls).toHaveLength(2)
    expect(r.calls[1].method).toBe('PUT')
  })

  it('tiles that subscribe together do not renew in the same second, and then keep their distance', async () => {
    let turn = 0
    vi.spyOn(Math, 'random').mockImplementation(() => (turn++ % 12) / 12)
    const rigs = Array.from({ length: 12 }, () => rig())
    for (const r of rigs)
      await running(r, 1)
    const started = Date.now()
    const first = new Map<Rig, number>()
    const second = new Map<Rig, number>()
    for (let ms = 0; ms < 61000; ms += 250) {
      await tick(250)
      for (const r of rigs) {
        if (!first.has(r) && r.calls.length === 2) {
          first.set(r, Date.now() - started)
          await answer(r.calls[1], renewed(2))
        }
        else if (first.has(r) && !second.has(r) && r.calls.length === 3) {
          second.set(r, Date.now() - started)
        }
      }
    }
    for (const times of [[...first.values()], [...second.values()]]) {
      expect(times).toHaveLength(12)
      expect(new Set(times.map(ms => Math.floor(ms / 1000))).size).toBe(12)
    }
    expect(Math.min(...first.values())).toBeGreaterThanOrEqual(15000)
    expect(Math.max(...first.values())).toBeLessThanOrEqual(30250)
    // only the first renewal is early: the next one comes a full renew_ms later
    for (const r of rigs)
      expect((second.get(r) ?? 0) - (first.get(r) ?? 0)).toBeGreaterThanOrEqual(29750)
  })

  it('tiles that renew together after a reconnect spread their next renewals again', async () => {
    const r = rig()
    await running(r, 1)
    r.fire('@reconnect', {})
    await tick()
    vi.mocked(Math.random).mockReturnValue(0.5)
    await answer(r.calls[1], renewed(2))
    await tick(22400)
    expect(r.calls).toHaveLength(2)
    await tick(200)
    expect(r.calls).toHaveLength(3)
  })

  it('a renewal that the server cannot check in time keeps the subscription and the data, shows no error, and runs again soon', async () => {
    const busy: HttpResponse = { status: 503, data: { error: { code: 'live_unavailable', message: 'Live updates are not available' } } }
    const r = rig()
    await running(r, 7)
    await tick(30000)
    await answer(r.calls[1], busy)
    expect(r.reports.map(x => x.status)).not.toContain('error')
    // no read was made, so nothing is applied: the reader only goes back to the state before the renewal
    expect(lastOf(r.reports)?.status).toBe('unchanged')
    expect(r.values()).toEqual([7])
    expect(r.listeners(TOPIC)).toBe(1)
    await tick(1000)
    expect(r.calls[2].method).toBe('PUT')
    await answer(r.calls[2], busy)
    expect(r.reports.map(x => x.status)).not.toContain('error')
    await tick(2000)
    expect(r.calls[3].method).toBe('PUT')
    // a fault that stays is shown, and the subscription still lives
    await answer(r.calls[3], busy)
    expect(lastOf(r.reports)?.status).toBe('error')
    expect(r.listeners(TOPIC)).toBe(1)
    await tick(4000)
    expect(r.methods()).toEqual(['POST', 'PUT', 'PUT', 'PUT', 'PUT'])
    await answer(r.calls[4], renewed(8))
    expect(lastOf(r.values())).toBe(8)
  })

  it('temporary faults leave a try at least every 4 s, so the subscription can still renew before it ends at 60 s', async () => {
    const r = rig()
    await running(r, 7)
    await tick(30000)
    const times: number[] = []
    for (let n = 1; n < 9; n++) {
      times.push(Date.now())
      await answer(r.calls[n], { status: 503, data: { error: { code: 'live_unavailable' } } })
      await tick(n === 1 ? 1000 : n === 2 ? 2000 : 4000)
      expect(r.calls).toHaveLength(n + 2)
    }
    expect(times.map(t => t - times[0])).toEqual([0, 1000, 3000, 7000, 11000, 15000, 19000, 23000])
  })

  it('a renewal that gets 404 drops the subscription and subscribes again at once, with a fresh sequence', async () => {
    const r = rig()
    await running(r, 1)
    r.fire(TOPIC, stream(7, 70))
    await tick(30000)
    expect(r.calls[1].method).toBe('PUT')
    await answer(r.calls[1], { status: 404, data: { error: { code: 'not_found', message: 'x' } } })
    expect(r.listeners(TOPIC)).toBe(0)
    expect(r.calls).toHaveLength(3)
    expect(r.calls[2].method).toBe('POST')
    // a message for the old subscription is ignored
    r.fire(TOPIC, stream(8, 80))
    await tick(1)
    const before = r.applied.length
    // the new subscription starts at seq 0 and is still applied: the numbers handed to the controller keep rising
    const maxBefore = Math.max(...r.applied.map(a => a.seq))
    await answer(r.calls[2], subscribed(5, { subscription: 's2', topic: 'dash:sub:u2', seq: 0 }))
    expect(r.applied.length).toBe(before + 1)
    expect(lastOf(r.applied)?.result.data).toEqual({ value: 5 })
    expect(lastOf(r.applied)?.seq).toBeGreaterThanOrEqual(maxBefore)
    r.fire('dash:sub:u2', stream(1, 6))
    await tick(100)
    expect(lastOf(r.values())).toBe(6)
    expect(lastOf(r.applied)?.seq).toBeGreaterThan(maxBefore)
  })

  it('waits 1, 2, 4 seconds between failed attempts to subscribe again after a 404', async () => {
    const r = rig()
    await running(r, 1)
    await tick(30000)
    await answer(r.calls[1], { status: 404, data: { error: { code: 'not_found', message: 'x' } } })
    expect(r.calls).toHaveLength(3)
    await answer(r.calls[2], { status: 404, data: { error: { code: 'not_found', message: 'x' } } })
    await tick(999)
    expect(r.calls).toHaveLength(3)
    await tick(1)
    expect(r.calls).toHaveLength(4)
    await answer(r.calls[3], { status: 404, data: { error: { code: 'not_found', message: 'x' } } })
    await tick(1999)
    expect(r.calls).toHaveLength(4)
    await tick(1)
    expect(r.calls).toHaveLength(5)
  })

  it('a denied renewal drops the data, ends the subscription and stops the messages', async () => {
    const r = rig()
    await running(r, 1)
    await tick(30000)
    await answer(r.calls[1], { status: 403, data: { point: 'queue', state: 'denied', error: { code: 'denied', message: 'No' } } })
    expect(lastOf(r.applied)?.result.state).toBe('denied')
    expect(r.listeners(TOPIC)).toBe(0)
    const count = r.applied.length
    r.fire(TOPIC, stream(1, 99))
    await tick(50)
    expect(r.applied).toHaveLength(count)
    // it subscribes again after the usual wait
    expect(r.calls).toHaveLength(2)
    await tick(1000)
    expect(r.calls).toHaveLength(3)
    expect(r.calls[2].method).toBe('POST')
  })

  it('a failed renewal shows the error and subscribes again after the usual wait', async () => {
    const r = rig()
    await running(r, 1)
    await tick(30000)
    await answer(r.calls[1], { status: 200, data: { point: 'queue', state: 'failed', error: { code: 'source_error', message: 'x' } } })
    expect(lastOf(r.applied)?.result.state).toBe('failed')
    expect(r.listeners(TOPIC)).toBe(0)
    await tick(1000)
    expect(lastOf(r.calls)?.method).toBe('POST')
  })

  it('a renewal that answers with data but no subscription (the page changed) subscribes again at once', async () => {
    const r = rig()
    await running(r, 1)
    await tick(30000)
    await answer(r.calls[1], { status: 200, data: envelope(9) })
    expect(lastOf(r.values())).toBe(9)
    expect(lastOf(r.calls)?.method).toBe('POST')
    expect(r.calls).toHaveLength(3)
  })

  it('a renewal that cannot be reached reports an error, keeps the subscription and tries again after a second', async () => {
    const r = rig()
    await running(r, 1)
    await tick(30000)
    r.calls[1].reject(new Error('offline'))
    await tick()
    expect(lastOf(r.reports)?.status).toBe('error')
    expect(r.listeners(TOPIC)).toBe(1)
    await tick(1000)
    expect(r.calls).toHaveLength(3)
    expect(r.calls[2].method).toBe('PUT')
    await answer(r.calls[2], renewed(4))
    expect(lastOf(r.values())).toBe(4)
  })
})

describe('the order of data', () => {
  it('applies a message only when its seq is higher than the last, so a repeated or older message is ignored', async () => {
    const r = rig({ rate: 1000 })
    await running(r, 1)
    r.fire(TOPIC, stream(1, 10))
    await tick(10)
    r.fire(TOPIC, stream(1, 11))
    r.fire(TOPIC, stream(3, 30))
    await tick(10)
    r.fire(TOPIC, stream(2, 20))
    await tick(10)
    expect(r.values()).toEqual([1, 10, 30])
  })

  it('applies a read result when its S is at least the last seq and ignores its data when S is lower', async () => {
    const r = rig({ rate: 1000 })
    await running(r, 1)
    r.fire(TOPIC, stream(5, 50))
    await tick(10)
    await tick(30000)
    // S = 3 is older than the message that is shown: the data is not applied, the shown data stays
    await answer(r.calls[1], renewed(33, 3))
    expect(lastOf(r.values())).toBe(50)
    expect(lastOf(r.applied)?.seq).toBeGreaterThanOrEqual(r.applied[r.applied.length - 2]?.seq ?? 0)
    // the renewal counted: the next one is scheduled, and the refreshing mark is cleared by re-applying the shown data
    await tick(30000)
    expect(r.calls).toHaveLength(3)
    // S equal to the last applies
    await answer(r.calls[2], renewed(55, 5))
    expect(lastOf(r.values())).toBe(55)
    // and a message with seq 5 is now old
    r.fire(TOPIC, stream(5, 56))
    await tick(10)
    expect(lastOf(r.values())).toBe(55)
  })

  it('a message that arrives while a renewal runs is applied at once, and the older result of that renewal is ignored', async () => {
    const r = rig({ rate: 1000 })
    await running(r, 1)
    await tick(30000)
    r.fire(TOPIC, stream(4, 40))
    await tick(10)
    expect(lastOf(r.values())).toBe(40)
    await answer(r.calls[1], renewed(99, 3))
    expect(lastOf(r.values())).toBe(40)
    expect(r.values()).not.toContain(99)
  })

  it('a renewal and a signal read with the same S that answer in reverse order: the later read keeps its data', async () => {
    const r = rig()
    await running(r, 1)
    await tick(30000)
    // the renewal is out (number 2); a signal then asks for a plain read (number 3)
    expect(r.methods()).toEqual(['POST', 'PUT'])
    r.fire(TOPIC, { v: 1, kind: 'signal', seq: 1 })
    await tick(LIVE_JOIN_MS)
    expect(r.gets()).toHaveLength(1)
    // the later read answers first, the renewal late: its number is lower, so its data is ignored
    await answer(r.gets()[0], { status: 200, data: envelope(22) })
    expect(lastOf(r.values())).toBe(22)
    const count = r.applied.length
    await answer(r.calls[1], renewed(11, 0))
    expect(lastOf(r.values())).toBe(22)
    expect(r.applied.slice(count).every(a => (a.result.data as { value: number }).value === 22)).toBe(true)
  })

  it('a renewal with no answer is reported and aborted at the deadline, and the retry follows', async () => {
    const r = rig()
    await running(r, 1)
    await tick(30000)
    expect(r.calls).toHaveLength(2)
    await tick(READ_TIMEOUT_MS)
    expect(lastOf(r.reports)?.error?.code).toBe('timeout')
    expect(r.calls[1].signal?.aborted).toBe(true)
    // the aborted request has settled, so the retry runs after the first wait, and only one is out
    await tick(1000)
    expect(r.methods()).toEqual(['POST', 'PUT', 'PUT'])
    await answer(r.calls[2], renewed(13, 0))
    expect(lastOf(r.values())).toBe(13)
    await tick(100)
    expect(r.calls).toHaveLength(3)
    // and the renewals go on every renew_ms
    await tick(30000)
    expect(r.calls).toHaveLength(4)
  })

  it('a reconnect while a renewal has no answer renews once the request has been aborted', async () => {
    const r = rig()
    await running(r, 1)
    await tick(30000)
    r.fire('@reconnect', undefined)
    await tick(READ_TIMEOUT_MS)
    // the aborted renewal has settled; the queued renewal runs at once, not twice
    expect(r.methods()).toEqual(['POST', 'PUT', 'PUT'])
    await answer(r.calls[2], renewed(14, 0))
    expect(lastOf(r.values())).toBe(14)
    await tick(100)
    expect(r.calls).toHaveLength(3)
  })

  it('a transport that ignores the abort is given up on after the grace time, and its late answer changes nothing', async () => {
    const r = rig({ ignoreAbort: true })
    await running(r, 1)
    await tick(30000)
    await tick(READ_TIMEOUT_MS)
    expect(r.calls[1].signal?.aborted).toBe(true)
    // still out, so there is no second request yet
    await tick(1000)
    expect(r.methods()).toEqual(['POST', 'PUT'])
    await tick(ABORT_GRACE_MS)
    expect(r.methods()).toEqual(['POST', 'PUT', 'PUT'])
    await answer(r.calls[2], renewed(15, 0))
    expect(lastOf(r.values())).toBe(15)
    // the abandoned request answers at last: not shown
    const count = r.applied.length
    await answer(r.calls[1], renewed(11, 0))
    expect(r.applied).toHaveLength(count)
  })

  it('a renewal that fails after the timeout starts the retry once', async () => {
    const r = rig({ ignoreAbort: true })
    await running(r, 1)
    await tick(30000)
    await tick(READ_TIMEOUT_MS)
    r.calls[1].reject(new Error('reset'))
    await tick(1000)
    expect(r.methods()).toEqual(['POST', 'PUT', 'PUT'])
  })

  it('a stream_error is not cleared by a renewal that is older by sequence, and a newer one replaces it', async () => {
    const r = rig({ rate: 1000 })
    await running(r, 1)
    await tick(5)
    r.fire(TOPIC, stream(1, 10))
    await tick(10)
    await tick(30000)
    // the renewal started at S = 1; then the error (seq 2) arrives while it runs
    r.fire(TOPIC, { v: 1, kind: 'stream_error', seq: 2, error: { code: 'format_mismatch', input: 'main', field: 'value' } })
    const before = r.applied.length
    await answer(r.calls[1], renewed(55, 1))
    // the older result is ignored, and the error is put back instead of the shown data
    expect(r.applied).toHaveLength(before)
    expect(r.values()).not.toContain(55)
    expect(lastOf(r.reports)?.status).toBe('error')
    expect(lastOf(r.reports)?.error?.field).toBe('value')
    // a renewal that started after the error is newer, and shows data again
    await tick(30000)
    const put = r.calls.filter(c => c.method === 'PUT')[1]
    await answer(put, renewed(66, 2))
    expect(lastOf(r.values())).toBe(66)
  })

  it('a message that arrives before the next renewal result is checked by the same rules', async () => {
    const r = rig({ rate: 1000 })
    await running(r, 1, { seq: 2 })
    // the subscribe result is labelled 2; a message with seq 2 is old, seq 3 is new
    r.fire(TOPIC, stream(2, 20))
    r.fire(TOPIC, stream(3, 30))
    await tick(10)
    expect(r.values()).toEqual([1, 30])
  })

  it('a message that arrives before the subscribe answer is kept and checked by the same rules afterwards', async () => {
    const r = rig({ rate: 1000 })
    r.live.start()
    await tick()
    // the tile already listens, so these arrive before the answer
    r.fire(TOPIC, stream(4, 40))
    r.fire(TOPIC, stream(7, 70))
    r.fire(TOPIC, stream(6, 60))
    expect(r.applied).toHaveLength(0)
    await answer(r.calls[0], subscribed(5, { seq: 5 }))
    await tick(10)
    // the result (S = 5) is applied first, seq 4 is older than it, seq 7 is newer, seq 6 is older than 7
    expect(r.values()).toEqual([5, 70])
  })

  it('uses the topic the engine answers with when it is not the one the tile chose', async () => {
    const r = rig({ rate: 1000 })
    r.live.start()
    await tick()
    await answer(r.calls[0], subscribed(1, { topic: 'dash:sub:server' }))
    expect(r.listeners(TOPIC)).toBe(0)
    expect(r.listeners('dash:sub:server')).toBe(1)
    r.fire('dash:sub:server', stream(1, 9))
    await tick(10)
    expect(lastOf(r.values())).toBe(9)
  })

  it('a stream_error cancels a result that waits for the next draw', async () => {
    const r = rig({ rate: 2 })
    await running(r, 1)
    await tick(600)
    r.fire(TOPIC, stream(1, 10))
    await tick(10)
    r.fire(TOPIC, stream(2, 20))
    r.fire(TOPIC, { v: 1, kind: 'stream_error', seq: 3, error: { code: 'format_mismatch', input: 'main', field: 'value' } })
    await tick(1000)
    expect(r.values()).toEqual([1, 10])
    expect(lastOf(r.reports)?.status).toBe('error')
  })
})

describe('a denied signal read', () => {
  const denied = { status: 403, data: { point: 'queue', state: 'denied', error: { code: 'denied', message: 'No' } } }

  it('shows denied, ends the subscription and the listener, and a later push does not replace it', async () => {
    const r = rig()
    await running(r, 1)
    r.fire(TOPIC, { v: 1, kind: 'signal', seq: 1 })
    await tick(LIVE_JOIN_MS)
    expect(r.gets()).toHaveLength(1)
    // a stream message that waits for its draw is cancelled too
    await answer(r.gets()[0], denied)
    expect(lastOf(r.applied)?.result.state).toBe('denied')
    expect(r.listeners(TOPIC)).toBe(0)
    expect(r.listeners('@reconnect')).toBe(0)
    // the subscription is ended on the server
    expect(r.calls.some(c => c.method === 'DELETE' && c.url.includes('/s1'))).toBe(true)
    const count = r.applied.length
    r.fire(TOPIC, stream(2, 99))
    r.fire(TOPIC, { v: 1, kind: 'signal', seq: 3 })
    await tick(5000)
    expect(r.applied).toHaveLength(count)
    expect(lastOf(r.applied)?.result.state).toBe('denied')
    expect(r.gets()).toHaveLength(1)
    // no renewal and no new subscribe follow
    await tick(60000)
    expect(r.calls.filter(c => c.method === 'PUT' || c.method === 'POST')).toHaveLength(1)
  })

  it('drops a stream result that waited for its draw', async () => {
    const r = rig({ rate: 1 })
    await running(r, 1)
    r.fire(TOPIC, stream(1, 2))
    r.fire(TOPIC, stream(2, 3))
    r.fire(TOPIC, { v: 1, kind: 'signal', seq: 3 })
    await tick(LIVE_JOIN_MS)
    await answer(r.gets()[0], denied)
    const count = r.applied.length
    expect(lastOf(r.applied)?.result.state).toBe('denied')
    await tick(5000)
    expect(r.applied).toHaveLength(count)
  })

  it('a failed signal read, which is not a refusal, keeps the subscription', async () => {
    const r = rig()
    await running(r, 1)
    r.fire(TOPIC, { v: 1, kind: 'signal', seq: 1 })
    await tick(LIVE_JOIN_MS)
    await answer(r.gets()[0], { status: 200, data: { point: 'queue', state: 'failed', error: { code: 'source_error', message: 'x' } } })
    expect(lastOf(r.applied)?.result.state).toBe('failed')
    expect(r.listeners(TOPIC)).toBe(1)
    r.fire(TOPIC, stream(2, 5))
    await tick(200)
    expect(lastOf(r.applied)?.result.state).toBe('ready')
  })
})

describe('signals', () => {
  it('joins signals within 250 ms into one plain read', async () => {
    const r = rig()
    await running(r, 1)
    for (let i = 1; i <= 10; i++) {
      r.fire(TOPIC, { v: 1, kind: 'signal', seq: i })
      await tick(20)
    }
    expect(r.gets()).toHaveLength(0)
    await tick(LIVE_JOIN_MS)
    expect(r.gets()).toHaveLength(1)
    expect(r.gets()[0].url.startsWith('/api/v1/dashboards/pages/p/points/queue?args=')).toBe(true)
    await answer(r.gets()[0], { status: 200, data: envelope(5) })
    expect(lastOf(r.values())).toBe(5)
    await tick(1000)
    expect(r.gets()).toHaveLength(1)
    // the next signal starts a new read
    r.fire(TOPIC, { v: 1, kind: 'signal', seq: 11 })
    await tick(LIVE_JOIN_MS)
    expect(r.gets()).toHaveLength(2)
  })

  it('ignores an older or repeated signal and a message of a version it does not know', async () => {
    const r = rig()
    await running(r, 1)
    r.fire(TOPIC, { v: 1, kind: 'signal', seq: 5 })
    await tick(LIVE_JOIN_MS)
    expect(r.gets()).toHaveLength(1)
    await answer(r.gets()[0], { status: 200, data: envelope(2) })
    r.fire(TOPIC, { v: 1, kind: 'signal', seq: 5 })
    r.fire(TOPIC, { v: 1, kind: 'signal', seq: 4 })
    r.fire(TOPIC, { v: 2, kind: 'signal', seq: 9 })
    r.fire(TOPIC, { v: 1, kind: 'wave', seq: 9 })
    await tick(LIVE_JOIN_MS * 2)
    expect(r.gets()).toHaveLength(1)
  })

  it('treats the empty message of version 0.0.1 as a signal', async () => {
    const r = rig()
    await running(r, 1)
    r.fire(TOPIC, {})
    await tick(LIVE_JOIN_MS)
    expect(r.gets()).toHaveLength(1)
  })

  it('makes no plain read for a stream message', async () => {
    const r = rig({ rate: 1000 })
    await running(r, 1)
    r.fire(TOPIC, stream(1, 2))
    await tick(LIVE_JOIN_MS * 2)
    expect(r.gets()).toHaveLength(0)
    expect(r.requestRead).not.toHaveBeenCalled()
  })

  it('a plain read that is older than a message that came meanwhile is ignored, and a late renewal cannot replay it', async () => {
    const r = rig({ rate: 1000 })
    await running(r, 1)
    await tick(5)
    r.fire(TOPIC, { v: 1, kind: 'signal', seq: 1 })
    await tick(LIVE_JOIN_MS)
    expect(r.gets()).toHaveLength(1)
    // while the read is out, a message with newer data arrives
    r.fire(TOPIC, stream(2, 200))
    await tick(10)
    expect(lastOf(r.values())).toBe(200)
    await answer(r.gets()[0], { status: 200, data: envelope(150) })
    expect(r.values()).not.toContain(150)
    // a renewal due now answers with S = 1: older than the message, so the shown data is put back
    await tick(30000)
    const put = r.calls.filter(c => c.method === 'PUT')[0]
    await answer(put, renewed(120, 1))
    expect(r.values()).not.toContain(120)
    expect(lastOf(r.values())).toBe(200)
  })

  it('an unanswered signal read is reported and aborted at the deadline, and the retry makes a working one', async () => {
    const r = rig()
    await running(r, 1)
    r.fire(TOPIC, { v: 1, kind: 'signal', seq: 1 })
    await tick(LIVE_JOIN_MS)
    expect(r.gets()).toHaveLength(1)
    await tick(READ_TIMEOUT_MS)
    expect(lastOf(r.reports)?.error?.code).toBe('timeout')
    expect(r.gets()[0].signal?.aborted).toBe(true)
    r.fire(TOPIC, { v: 1, kind: 'signal', seq: 2 })
    await tick(LIVE_JOIN_MS)
    // the failed read waits 1 s to be tried again: the signal does not end that wait, the retry reads
    expect(r.gets()).toHaveLength(1)
    await tick(BACKOFF_MS[0] - LIVE_JOIN_MS)
    expect(r.gets()).toHaveLength(2)
    await answer(r.gets()[1], { status: 200, data: envelope(8) })
    expect(lastOf(r.values())).toBe(8)
  })

  it('a signal read that ignores the abort is given up on, and does not block later ones', async () => {
    const r = rig({ ignoreAbort: true })
    await running(r, 1)
    r.fire(TOPIC, { v: 1, kind: 'signal', seq: 1 })
    await tick(LIVE_JOIN_MS)
    await tick(READ_TIMEOUT_MS + ABORT_GRACE_MS)
    r.fire(TOPIC, { v: 1, kind: 'signal', seq: 2 })
    await tick(LIVE_JOIN_MS)
    // the given-up read waits 1 s to be tried again: the signal does not end that wait, the retry reads
    expect(r.gets()).toHaveLength(1)
    await tick(BACKOFF_MS[0] - LIVE_JOIN_MS)
    expect(r.gets()).toHaveLength(2)
    await answer(r.gets()[1], { status: 200, data: envelope(9) })
    expect(lastOf(r.values())).toBe(9)
    const count = r.applied.length
    await answer(r.gets()[0], { status: 200, data: envelope(1) })
    expect(r.applied).toHaveLength(count)
  })

  it('a signal read that is out when the subscription is dropped is aborted, and does not block the new subscription', async () => {
    const r = rig()
    r.live.start()
    await answer(r.calls[0], subscribed(1, { renew_ms: 1000 }))
    r.fire(TOPIC, { v: 1, kind: 'signal', seq: 1 })
    await tick(LIVE_JOIN_MS)
    expect(r.gets()).toHaveLength(1)
    await tick(1000 - LIVE_JOIN_MS)
    // the renewal finds no subscription: the source subscribes again
    await answer(r.calls.filter(c => c.method === 'PUT')[0], { status: 404, data: { error: { code: 'not_found', message: 'x' } } })
    expect(r.gets()[0].signal?.aborted).toBe(true)
    const post = lastOf(r.calls)
    expect(post?.method).toBe('POST')
    await answer(post as Call, subscribed(3, { topic: 'dash:sub:u2' }))
    r.fire('dash:sub:u2', { v: 1, kind: 'signal', seq: 1 })
    await tick(LIVE_JOIN_MS)
    expect(r.gets()).toHaveLength(2)
  })

  it('a failed signal read retries with backoff and keeps the subscription', async () => {
    const r = rig()
    await running(r, 1)
    r.fire(TOPIC, { v: 1, kind: 'signal', seq: 1 })
    await tick(LIVE_JOIN_MS)
    r.gets()[0].reject(new Error('offline'))
    await tick()
    expect(lastOf(r.reports)?.status).toBe('error')
    expect(r.listeners(TOPIC)).toBe(1)
    await tick(999)
    expect(r.gets()).toHaveLength(1)
    await tick(1)
    await answer(r.gets()[1], { status: 429, data: { state: 'failed' } })
    await tick(1999)
    expect(r.gets()).toHaveLength(2)
    await tick(1)
    await answer(r.gets()[2], { status: 200, data: envelope(9) })
    expect(lastOf(r.values())).toBe(9)
    r.live.stop()
  })

  it('a signal does not end the wait of a failed signal read: the reads come 1, 2, 4 and 8 s apart, whatever the signals', async () => {
    const r = rig()
    await running(r, 1)
    const times: number[] = []
    const start = Date.now()
    let seq = 0
    // a signal every 250 ms for 20 s. Each read that has started is failed at once, and the time of its start is noted.
    for (let i = 0; i < 80; i++) {
      r.fire(TOPIC, { v: 1, kind: 'signal', seq: ++seq })
      await tick(LIVE_JOIN_MS)
      for (const call of r.gets().slice(times.length)) {
        times.push(Date.now() - start)
        call.reject(new Error('offline'))
      }
      await tick()
    }
    // the first read comes LIVE_JOIN_MS after the first signal, and each later one after its wait
    expect(times).toEqual([250, 1250, 3250, 7250, 15250])
    r.live.stop()
  })

  it('a signal just before the deadline of the retry is covered by the retry: no second read follows', async () => {
    const r = rig()
    await running(r, 1)
    r.fire(TOPIC, { v: 1, kind: 'signal', seq: 1 })
    await tick(LIVE_JOIN_MS)
    // the read fails at 250 ms, so the retry is due at 1250 ms
    r.gets()[0].reject(new Error('offline'))
    await tick(900)
    // a signal at 1150 ms starts the join, which would read at 1400 ms
    r.fire(TOPIC, { v: 1, kind: 'signal', seq: 2 })
    await tick(100)
    expect(r.gets()).toHaveLength(2)
    await answer(r.gets()[1], { status: 200, data: envelope(7) })
    await tick(10_000)
    expect(r.gets()).toHaveLength(2)
    expect(lastOf(r.values())).toBe(7)
    r.live.stop()
  })

  it('a signal that comes while a signal read is out is served after it ends well, once', async () => {
    const r = rig()
    await running(r, 1)
    r.fire(TOPIC, { v: 1, kind: 'signal', seq: 1 })
    await tick(LIVE_JOIN_MS)
    expect(r.gets()).toHaveLength(1)
    for (let seq = 2; seq <= 4; seq++) {
      r.fire(TOPIC, { v: 1, kind: 'signal', seq })
      await tick(LIVE_JOIN_MS)
    }
    // the read is not aborted, and nothing else starts while it is out
    expect(r.gets()).toHaveLength(1)
    expect(r.gets()[0].signal?.aborted).toBe(false)
    await answer(r.gets()[0], { status: 200, data: envelope(5) })
    expect(r.gets()).toHaveLength(2)
    await answer(r.gets()[1], { status: 200, data: envelope(6) })
    expect(lastOf(r.values())).toBe(6)
    await tick(10_000)
    expect(r.gets()).toHaveLength(2)
    r.live.stop()
  })

  it('a signal that comes while a signal read is out does not read again at once when that read fails: the retry waits', async () => {
    const r = rig()
    await running(r, 1)
    r.fire(TOPIC, { v: 1, kind: 'signal', seq: 1 })
    await tick(LIVE_JOIN_MS)
    r.fire(TOPIC, { v: 1, kind: 'signal', seq: 2 })
    await tick(LIVE_JOIN_MS)
    r.gets()[0].reject(new Error('offline'))
    await tick()
    expect(r.gets()).toHaveLength(1)
    await tick(BACKOFF_MS[0] - 1)
    expect(r.gets()).toHaveLength(1)
    await tick(1)
    expect(r.gets()).toHaveLength(2)
    r.live.stop()
  })
})

describe('stream messages', () => {
  it('swaps in the result without a read, and shows the time of the message', async () => {
    const r = rig({ rate: 1000 })
    await running(r, 1)
    await tick(5)
    r.fire(TOPIC, stream(1, 42))
    await tick()
    const last = lastOf(r.applied)
    expect(last?.result.state).toBe('ready')
    expect(last?.result.data).toEqual({ value: 42 })
    expect(last?.result.computed_at).toBe('2026-11-19T12:00:01Z')
    expect(last?.result.source_title).toBe('Queue')
    expect(r.calls).toHaveLength(1)
  })

  it('draws at most max_rate_hz times a second and draws the newest result last', async () => {
    const r = rig({ rate: 5 })
    await running(r, 1)
    await tick(300)
    r.fire(TOPIC, stream(1, 10))
    for (let i = 2; i <= 9; i++) {
      await tick(10)
      r.fire(TOPIC, stream(i, i * 10))
    }
    // the first is drawn at once, the others wait for the next draw
    expect(r.values()).toEqual([1, 10])
    await tick(300)
    expect(r.values()).toEqual([1, 10, 90])
    // a quiet second later the next message is drawn at once
    await tick(1000)
    r.fire(TOPIC, stream(10, 100))
    await tick()
    expect(lastOf(r.values())).toBe(100)
  })

  it('draws ten times a second when the tile gives no rate', async () => {
    const r = rig()
    await running(r, 1)
    await tick(200)
    r.fire(TOPIC, stream(1, 10))
    r.fire(TOPIC, stream(2, 20))
    await tick(99)
    expect(r.values()).toEqual([1, 10])
    await tick(1)
    expect(r.values()).toEqual([1, 10, 20])
  })

  it('a read result replaces a result that waits for the next draw only when it is not older', async () => {
    const r = rig({ rate: 2 })
    await running(r, 1)
    r.fire(TOPIC, stream(1, 10))
    r.fire(TOPIC, stream(2, 20))
    await tick(30000)
    // the renewal is labelled 1: older than the message that waits, so its data is ignored
    await answer(r.calls[1], renewed(15, 1))
    expect(r.values()).not.toContain(15)
    await tick(500)
    expect(lastOf(r.values())).toBe(20)
  })

  it('reads a result that holds empty cells from data_json, and shows an empty frame as empty', async () => {
    const r = rig({ rate: 1000 })
    await running(r, 1)
    await tick(5)
    r.fire(TOPIC, { v: 1, kind: 'stream', seq: 1, mode: 'replace', sent_at: '2026-11-19T12:00:01Z', data_json: '{"rows":[[null,1]]}' })
    await tick()
    expect(lastOf(r.applied)?.result.data).toEqual({ rows: [[null, 1]] })
    r.fire(TOPIC, { v: 1, kind: 'stream', seq: 2, mode: 'replace', sent_at: '2026-11-19T12:00:02Z', data: { schema: 'kickside.dashboard_frame', fields: [], rows: [] } })
    await tick(10)
    expect(lastOf(r.applied)?.result.state).toBe('empty')
  })

  it('reports an error for a result it cannot read, and goes on with the next message', async () => {
    const r = rig({ rate: 1000 })
    await running(r, 1)
    await tick(5)
    r.fire(TOPIC, { v: 1, kind: 'stream', seq: 1, mode: 'replace', data_json: '{not json' })
    await tick()
    expect(lastOf(r.reports)?.status).toBe('error')
    r.fire(TOPIC, stream(2, 8))
    await tick(5)
    expect(lastOf(r.values())).toBe(8)
  })

  it('a stream_error reports a data error with the input and field, keeps the last value, and follows the sequence rule', async () => {
    const r = rig({ rate: 1000 })
    await running(r, 1)
    r.fire(TOPIC, stream(1, 10))
    await tick(10)
    r.fire(TOPIC, { v: 1, kind: 'stream_error', seq: 2, error: { code: 'format_mismatch', input: 'main', field: 'value' } })
    await tick()
    const report = lastOf(r.reports)
    expect(report?.status).toBe('error')
    expect(report?.error?.code).toBe('format_mismatch')
    expect(report?.error?.input).toBe('main')
    expect(report?.error?.field).toBe('value')
    expect(lastOf(r.values())).toBe(10)
    // an older error is ignored
    const count = r.reports.length
    r.fire(TOPIC, { v: 1, kind: 'stream_error', seq: 2, error: { code: 'format_mismatch', input: 'main', field: 'value' } })
    expect(r.reports).toHaveLength(count)
    // the next good message shows data again
    r.fire(TOPIC, stream(3, 30))
    await tick(10)
    expect(lastOf(r.values())).toBe(30)
  })
})

describe('ending', () => {
  it('stop ends the subscription on the server, stops listening and stops every timer', async () => {
    const r = rig()
    await running(r, 1)
    r.live.stop()
    await tick()
    const del = lastOf(r.calls)
    expect(del?.method).toBe('DELETE')
    expect(del?.url).toBe(`${SUB}/s1?args=${encodeURIComponent(JSON.stringify({ base: 1 }))}`)
    expect(r.listeners(TOPIC)).toBe(0)
    expect(r.listeners('@reconnect')).toBe(0)
    const count = r.calls.length
    r.fire(TOPIC, { v: 1, kind: 'signal', seq: 1 })
    await tick(120000)
    expect(r.calls).toHaveLength(count)
    expect(r.requestRead).not.toHaveBeenCalled()
  })

  it('stop twice ends it once', async () => {
    const r = rig()
    await running(r, 1)
    r.live.stop()
    r.live.stop()
    await tick()
    expect(r.methods().filter(m => m === 'DELETE')).toHaveLength(1)
  })

  it('stop aborts a renewal that is out at once', async () => {
    const r = rig()
    await running(r, 1)
    await tick(30000)
    expect(r.calls[1].method).toBe('PUT')
    r.live.stop()
    expect(r.calls[1].signal?.aborted).toBe(true)
  })

  it('stop gives a subscribe that is out time to answer, so that its subscription can be ended, and then aborts it', async () => {
    const r = rig()
    r.live.start()
    await tick()
    r.live.stop()
    // The server may have registered the subscription already: the request is not cut at once.
    expect(r.calls[0].signal?.aborted).toBe(false)
    await tick(ABORT_GRACE_MS)
    expect(r.calls[0].signal?.aborted).toBe(true)
    await tick(READ_TIMEOUT_MS)
    expect(r.calls).toHaveLength(1)
  })

  it('the answer of a subscribe that stop did not cut is ended on the server, with nothing shown', async () => {
    const r = rig()
    r.live.start()
    await tick()
    r.live.stop()
    await answer(r.calls[0], subscribed(1, { subscription: 'orphan1' }))
    expect(r.calls).toHaveLength(2)
    expect(r.calls[1].method).toBe('DELETE')
    expect(r.calls[1].url.startsWith(`${SUB}/orphan1`)).toBe(true)
    expect(r.applied).toHaveLength(0)
    expect(r.listeners(TOPIC)).toBe(0)
  })

  it('a subscribe that was still running when the tile stopped is ended when its answer arrives', async () => {
    const r = rig({ ignoreAbort: true })
    r.live.start()
    await tick()
    r.live.stop()
    await tick()
    expect(r.methods()).toEqual(['POST'])
    await answer(r.calls[0], subscribed(1, { subscription: 'late' }))
    expect(r.calls).toHaveLength(2)
    expect(r.calls[1].method).toBe('DELETE')
    expect(r.calls[1].url.startsWith(`${SUB}/late`)).toBe(true)
    expect(r.applied).toHaveLength(0)
    expect(r.listeners(TOPIC)).toBe(0)
  })

  it('the request that ends a late subscription has a deadline: it is aborted after the grace time, so nothing stays pending', async () => {
    const r = rig()
    r.live.start()
    await tick()
    r.live.stop()
    await answer(r.calls[0], subscribed(1, { subscription: 'late2' }))
    const end = r.calls[1]
    expect(end.method).toBe('DELETE')
    expect(end.signal?.aborted).toBe(false)
    await tick(ABORT_GRACE_MS)
    expect(end.signal?.aborted).toBe(true)
  })

  it('a request that ends a subscription and is answered in time is not aborted afterwards', async () => {
    const r = rig()
    r.live.start()
    await tick()
    r.live.stop()
    await answer(r.calls[0], subscribed(1, { subscription: 'late3' }))
    const end = r.calls[1]
    await answer(end, { status: 200, data: { ended: true } })
    await tick(ABORT_GRACE_MS)
    expect(end.signal?.aborted).toBe(false)
  })

  it('a renewal that was running when the tile stopped changes nothing', async () => {
    const r = rig()
    await running(r, 1)
    await tick(30000)
    r.live.stop()
    await tick()
    const count = r.applied.length
    await answer(r.calls[1], renewed(5))
    expect(r.applied).toHaveLength(count)
  })

  it('does not start after stop', async () => {
    const r = rig()
    r.live.stop()
    r.live.start()
    await tick()
    expect(r.calls).toHaveLength(0)
  })
})

describe('a subscribe that gets no answer', () => {
  it('is reported and aborted at the deadline, and the retry subscribes again with a new topic', async () => {
    const r = rig()
    r.live.start()
    await tick()
    await tick(READ_TIMEOUT_MS)
    expect(lastOf(r.reports)?.error?.code).toBe('timeout')
    expect(r.calls[0].signal?.aborted).toBe(true)
    expect(r.listeners(TOPIC)).toBe(0)
    await tick(1000)
    expect(r.methods()).toEqual(['POST', 'POST'])
    expect(r.listeners('dash:sub:u2')).toBe(1)
    // recovery: the second attempt works and the tile shows data
    await answer(r.calls[1], subscribed(4, { topic: 'dash:sub:u2' }))
    expect(lastOf(r.values())).toBe(4)
    await tick(30000)
    expect(lastOf(r.calls)?.method).toBe('PUT')
  })

  it('a transport that ignores the abort is given up on, the retry runs, and the late answer ends the subscription it carries', async () => {
    const r = rig({ ignoreAbort: true })
    r.live.start()
    await tick()
    await tick(READ_TIMEOUT_MS + ABORT_GRACE_MS)
    await tick(1000)
    expect(r.methods()).toEqual(['POST', 'POST'])
    await answer(r.calls[1], subscribed(2, { subscription: 's2', topic: 'dash:sub:u2' }))
    expect(lastOf(r.values())).toBe(2)
    // the first request answers at last, with another subscription: it is ended, its data is not shown
    await answer(r.calls[0], subscribed(1, { subscription: 's1' }))
    expect(r.values()).toEqual([2])
    const del = lastOf(r.calls)
    expect(del?.method).toBe('DELETE')
    expect(del?.url.startsWith(`${SUB}/s1`)).toBe(true)
  })

  it('stop clears the local deadline, so nothing is reported after it', async () => {
    const r = rig()
    r.live.start()
    await tick()
    r.live.stop()
    const count = r.reports.length
    await tick(READ_TIMEOUT_MS * 3)
    expect(r.reports).toHaveLength(count)
    expect(r.calls).toHaveLength(1)
  })
})

describe('a page that turned the stream off for the tile', () => {
  const OFF = `${SUB}?stream=0`

  it('keeps the query in the subscribe, renewal and end urls', async () => {
    const r = rig({ url: OFF })
    r.live.start()
    await tick()
    expect(r.calls[0].url).toBe(OFF)
    await answer(r.calls[0], subscribed(1))
    await tick(30000)
    expect(r.calls[1].method).toBe('PUT')
    expect(r.calls[1].url).toBe(`${SUB}/s1?stream=0`)
    await answer(r.calls[1], renewed(2))
    r.live.stop()
    await tick()
    const del = lastOf(r.calls)
    expect(del?.url).toBe(`${SUB}/s1?stream=0&args=${encodeURIComponent(JSON.stringify({ base: 1 }))}`)
  })

  it('still follows signals with plain reads', async () => {
    const r = rig({ url: OFF })
    await running(r, 1)
    r.fire(TOPIC, { v: 1, kind: 'signal', seq: 1 })
    await tick(LIVE_JOIN_MS)
    expect(r.gets()).toHaveLength(1)
  })
})
