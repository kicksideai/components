// SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import { createTileController } from '../package/controller.ts'
import { parseTileAttributes } from '../package/attrs.ts'
import { createInputReader } from '../package/reader.ts'
import type { DataSource, HttpResponse, InputState, ReadTrace, TileDeps, TileHttp } from '../package/types.ts'

// RC1-14 (request lifecycle) and the `denied` rule of RC1-05: every read ends with exactly one outcome,
// a superseded read never shows its result, and `denied` drops every response still in flight.

beforeEach(() => vi.useFakeTimers())
afterEach(() => vi.useRealTimers())

const tick = () => vi.advanceTimersByTimeAsync(0)

const SOURCE: DataSource = { url: '/pts/main', args: {}, refresh_ms: null, live_topic: null }

function ready(text: string): HttpResponse {
  return { status: 200, data: { state: 'ready', data: { text }, computed_at: '2026-11-19T12:00:00Z' } }
}

/** A transport whose reads the test settles by hand. It records the abort signal of each call. */
function manualHttp() {
  const calls: Array<{ url: string, signal?: AbortSignal, resolve: (r: HttpResponse) => void }> = []
  const http: TileHttp = {
    get: (url, signal) => new Promise((resolve) => { calls.push({ url, signal, resolve }) }),
    post: () => Promise.reject(new Error('unused')),
  }
  return { http, calls }
}

function readerSetup(extra: { readDeadlineMs?: number } = {}) {
  const { http, calls } = manualHttp()
  const traces: ReadTrace[] = []
  const states: InputState[] = []
  const reader = createInputReader('main', SOURCE, {
    http,
    subscribe: () => () => {},
    isVisible: () => true,
    trace: t => traces.push(t),
    ...extra,
  }, s => states.push(s))
  return { reader, calls, traces, states, last: () => states[states.length - 1] }
}

describe('denied drops every response still in flight', () => {
  it('keeps the data absent and the status denied when an older read resolves after report(denied)', async () => {
    const { reader, calls, last } = readerSetup()
    reader.start()
    calls[0].resolve(ready('first'))
    await tick()
    expect(last().data).toEqual({ text: 'first' })
    // A read from requestRead() is in flight when the live source reports that access ended.
    reader.read()
    expect(calls).toHaveLength(2)
    reader.report('denied')
    expect(last().status).toBe('denied')
    expect(last().data).toBeNull()
    calls[1].resolve(ready('old read that comes too late'))
    await tick()
    expect(last().status).toBe('denied')
    expect(last().data).toBeNull()
    expect(reader.state().data).toBeNull()
  })

  it('also drops a read that was started before a denied answer of a newer read', async () => {
    const { reader, calls, last, traces } = readerSetup()
    reader.start()
    reader.read()
    // The newer read (calls[1]) is denied; the older one resolves afterwards with data.
    calls[1].resolve({ status: 403, data: { state: 'denied', error: { code: 'denied', message: 'No.' } } })
    await tick()
    calls[0].resolve(ready('stale'))
    await tick()
    expect(last().status).toBe('denied')
    expect(last().data).toBeNull()
    expect(traces.map(t => [t.seq, t.outcome])).toEqual([[1, 'superseded'], [2, 'applied']])
  })
})

describe('each read ends with exactly one outcome', () => {
  it('a newer read supersedes the older one: its result never shows, even if it arrives first', async () => {
    const { reader, calls, traces, states, last } = readerSetup()
    reader.start()
    reader.read()
    expect(calls[0].signal?.aborted).toBe(true)
    // The older response arrives before the newer one: it is dropped, nothing shows yet.
    calls[0].resolve(ready('older'))
    await tick()
    expect(states.some(s => JSON.stringify(s.data).includes('older'))).toBe(false)
    calls[1].resolve(ready('newer'))
    await tick()
    expect(last().data).toEqual({ text: 'newer' })
    expect(traces.map(t => [t.seq, t.outcome])).toEqual([[1, 'superseded'], [2, 'applied']])
  })

  it('a disconnection cancels the read in flight and shows nothing afterwards', async () => {
    const { reader, calls, traces, states } = readerSetup()
    reader.start()
    reader.dispose()
    expect(calls[0].signal?.aborted).toBe(true)
    const before = states.length
    calls[0].resolve(ready('after disconnect'))
    await tick()
    expect(states).toHaveLength(before)
    expect(traces).toEqual([{ input: 'main', seq: 1, outcome: 'cancelled' }])
  })

  it('a passed deadline ends the read with a timeout error, and a late answer is ignored', async () => {
    const { reader, calls, traces, last } = readerSetup({ readDeadlineMs: 5000 })
    reader.start()
    await vi.advanceTimersByTimeAsync(5000)
    expect(calls[0].signal?.aborted).toBe(true)
    expect(last().status).toBe('error')
    expect(last().error?.code).toBe('timeout')
    calls[0].resolve(ready('late'))
    await tick()
    expect(last().status).toBe('error')
    expect(last().data).toBeNull()
    expect(traces).toEqual([{ input: 'main', seq: 1, outcome: 'deadline' }])
  })

  it('a read that finishes in time clears its deadline', async () => {
    const { reader, calls, traces, last } = readerSetup({ readDeadlineMs: 5000 })
    reader.start()
    calls[0].resolve(ready('quick'))
    await tick()
    await vi.advanceTimersByTimeAsync(10_000)
    expect(last().status).toBe('ready')
    expect(traces).toEqual([{ input: 'main', seq: 1, outcome: 'applied' }])
  })

  it('a result that a live source applies supersedes a plain read in flight', async () => {
    const { reader, calls, traces, last } = readerSetup()
    reader.start()
    reader.applyResult({ state: 'ready', data: { text: 'pushed' } }, 1)
    calls[0].resolve(ready('plain'))
    await tick()
    expect(last().data).toEqual({ text: 'pushed' })
    expect(traces).toEqual([{ input: 'main', seq: 1, outcome: 'superseded' }])
  })
})

function src(url: string, args: Record<string, unknown> = {}): DataSource {
  return { url, args, refresh_ms: null, live_topic: null }
}

/** One tile, many configurations: a controller that the test reconfigures like `useTile` does on a new request-id. */
function tileSetup() {
  const { http, calls } = manualHttp()
  const traces: ReadTrace[] = []
  const emitted: Array<Record<string, unknown>> = []
  const deps: TileDeps = {
    http,
    subscribe: () => () => {},
    confirm: async () => true,
    uuid: () => 'k',
    isVisible: () => true,
    trace: t => traces.push(t),
  }
  const config = (requestId: string, sources: Record<string, DataSource>) =>
    parseTileAttributes({ 'tile-id': 't', 'request-id': requestId, 'data-sources': sources })
  const open = (requestId: string, sources: Record<string, DataSource>) => {
    const controller = createTileController(config(requestId, sources), deps, (_n, d) => emitted.push(d as Record<string, unknown>), () => {})
    controller.start()
    return controller
  }
  const reads = (needle: string) => calls.filter(c => c.url.includes(needle))
  return { calls, traces, emitted, config, open, reads }
}

describe('new attributes of a tile (a new request-id)', () => {
  it('the old request ends as cancelled and its late result never shows', async () => {
    const { calls, traces, emitted, config, open } = tileSetup()
    const controller = open('r1:t', { main: src('/pts/main', { m: 1 }) })
    controller.reconfigure(config('r2:t', { main: src('/pts/main', { m: 2 }) }))
    calls[0].resolve(ready('result of the first request'))
    calls[1].resolve(ready('result of the second request'))
    await tick()
    expect(controller.snapshot().inputs.main.data).toEqual({ text: 'result of the second request' })
    expect(JSON.stringify(emitted)).not.toContain('first request')
    expect(traces.map(t => [t.seq, t.outcome])).toEqual([[1, 'cancelled'], [2, 'applied']])
    controller.dispose()
  })

  it('an input with new arguments keeps its data as refreshing and reads once; the other input reads nothing', async () => {
    const { calls, config, open, reads } = tileSetup()
    const sources = { a: src('/pts/a', { m: 1 }), b: src('/pts/b') }
    const controller = open('r1:t', sources)
    calls[0].resolve(ready('a1'))
    calls[1].resolve(ready('b1'))
    await tick()
    controller.reconfigure(config('r2:t', { ...sources, a: src('/pts/a', { m: 2 }) }))
    expect(calls).toHaveLength(3)
    expect(reads('/pts/a')).toHaveLength(2)
    expect(reads('/pts/b')).toHaveLength(1)
    const mid = controller.snapshot()
    expect(mid.inputs.a.status).toBe('refreshing')
    expect(mid.inputs.a.data).toEqual({ text: 'a1' })
    expect(mid.inputs.b.status).toBe('ready')
    expect(mid.status).toBe('refreshing')
    expect(mid.hasData).toBe(true)
    calls[2].resolve(ready('a2'))
    await tick()
    expect(controller.snapshot().status).toBe('ready')
    expect(controller.snapshot().inputs.a.data).toEqual({ text: 'a2' })
    controller.dispose()
  })

  it('an unchanged input that is still pending keeps its request: one read, and its answer applies', async () => {
    const { calls, config, open, reads, traces } = tileSetup()
    const sources = { a: src('/pts/a', { m: 1 }), b: src('/pts/b') }
    const controller = open('r1:t', sources)
    calls[0].resolve(ready('a1'))
    await tick()
    // b has not answered yet when a changes.
    controller.reconfigure(config('r2:t', { ...sources, a: src('/pts/a', { m: 2 }) }))
    expect(reads('/pts/b')).toHaveLength(1)
    expect(traces.filter(t => t.input === 'b')).toEqual([])
    calls[1].resolve(ready('b1'))
    calls[2].resolve(ready('a2'))
    await tick()
    expect(reads('/pts/b')).toHaveLength(1)
    expect(controller.snapshot().inputs.b.data).toEqual({ text: 'b1' })
    expect(controller.snapshot().status).toBe('ready')
    controller.dispose()
  })

  it('an unchanged input that is computing keeps its operation token and its follow-up read', async () => {
    const { calls, config, open, reads } = tileSetup()
    const sources = { a: src('/pts/a', { m: 1 }), b: src('/pts/b') }
    const controller = open('r1:t', sources)
    calls[0].resolve(ready('a1'))
    calls[1].resolve({ status: 200, data: { state: 'computing', operation: 'tok', retry_after_ms: 1000 } })
    await tick()
    controller.reconfigure(config('r2:t', { ...sources, a: src('/pts/a', { m: 2 }) }))
    expect(reads('/pts/b')).toHaveLength(1)
    await vi.advanceTimersByTimeAsync(1000)
    // The follow-up read of b goes on with the same token, and there is no second fresh read.
    expect(reads('/pts/b')).toHaveLength(2)
    expect(reads('/pts/b')[1].url).toContain('operation=tok')
    controller.dispose()
  })

  it('an unchanged input that failed is not read again by a change of another input', async () => {
    const { calls, config, open, reads } = tileSetup()
    const sources = { a: src('/pts/a', { m: 1 }), b: src('/pts/b') }
    const controller = open('r1:t', sources)
    calls[0].resolve(ready('a1'))
    calls[1].resolve({ status: 500, data: null })
    await tick()
    controller.reconfigure(config('r2:t', { ...sources, a: src('/pts/a', { m: 2 }) }))
    expect(reads('/pts/b')).toHaveLength(1)
    expect(controller.snapshot().inputs.b.status).toBe('error')
    controller.dispose()
  })

  it('a first load reads each input exactly once, and a new epoch reads that input again', async () => {
    const { calls, config, open, reads } = tileSetup()
    const sources = { a: src('/pts/a'), b: src('/pts/b') }
    const controller = open('r1:t', sources)
    expect(calls).toHaveLength(2)
    calls[0].resolve(ready('a'))
    calls[1].resolve(ready('b'))
    await tick()
    // The same configuration again (a new request-id with nothing changed) reads nothing.
    controller.reconfigure(config('r2:t', sources))
    expect(calls).toHaveLength(2)
    // An action asked for input b: only b reads again.
    controller.reconfigure(config('r3:t', { a: sources.a, b: { ...sources.b, epoch: 1 } }))
    expect(reads('/pts/a')).toHaveLength(1)
    expect(reads('/pts/b')).toHaveLength(2)
    controller.dispose()
  })

  it('a new request-id says its state at once when nothing changed', async () => {
    const { calls, emitted, config, open } = tileSetup()
    const sources = { main: src('/pts/main', { m: 1 }) }
    const controller = open('r1:t', sources)
    calls[0].resolve(ready('one'))
    await tick()
    controller.reconfigure(config('r2:t', sources))
    const last = emitted[emitted.length - 1]
    expect(last.request_id).toBe('r2:t')
    expect(last.status).toBe('ready')
    controller.dispose()
  })

  it('a removed input stops, and an added input reads once', async () => {
    const { calls, config, open, reads, traces } = tileSetup()
    const controller = open('r1:t', { a: src('/pts/a'), b: src('/pts/b') })
    controller.reconfigure(config('r2:t', { a: src('/pts/a'), c: src('/pts/c') }))
    expect(reads('/pts/c')).toHaveLength(1)
    expect(traces).toEqual([{ input: 'b', seq: 2, outcome: 'cancelled' }])
    expect(Object.keys(controller.snapshot().inputs).sort()).toEqual(['a', 'c'])
    expect(calls).toHaveLength(3)
    controller.dispose()
  })

  it('every read of the tile has a unique id with exactly one outcome', async () => {
    const { calls, config, open, traces } = tileSetup()
    const controller = open('r1:t', { a: src('/pts/a', { m: 1 }), b: src('/pts/b') })
    controller.reconfigure(config('r2:t', { a: src('/pts/a', { m: 2 }), b: src('/pts/b') }))
    calls[0].resolve(ready('a1'))
    calls[1].resolve(ready('b'))
    calls[2].resolve(ready('a2'))
    await tick()
    controller.dispose()
    const ids = traces.map(t => t.seq)
    expect(new Set(ids).size).toBe(ids.length)
    expect(ids.sort()).toEqual([1, 2, 3])
  })
})

describe('a denied required input takes precedence over every other state', () => {
  const denied: HttpResponse = { status: 403, data: { state: 'denied', error: { code: 'denied', message: 'No.' } } }

  it('beats a sibling that is still loading', async () => {
    const { calls, open, emitted } = tileSetup()
    const controller = open('r1:t', { a: src('/pts/a'), b: src('/pts/b') })
    calls[0].resolve(denied)
    await tick()
    expect(controller.snapshot().status).toBe('denied')
    expect(controller.snapshot().hasData).toBe(false)
    expect(emitted[emitted.length - 1]).toMatchObject({ status: 'denied', has_data: false })
    controller.dispose()
  })

  it('beats a sibling that is computing and clears the data that the tile kept', async () => {
    const { calls, open } = tileSetup()
    const controller = open('r1:t', { a: src('/pts/a'), b: src('/pts/b') })
    calls[0].resolve(ready('a1'))
    calls[1].resolve({ status: 200, data: { state: 'computing', operation: 'tok', retry_after_ms: 1000, stale: true, data: { text: 'old b' } } })
    await tick()
    expect(controller.snapshot().status).toBe('computing')
    expect(controller.snapshot().hasData).toBe(true)
    controller.refresh('a')
    calls[2].resolve(denied)
    await tick()
    const snap = controller.snapshot()
    expect(snap.status).toBe('denied')
    expect(snap.hasData).toBe(false)
    // The data of the siblings is gone, not only hidden.
    expect(snap.inputs.b.data).toBeNull()
    controller.dispose()
  })

  it('discards the result of a sibling read that was in flight, and a late answer never shows', async () => {
    const { calls, open, reads } = tileSetup()
    const controller = open('r1:t', { a: src('/pts/a'), b: src('/pts/b') })
    calls[0].resolve(ready('a1'))
    calls[1].resolve(ready('b1'))
    await tick()
    controller.refresh('b')
    expect(reads('/pts/b')).toHaveLength(2)
    controller.refresh('a')
    calls[3].resolve(denied)
    await tick()
    // b's read from before the denial resolves with data now.
    calls[2].resolve(ready('b late'))
    await tick()
    const snap = controller.snapshot()
    expect(snap.status).toBe('denied')
    expect(snap.hasData).toBe(false)
    expect(JSON.stringify(snap.inputs.b.data)).not.toContain('late')
    expect(reads('/pts/b')[1].signal?.aborted).toBe(true)
    controller.dispose()
  })

  it('an optional input that is denied does not take precedence', async () => {
    const { calls, open } = tileSetup()
    const controller = open('r1:t', { a: src('/pts/a'), b: { ...src('/pts/b'), required: false } })
    calls[0].resolve(ready('a1'))
    calls[1].resolve(denied)
    await tick()
    expect(controller.snapshot().status).toBe('ready')
    expect(controller.snapshot().missingInputs).toEqual(['b'])
    controller.dispose()
  })
})
