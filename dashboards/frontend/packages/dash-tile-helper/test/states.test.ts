// SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import { createSSRApp, h } from 'vue'
import { renderToString } from 'vue/server-renderer'
import { buildRenderState, createTileController } from '../package/controller.ts'
import { initialInputState } from '../package/reader.ts'
import { parseTileAttributes } from '../package/attrs.ts'
import { DEFAULT_STATE_DISPLAY, presentState, resolveStateDisplay } from '../package/state-display.ts'
import { TileRoot } from '../package/tile-root.ts'
import type { HttpResponse, InputState, RenderStateDetail, RenderStatus, TileDeps, TileHttp } from '../package/types.ts'

beforeEach(() => vi.useFakeTimers())
afterEach(() => vi.useRealTimers())

const tick = () => vi.advanceTimersByTimeAsync(0)

function ready(text: string): HttpResponse {
  return { status: 200, data: { state: 'ready', data: { text }, computed_at: '2026-11-19T12:00:00Z', source_title: 'Notes' } }
}

describe('state display preference (tile contract section 4.4)', () => {
  it('defaults to keep for every state, and treats an unknown value as keep', () => {
    expect(resolveStateDisplay(undefined)).toEqual(DEFAULT_STATE_DISPLAY)
    expect(resolveStateDisplay({ refreshing: 'blink', computing: 3 })).toEqual({ refreshing: 'keep', computing: 'keep', error: 'keep' })
  })

  it('reads each state on its own, so one value leaves the other two at keep', () => {
    expect(resolveStateDisplay({ computing: 'replace' })).toEqual({ refreshing: 'keep', computing: 'replace', error: 'keep' })
  })

  it.each<[RenderStatus, 'refreshing' | 'computing' | 'error']>([
    ['refreshing', 'refreshing'],
    ['computing', 'computing'],
    ['error', 'error'],
  ])('%s with old data: a mark under keep, a panel under replace', (status, key) => {
    expect(presentState(status, true, { ...DEFAULT_STATE_DISPLAY, [key]: 'keep' })).toEqual({ panel: null, mark: key })
    expect(presentState(status, true, { ...DEFAULT_STATE_DISPLAY, [key]: 'replace' })).toEqual({ panel: status, mark: null })
  })

  it('without old data, loading, computing and error always show a panel, whatever the preference', () => {
    const replace = { refreshing: 'replace', computing: 'replace', error: 'replace' } as const
    for (const display of [DEFAULT_STATE_DISPLAY, replace]) {
      expect(presentState('loading', false, display)).toEqual({ panel: 'loading', mark: null })
      expect(presentState('computing', false, display)).toEqual({ panel: 'computing', mark: null })
      expect(presentState('error', false, display)).toEqual({ panel: 'error', mark: null })
      expect(presentState('refreshing', false, display)).toEqual({ panel: 'loading', mark: null })
    }
  })

  it('denied and empty always show a panel, even with keep and with data', () => {
    expect(presentState('denied', true, DEFAULT_STATE_DISPLAY)).toEqual({ panel: 'denied', mark: null })
    expect(presentState('empty', false, DEFAULT_STATE_DISPLAY)).toEqual({ panel: 'empty', mark: null })
    expect(presentState('ready', true, { refreshing: 'replace', computing: 'replace', error: 'replace' })).toEqual({ panel: null, mark: null })
  })

  it('the attributes size-class and state-display parse, with safe defaults', () => {
    const none = parseTileAttributes({})
    expect(none.sizeClass).toBe('compact')
    expect(none.stateDisplay).toEqual(DEFAULT_STATE_DISPLAY)
    const set = parseTileAttributes({ 'size-class': 'expanded', 'state-display': '{"error":"replace"}' })
    expect(set.sizeClass).toBe('expanded')
    expect(set.stateDisplay).toEqual({ refreshing: 'keep', computing: 'keep', error: 'replace' })
    expect(parseTileAttributes({ 'size-class': 'huge' }).sizeClass).toBe('compact')
  })
})

function setup(responses: Array<HttpResponse | Error>, sources: Record<string, unknown>) {
  const queue = [...responses]
  const urls: string[] = []
  const emitted: RenderStateDetail[] = []
  const http: TileHttp = {
    get: (url) => {
      urls.push(url)
      const next = queue.shift()
      if (!next)
        return new Promise<HttpResponse>(() => {})
      return next instanceof Error ? Promise.reject(next) : Promise.resolve(next)
    },
    post: () => Promise.reject(new Error('unused')),
  }
  const deps: TileDeps = { http, subscribe: () => () => {}, confirm: async () => true, uuid: () => 'k', isVisible: () => true }
  const config = parseTileAttributes({ 'tile-id': 't', 'request-id': 'r1:t', 'data-sources': sources })
  const controller = createTileController(config, deps, (name, detail) => {
    if (name === 'render-state')
      emitted.push(detail as RenderStateDetail)
  }, () => {})
  return { controller, urls, emitted }
}

describe('render-state with refreshing and has_data', () => {
  it('reports loading as no render-state, then ready with has_data', async () => {
    const { controller, emitted } = setup([ready('a')], { main: { url: '/pts/main', args: {} } })
    controller.start()
    expect(emitted).toEqual([])
    await tick()
    expect(emitted.map(e => [e.status, e.has_data])).toEqual([['ready', true]])
    controller.dispose()
  })

  it('reports the oldest data time with its basis and merges up to ten distinct warnings', async () => {
    const shared = { code: 'cap', message: 'Limited' }
    const extra = Array.from({ length: 10 }, (_, i) => ({ code: 'cap', message: `Limit ${i}` }))
    const { controller, emitted } = setup([
      { status: 200, data: { state: 'ready', data: {}, data_as_of: '2026-11-19T13:00:00Z', data_as_of_basis: 'live_read', warnings: [null, { code: 'bad' }, shared] } },
      { status: 200, data: { state: 'ready', data: {}, data_as_of: '2026-11-19T12:00:00Z', data_as_of_basis: 'source', warnings: [shared, ...extra] } },
    ], { main: { url: '/main' }, older: { url: '/older' } })
    controller.start()
    await tick()
    expect(controller.snapshot().inputs.main.warnings).toEqual([shared])
    expect(controller.snapshot().inputs.older.warnings).toEqual([shared, ...extra.slice(0, 9)])
    expect(emitted.at(-1)).toMatchObject({
      data_as_of: '2026-11-19T12:00:00Z',
      data_as_of_basis: 'source',
      warnings: [shared, ...extra.slice(0, 9)],
    })
    controller.dispose()
  })

  it('reports refreshing with has_data true while a new read runs, then ready', async () => {
    const { controller, emitted } = setup([ready('a'), ready('b')], { main: { url: '/pts/main', args: {}, refresh_ms: 1000 } })
    controller.start()
    await tick()
    await vi.advanceTimersByTimeAsync(1000)
    expect(emitted.map(e => [e.status, e.has_data])).toEqual([['ready', true], ['refreshing', true], ['ready', true]])
    controller.dispose()
  })

  it('reports has_data false for an error with no data, and true for an error that keeps old data', async () => {
    const first = setup([{ status: 500, data: null }], { main: { url: '/pts/main', args: {} } })
    first.controller.start()
    await tick()
    expect(first.emitted.map(e => [e.status, e.has_data])).toEqual([['error', false]])
    first.controller.dispose()
    const second = setup([ready('a'), { status: 500, data: null }], { main: { url: '/pts/main', args: {} } })
    second.controller.start()
    await tick()
    second.controller.refresh()
    await tick()
    expect(second.emitted.map(e => [e.status, e.has_data, e.stale])).toEqual([['ready', true, undefined], ['refreshing', true, undefined], ['error', true, true]])
    second.controller.dispose()
  })

  it('denied drops the data and reports has_data false', async () => {
    const { controller, emitted } = setup(
      [ready('a'), { status: 403, data: { state: 'denied', error: { code: 'denied', message: 'No.' } } }],
      { main: { url: '/pts/main', args: {} } },
    )
    controller.start()
    await tick()
    controller.refresh()
    await tick()
    expect(emitted[emitted.length - 1]).toMatchObject({ status: 'denied', has_data: false })
    expect(controller.snapshot().inputs.main.data).toBeNull()
    controller.dispose()
  })
})

describe('optional inputs (tile contract section 4.1)', () => {
  const sources = {
    main: { url: '/pts/main', args: {} },
    trend: { url: '/pts/trend', args: {}, required: false },
  }

  it('uses the oldest displayed optional input time and its basis', async () => {
    const { controller, emitted } = setup([
      { status: 200, data: { state: 'ready', data: {}, data_as_of: '2026-11-19T13:00:00Z', data_as_of_basis: 'live_read' } },
      { status: 200, data: { state: 'ready', data: {}, data_as_of: '2026-11-19T12:00:00Z', data_as_of_basis: 'source' } },
    ], sources)
    controller.start()
    await tick()
    expect(emitted.at(-1)).toMatchObject({
      status: 'ready',
      data_as_of: '2026-11-19T12:00:00Z',
      data_as_of_basis: 'source',
    })
    controller.dispose()
  })

  it('reports the data time and basis of an empty required input', async () => {
    const { controller, emitted } = setup([
      { status: 200, data: { state: 'empty', data: { schema: 'kickside.dashboard_frame', fields: [], rows: [] }, data_as_of: '2026-11-19T13:00:00Z', data_as_of_basis: 'live_read' } },
      { status: 500, data: null },
    ], sources)
    controller.start()
    await tick()
    expect(emitted.at(-1)).toMatchObject({
      status: 'empty',
      data_as_of: '2026-11-19T13:00:00Z',
      data_as_of_basis: 'live_read',
    })
    controller.dispose()
  })

  it('a ready required input with a failing optional one reports ready, partial, and names the input', async () => {
    const { controller, emitted } = setup([ready('main value'), { status: 500, data: null }], sources)
    controller.start()
    await tick()
    // The tile says ready as soon as its required input is ready, and adds the missing input when the optional read fails.
    expect(emitted.map(e => e.status)).toEqual(['ready', 'ready'])
    expect(emitted[0].completeness).toBeUndefined()
    expect(emitted[1]).toMatchObject({ status: 'ready', completeness: 'partial', missing_inputs: ['trend'], has_data: true })
    expect(controller.snapshot().inputs.main.data).toEqual({ text: 'main value' })
    controller.dispose()
  })

  it('an optional input with partial data makes the tile partial, and it is not missing', async () => {
    const partial = { status: 200, data: { state: 'ready', data: { text: 't' }, completeness: 'partial' } }
    const { controller, emitted } = setup([ready('main value'), partial], sources)
    controller.start()
    await tick()
    const last = emitted[emitted.length - 1]
    expect(last).toMatchObject({ status: 'ready', completeness: 'partial' })
    expect(last.missing_inputs).toBeUndefined()
    controller.dispose()
  })

  it('a denied optional input is missing too', async () => {
    const { controller, emitted } = setup([ready('m'), { status: 403, data: { state: 'denied' } }], sources)
    controller.start()
    await tick()
    expect(emitted[emitted.length - 1]).toMatchObject({ status: 'ready', completeness: 'partial', missing_inputs: ['trend'] })
    controller.dispose()
  })

  it('an optional input that is still computing, empty or slow does not hold the first state', async () => {
    const { controller, emitted } = setup([ready('m')], sources)
    controller.start()
    await tick()
    // The optional read never answers; the tile already said ready.
    expect(emitted.map(e => e.status)).toEqual(['ready'])
    expect(emitted[0].missing_inputs).toBeUndefined()
    expect(emitted[0].completeness).toBeUndefined()
    controller.dispose()
  })

  it('a required input that fails decides the status, whatever the optional one does', async () => {
    const { controller, emitted } = setup([{ status: 500, data: null }, ready('t')], sources)
    controller.start()
    await tick()
    expect(emitted[0]).toMatchObject({ status: 'error' })
    expect(emitted[0].missing_inputs).toBeUndefined()
    controller.dispose()
  })
})

describe('computing (data point contract section 4.4)', () => {
  const sources = { main: { url: '/pts/main', args: { m: 1 } } }
  const computing = (extra: Record<string, unknown> = {}): HttpResponse => ({ status: 200, data: { state: 'computing', operation: 'tok', retry_after_ms: 2000, ...extra } })

  it('waits at least retry_after_ms between reads and follows the same token', async () => {
    const { controller, urls, emitted } = setup([computing(), computing(), ready('done')], sources)
    controller.start()
    await tick()
    await vi.advanceTimersByTimeAsync(1999)
    expect(urls).toHaveLength(1)
    await vi.advanceTimersByTimeAsync(1)
    expect(urls).toHaveLength(2)
    await vi.advanceTimersByTimeAsync(2000)
    expect(urls).toHaveLength(3)
    expect(urls[1]).toContain('operation=tok')
    expect(urls[2]).toContain('operation=tok')
    expect(emitted.map(e => e.status)).toEqual(['computing', 'ready'])
    expect(controller.snapshot().inputs.main.data).toEqual({ text: 'done' })
    controller.dispose()
  })

  it('starts exactly one fresh read, without the token, when the token expired', async () => {
    const expired: HttpResponse = { status: 200, data: { state: 'failed', error: { code: 'expired', message: 'Gone.' } } }
    const { controller, urls, emitted } = setup([computing(), expired, ready('fresh')], sources)
    controller.start()
    await tick()
    await vi.advanceTimersByTimeAsync(2000)
    expect(urls).toHaveLength(3)
    expect(urls[2]).not.toContain('operation=')
    expect(emitted.map(e => e.status)).toEqual(['computing', 'ready'])
    controller.dispose()
  })

  it('shows the last good value that a computing answer carries, marked stale', async () => {
    const { controller, emitted } = setup([computing({ stale: true, data: { text: 'last good' } })], sources)
    controller.start()
    await tick()
    expect(emitted).toHaveLength(1)
    expect(emitted[0]).toMatchObject({ status: 'computing', has_data: true, stale: true })
    expect(controller.snapshot().inputs.main.data).toEqual({ text: 'last good' })
    controller.dispose()
  })

  it('shows a timeout error when the engine ends the operation with timeout', async () => {
    const timedOut: HttpResponse = { status: 200, data: { state: 'failed', error: { code: 'timeout', message: 'The work took too long.' } } }
    const { controller, emitted } = setup([computing(), timedOut], sources)
    controller.start()
    await tick()
    await vi.advanceTimersByTimeAsync(2000)
    expect(emitted[emitted.length - 1]).toMatchObject({ status: 'error', error: { code: 'timeout' } })
    controller.dispose()
  })

  it('drops the token on an argument change: the next configuration reads without it', async () => {
    const first = setup([computing()], sources)
    first.controller.start()
    await tick()
    const snapshot = first.controller.snapshot()
    first.controller.dispose()
    // A new configuration is a new controller. It never carries an operation token.
    const second = setup([ready('new args')], { main: { url: '/pts/main', args: { m: 2 } } })
    expect(snapshot.inputs.main.status).toBe('computing')
    second.controller.start()
    await tick()
    expect(second.urls[0]).not.toContain('operation=')
    second.controller.dispose()
  })
})

describe('slow actions (RC1-11)', () => {
  function actionSetup(responses: Array<HttpResponse | Error>) {
    const queue = [...responses]
    const posts: Array<{ url: string, body: { args: unknown, idempotency_key: string } }> = []
    const emitted: Array<{ name: string, detail: unknown }> = []
    const http: TileHttp = {
      get: () => Promise.reject(new Error('unused')),
      post: (url, body) => {
        posts.push({ url, body: body as { args: unknown, idempotency_key: string } })
        const next = queue.shift()
        return next instanceof Error ? Promise.reject(next) : Promise.resolve(next ?? { status: 500, data: null })
      },
    }
    let uuid = 0
    const deps: TileDeps = { http, subscribe: () => () => {}, confirm: async () => true, uuid: () => `key-${++uuid}`, isVisible: () => true }
    const config = parseTileAttributes({ 'request-id': 'r1:t', 'actions': { set: { url: '/actions/set', confirm: false, allowed: true } } })
    const controller = createTileController(config, deps, (name, detail) => emitted.push({ name, detail }), () => {})
    return { controller, posts, emitted }
  }
  const computing = (): HttpResponse => ({ status: 200, data: { action: 'set', state: 'computing', operation: 'tok', retry_after_ms: 1500 } })
  const done: HttpResponse = { status: 200, data: { action: 'set', state: 'done', result: {} } }

  it('repeats the same POST with the same key until done, waiting retry_after_ms between calls', async () => {
    const { controller, posts, emitted } = actionSetup([computing(), computing(), done])
    const pending = controller.runAction('set', { a: 1 })
    await tick()
    expect(posts).toHaveLength(1)
    await vi.advanceTimersByTimeAsync(1499)
    expect(posts).toHaveLength(1)
    await vi.advanceTimersByTimeAsync(1)
    expect(posts).toHaveLength(2)
    await vi.advanceTimersByTimeAsync(1500)
    const result = await pending
    expect(result.status).toBe('done')
    expect(posts).toHaveLength(3)
    expect(new Set(posts.map(p => p.body.idempotency_key)).size).toBe(1)
    expect(posts.every(p => JSON.stringify(p.body.args) === '{"a":1}')).toBe(true)
    // One action-done, at the end: the board then re-reads the tiles that use the changed points.
    expect(emitted.filter(e => e.name === 'tile-event')).toHaveLength(1)
    expect(emitted[0].detail).toMatchObject({ name: 'action-done', detail: { action: 'set', status: 'done' } })
  })

  it('ends with the answer of the run when it fails after computing', async () => {
    const failed: HttpResponse = { status: 200, data: { action: 'set', state: 'failed', error: { code: 'action_failed', message: 'It failed.' } } }
    const { controller } = actionSetup([computing(), failed])
    const pending = controller.runAction('set')
    await vi.advanceTimersByTimeAsync(1500)
    const result = await pending
    expect(result.status).toBe('failed')
    expect(result.error?.code).toBe('action_failed')
  })

  it('stops waiting when the tile is disposed, and announces nothing', async () => {
    const { controller, posts, emitted } = actionSetup([computing(), done])
    const pending = controller.runAction('set')
    await tick()
    controller.dispose()
    const result = await pending
    expect(result.status).toBe('cancelled')
    await vi.advanceTimersByTimeAsync(5000)
    expect(posts).toHaveLength(1)
    expect(emitted).toEqual([])
  })

  it('keeps the key when the network fails in the middle of a slow run', async () => {
    const { controller, posts } = actionSetup([computing(), new Error('offline'), done])
    const first = controller.runAction('set', { a: 1 })
    await vi.advanceTimersByTimeAsync(1500)
    expect((await first).status).toBe('unknown')
    const retry = await controller.runAction('set', { a: 1 })
    expect(retry.status).toBe('done')
    expect(posts.map(p => p.body.idempotency_key)).toEqual(['key-1', 'key-1', 'key-1'])
  })
})

describe('TileRoot (tile contract section 5.4)', () => {
  const render = () => renderToString(createSSRApp({ render: () => h(TileRoot, null, { default: () => h('span', 'content') }) }))

  it('renders one container element named tile, full size, with no padding', async () => {
    const html = await render()
    expect(html).toContain('container-type:inline-size')
    expect(html).toContain('container-name:tile')
    expect(html).toContain('width:100%')
    expect(html).toContain('height:100%')
    expect(html).toContain('padding:0')
    expect(html).toContain('<span>content</span>')
  })

  it('does not scroll itself: a scrollbar must not narrow the container, so its width equals the measured width', async () => {
    const html = await render()
    const container = html.slice(0, html.indexOf('data-tile-scroll'))
    expect(container).toContain('overflow:hidden')
    expect(container).not.toContain('overflow:auto')
  })

  it('scrolls tall content in a child that is inside the container', async () => {
    const html = await render()
    const scroller = html.slice(html.indexOf('data-tile-scroll'))
    expect(scroller).toContain('overflow:auto')
    expect(scroller).toContain('<span>content</span>')
    expect(scroller).not.toContain('container-type')
  })
})

describe('live settings keep the stream settings', () => {
  it('keeps modes and max_rate_hz of live.stream, and drops anything else', () => {
    const config = parseTileAttributes({
      'data-sources': { main: { url: '/a', live: { subscribe: { url: '/a/s' }, stream: { modes: ['replace', 7], max_rate_hz: 10, extra: 1 } } } },
    })
    expect(config.dataSources.main.live?.stream).toEqual({ modes: ['replace'], max_rate_hz: 10 })
    const bad = parseTileAttributes({ 'data-sources': { main: { url: '/a', live: { stream: { max_rate_hz: -1 } } } } })
    expect(bad.dataSources.main.live?.stream).toEqual({})
  })

  it('reads the live object of an envelope for the refresh interval and the signal topic', async () => {
    const topics: string[] = []
    const http: TileHttp = {
      get: () => Promise.resolve({ status: 200, data: { state: 'ready', data: { text: 'x' }, live: { refresh_ms: 2000, signal: { topic: 'dash:t' } } } }),
      post: () => Promise.reject(new Error('unused')),
    }
    const deps: TileDeps = { http, subscribe: (topic) => { topics.push(topic); return () => {} }, confirm: async () => true, uuid: () => 'k', isVisible: () => true }
    const config = parseTileAttributes({ 'request-id': 'r1:t', 'data-sources': { main: { url: '/pts/main', args: {} } } })
    const controller = createTileController(config, deps, () => {}, () => {})
    controller.start()
    await tick()
    expect(topics).toEqual(['dash:t'])
    controller.dispose()
  })
})

describe('an action belongs to the configuration it started in', () => {
  const computing = (): HttpResponse => ({ status: 200, data: { action: 'set', state: 'computing', operation: 'tok', retry_after_ms: 1500 } })
  const done: HttpResponse = { status: 200, data: { action: 'set', state: 'done', result: {} } }

  function setupSuperseded(responses: Array<HttpResponse | Promise<HttpResponse>>) {
    const queue = [...responses]
    const posts: Array<{ idempotency_key: string }> = []
    const events: Array<{ request_id: string, name: string, detail: unknown }> = []
    const http: TileHttp = {
      get: () => Promise.reject(new Error('unused')),
      post: (_url, body) => {
        posts.push(body as { idempotency_key: string })
        return Promise.resolve(queue.shift() ?? { status: 500, data: null })
      },
    }
    const deps: TileDeps = { http, subscribe: () => () => {}, confirm: async () => true, uuid: () => 'key', isVisible: () => true }
    const make = (requestId: string) => parseTileAttributes({ 'request-id': requestId, 'actions': { set: { url: '/actions/set', confirm: false, allowed: true } } })
    const controller = createTileController(make('r1:t'), deps, (name, detail) => {
      if (name === 'tile-event')
        events.push(detail as { request_id: string, name: string, detail: unknown })
    }, () => {})
    controller.start()
    return { controller, posts, events, make }
  }

  it('stops following a slow run after a reconfiguration: no further POST, and an action-done with the original request-id', async () => {
    const { controller, posts, events, make } = setupSuperseded([computing(), computing(), done])
    const pending = controller.runAction('set', { a: 1 })
    await tick()
    expect(posts).toHaveLength(1)
    controller.reconfigure(make('r2:t'))
    const result = await pending
    // Its outcome is not known: the run may still go on. It says so, and it is never labelled with r2.
    expect(result.status).toBe('unknown')
    expect(result.error?.code).toBe('superseded')
    await vi.advanceTimersByTimeAsync(10_000)
    expect(posts).toHaveLength(1)
    expect(events).toEqual([{ request_id: 'r1:t', name: 'action-done', detail: { action: 'set', status: 'unknown' } }])
  })

  it('announces a completion that arrives after a reconfiguration with the original request-id and its real status', async () => {
    let release!: (r: HttpResponse) => void
    const late = new Promise<HttpResponse>((resolve) => { release = resolve })
    const { controller, events, make } = setupSuperseded([late])
    const pending = controller.runAction('set')
    await tick()
    controller.reconfigure(make('r2:t'))
    release(done)
    const result = await pending
    expect(result.status).toBe('done')
    // The data did change, so the board must hear of it, under the request-id the action started with.
    expect(events).toEqual([{ request_id: 'r1:t', name: 'action-done', detail: { action: 'set', status: 'done' } }])
  })

  it('a failed superseded action says failed, under the original request-id', async () => {
    let release!: (r: HttpResponse) => void
    const late = new Promise<HttpResponse>((resolve) => { release = resolve })
    const { controller, events, make } = setupSuperseded([late])
    const pending = controller.runAction('set')
    await tick()
    controller.reconfigure(make('r2:t'))
    release({ status: 200, data: { action: 'set', state: 'failed', error: { code: 'action_failed', message: 'It failed.' } } })
    expect((await pending).status).toBe('failed')
    expect(events).toEqual([{ request_id: 'r1:t', name: 'action-done', detail: { action: 'set', status: 'failed' } }])
  })

  it('announces nothing when the tile is disposed', async () => {
    const { controller, events } = setupSuperseded([computing(), done])
    const pending = controller.runAction('set')
    await tick()
    controller.dispose()
    expect((await pending).status).toBe('cancelled')
    expect(events).toEqual([])
  })

  it('announces a completion in the configuration it started in, with that request-id', async () => {
    const { controller, events } = setupSuperseded([done])
    await controller.runAction('set')
    expect(events).toEqual([{ request_id: 'r1:t', name: 'action-done', detail: { action: 'set', status: 'done' } }])
  })

  it('an action started after the reconfiguration announces with the new request-id', async () => {
    const { controller, events, make } = setupSuperseded([done])
    controller.reconfigure(make('r2:t'))
    await controller.runAction('set')
    expect(events.map(e => e.request_id)).toEqual(['r2:t'])
  })
})

describe('the read time and the subscription in render-state', () => {
  const input = (name: string, patch: Partial<InputState>): InputState => ({ ...initialInputState(name), status: 'ready', data: {}, ...patch })
  const source = { dataAsOf: '2026-12-15T08:00:00Z', dataAsOfBasis: 'source', readAt: '2026-12-15T12:00:00Z' }
  const read = { dataAsOf: '2026-12-15T11:59:00Z', dataAsOfBasis: 'live_read', readAt: '2026-12-15T12:00:00Z' }

  it('sends updated_at when a source gave a data time, with the oldest read of the inputs', () => {
    expect(buildRenderState('r', 'ready', [input('a', source)])).toMatchObject({ data_as_of: source.dataAsOf, updated_at: source.readAt })
    expect(buildRenderState('r', 'ready', [input('a', source), input('b', read)])).toMatchObject({ data_as_of: source.dataAsOf, updated_at: read.dataAsOf })
    expect(buildRenderState('r', 'ready', [input('b', read)])).not.toHaveProperty('updated_at')
  })

  it('is live when every input with a subscription is', () => {
    expect(buildRenderState('r', 'ready', [input('a', { live: true }), input('b', { live: null })]).live).toBe(true)
    expect(buildRenderState('r', 'ready', [input('a', { live: true })], [input('b', { live: false })]).live).toBe(false)
    expect(buildRenderState('r', 'ready', [input('a', {})])).not.toHaveProperty('live')
  })
})
