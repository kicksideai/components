// SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import { buildReadUrl, parseTileAttributes, readUrlOf } from '../package/attrs.ts'
import { createTileController } from '../package/controller.ts'
import { createInputReader } from '../package/reader.ts'
import { acquireVersionPoll } from '../package/version-poll.ts'
import { parseTileAttributes as parseOld, readUrlOf as readUrlOfOld } from './old-helper/attrs.ts'
import { createTileController as createOldController } from './old-helper/controller.ts'
import type { DataSource, HttpResponse, InputState, TileDeps, TileHttp } from '../package/types.ts'

// A parameter inside a stored query: the board puts `params=<text>` into the address of the point and of the
// subscription, and sends `args: {}`. The helper passes an address on as it is, so each place that builds or compares
// an address must keep its query. The texts of `params` below were written with
// urllib.parse.quote(text, safe='-._~'), which is the percent encoding of the server.
//
// `old-helper/` holds the controller of version 0.0.11 and the three files that read its attributes. Only the path of
// one import is changed: the files that read and subscribe (reader.ts, live.ts, version-poll.ts) are the same in both
// versions. A tile package carries its own copy of the helper, so a new board meets an old copy on a real page.

const POINT = '/api/v1/dashboards/pages/p/points/rows'
const SUBSCRIBE = `${POINT}/subscriptions`
const TOPIC = 'dash:sub:tile'

const KIM = '%7B%22owner%22%3A%22Kim%22%7D'
const LEE = '%7B%22owner%22%3A%22Lee%22%7D'
// {"owner":"O'Brien & <Kim> (*!)"} and {"owner":"é😀"}
const AWKWARD = '%7B%22owner%22%3A%22O%27Brien%20%26%20%3CKim%3E%20%28%2A%21%29%22%7D'
const ACCENT = '%7B%22owner%22%3A%22%C3%A9%F0%9F%98%80%22%7D'

const EMPTY_ARGS = '%7B%7D'

const pointOf = (text: string) => `${POINT}?params=${text}`
const subscribeOf = (text: string, off = false) => `${SUBSCRIBE}${off ? '?stream=0&' : '?'}params=${text}`

interface Call {
  method: 'GET' | 'POST' | 'PUT' | 'DELETE'
  url: string
  body: unknown
  answer: (res: HttpResponse) => Promise<void>
}

const tick = (ms = 0) => vi.advanceTimersByTimeAsync(ms)
const isPulse = (call: Call) => call.method === 'GET' && call.url.endsWith('&pulse=1')
const isAsk = (call: Call) => call.method === 'GET' && call.url.endsWith('&version=1')

function result(value: unknown, extra: Record<string, unknown> = {}): HttpResponse {
  return { status: 200, data: { point: 'rows', state: 'ready', data: { value }, ...extra } }
}
function registered(value: unknown, url: string, extra: Record<string, unknown> = {}): HttpResponse {
  return result(value, { subscription: 's1', topic: TOPIC, renew_ms: 30_000, seq: 0, live: { subscribe: { url }, version: { poll_ms: 3000, value: 'v1' } }, ...extra })
}
const version = (v: string | false): HttpResponse => ({ status: 200, data: { point: 'rows', state: 'version', version: v } })

const open: Array<{ dispose: () => void }> = []

/** One input with the real reader, live source and version poll, against a fake network. */
function input(source: Partial<DataSource> = {}, auto: (call: Call) => HttpResponse | null | undefined = () => null) {
  const calls: Call[] = []
  const handlers = new Map<string, Array<(payload: unknown) => void>>()
  const states: InputState[] = []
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
  const reader = createInputReader('main', { url: pointOf(KIM), args: {}, refresh_ms: null, live_topic: null, ...source }, {
    http: {
      get: (url, signal) => request('GET', url, undefined, signal),
      post: (url, body, signal) => request('POST', url, body, signal),
      put: (url, body, signal) => request('PUT', url, body, signal),
      delete: (url, signal) => request('DELETE', url, undefined, signal),
    },
    listen,
    subscribe: (topic, callback) => listen(topic, () => callback()),
    uuid: () => 'tile',
    isVisible: () => true,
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
    alive() {
      this.fire(TOPIC, { v: 1, kind: 'alive' })
    },
  }
}

beforeEach(() => {
  vi.useFakeTimers()
  vi.spyOn(Math, 'random').mockReturnValue(0)
  ;(globalThis as Record<string, unknown>).document = {
    addEventListener: () => {},
    removeEventListener: () => {},
  }
})
afterEach(() => {
  for (const reader of open.splice(0))
    reader.dispose()
  delete (globalThis as Record<string, unknown>).document
  vi.restoreAllMocks()
  vi.useRealTimers()
})

describe('the address of a read with params', () => {
  it('puts args after the query of the address, and operation after args', () => {
    expect(buildReadUrl(pointOf(KIM), {})).toBe(`${pointOf(KIM)}&args=${EMPTY_ARGS}`)
    expect(buildReadUrl(pointOf(KIM), {}, 'op-1')).toBe(`${pointOf(KIM)}&args=${EMPTY_ARGS}&operation=op-1`)
  })

  it('keeps the text of params as it is, also with awkward characters', () => {
    for (const text of [AWKWARD, ACCENT])
      expect(buildReadUrl(pointOf(text), {})).toBe(`${POINT}?params=${text}&args=${EMPTY_ARGS}`)
  })

  it('adds stream=0 at the end for a tile that has its stream turned off', () => {
    const source = { url: pointOf(KIM), args: {}, live: { stream: false as const } }
    expect(readUrlOf(source)).toBe(`${pointOf(KIM)}&args=${EMPTY_ARGS}&stream=0`)
    expect(readUrlOf({ ...source, live: undefined }, 'op-1')).toBe(`${pointOf(KIM)}&args=${EMPTY_ARGS}&operation=op-1`)
  })
})

describe('an action entry with params', () => {
  const entry = { url: '/p/x/actions/edit', confirm: false, allowed: true }

  it('reads params of an action entry', () => {
    const config = parseTileAttributes({ actions: { edit: { ...entry, params: { owner: 'Kim', row: null } } } })
    expect(config.actions.edit).toEqual({ ...entry, params: { owner: 'Kim', row: null } })
  })

  it('reads params from a JSON string of the actions attribute, and an empty object', () => {
    const config = parseTileAttributes({ actions: JSON.stringify({ edit: { ...entry, params: {} } }) })
    expect(config.actions.edit.params).toEqual({})
  })

  it('leaves params out when the entry has none, or has one that is not an object', () => {
    const config = parseTileAttributes({ actions: { a: entry, b: { ...entry, params: 'x' }, c: { ...entry, params: ['x'] }, d: { ...entry, params: null } } })
    for (const name of ['a', 'b', 'c', 'd'])
      expect(Object.keys(config.actions[name])).toEqual(['url', 'confirm', 'allowed'])
  })
})

describe('the version poll of an address with params', () => {
  it('asks with params, then args, then version=1', async () => {
    const t = input({ live: { version: { poll_ms: 3000 } } }, call => isAsk(call) ? version('v1') : result(1))
    t.reader.start()
    await tick()
    expect(t.asks().map(c => c.url)).toEqual([`${pointOf(KIM)}&args=${EMPTY_ARGS}&version=1`])
  })

  it('shares one poll for the same address and keeps two polls for two values of params', async () => {
    const answer = (call: Call) => isAsk(call) ? version('v1') : result(1)
    const a = input({ live: { version: { poll_ms: 3000 } } }, answer)
    const b = input({ live: { version: { poll_ms: 3000 } } }, answer)
    const c = input({ url: pointOf(LEE), live: { version: { poll_ms: 3000 } } }, answer)
    for (const t of [a, b, c])
      t.reader.start()
    await tick()
    await tick(3000)
    // a and b hold one key, c holds another: two asks of each round, never three
    const asks = [...a.asks(), ...b.asks(), ...c.asks()].map(call => call.url)
    expect(asks.filter(url => url.includes(KIM))).toHaveLength(2)
    expect(asks.filter(url => url.includes(LEE))).toHaveLength(2)
  })

  it('leaves a poll key to its own address: another params text is another poll', async () => {
    const asks: string[] = []
    const http: TileHttp = {
      get: (url) => {
        asks.push(url)
        return Promise.resolve(version('v1'))
      },
      post: () => Promise.reject(new Error('unused')),
    }
    const deps = { http, subscribe: () => () => {}, listen: () => () => {}, uuid: () => 't', isVisible: () => true } as unknown as TileDeps
    const first = acquireVersionPoll({ url: pointOf(KIM), args: {} }, 3000, deps, () => {})
    const second = acquireVersionPoll({ url: pointOf(LEE), args: {} }, 3000, deps, () => {})
    const third = acquireVersionPoll({ url: pointOf(KIM), args: {} }, 3000, deps, () => {})
    for (const handle of [first, second, third])
      handle.seed(null)
    await tick()
    expect(asks.filter(url => url.includes(KIM))).toHaveLength(1)
    expect(asks.filter(url => url.includes(LEE))).toHaveLength(1)
    for (const handle of [first, second, third])
      handle.leave()
  })

  it('asks no version again for a tile with no rows: the answer version false ends its questions', async () => {
    const t = input({ live: { version: { poll_ms: 3000 } } }, (call) => {
      if (isAsk(call))
        return version(false)
      return { status: 200, data: { point: 'rows', state: 'empty', data: { rows: [] } } }
    })
    t.reader.start()
    await tick()
    expect(t.reader.state().status).toBe('empty')
    // one ask, and the read that the answer false asks for. Then nothing, because no read gave a version.
    await tick(60_000)
    expect(t.asks()).toHaveLength(1)
    expect(t.of('GET')).toHaveLength(2)
    expect(t.reader.state().status).toBe('empty')
    await tick(600_000)
    expect(t.asks()).toHaveLength(1)
    expect(t.of('GET')).toHaveLength(2)
  })
})

describe('a subscription with params in its address', () => {
  const live = { subscribe: { url: subscribeOf(KIM) }, version: { poll_ms: 3000, value: 'v1' } }

  it('subscribes with the address of the live settings and the args {}', async () => {
    const t = input({ live })
    t.reader.start()
    await tick()
    expect(t.of('POST').map(c => c.url)).toEqual([subscribeOf(KIM)])
    expect(t.of('POST')[0].body).toEqual({ args: {}, topic: TOPIC, alive: true })
  })

  it('keeps the query in the renewal, the end and the reconnect', async () => {
    const t = input({ live })
    t.reader.start()
    await tick()
    await t.of('POST')[0].answer(registered(1, subscribeOf(KIM)))
    t.alive()
    t.fire('@reconnect', undefined)
    await tick()
    expect(t.of('PUT').map(c => c.url)).toEqual([`${SUBSCRIBE}/s1?params=${KIM}`])
    expect(t.of('PUT')[0].body).toEqual({ args: {}, alive: true })
    await t.of('PUT')[0].answer(registered(2, subscribeOf(KIM)))
    t.reader.dispose()
    await tick()
    expect(t.of('DELETE').map(c => c.url)).toEqual([`${SUBSCRIBE}/s1?params=${KIM}&args=${EMPTY_ARGS}`])
  })

  it('keeps ?stream=0 first, and the awkward text as it is, in every address', async () => {
    const off = { subscribe: { url: subscribeOf(AWKWARD, true) }, stream: false as const }
    const t = input({ url: pointOf(AWKWARD), live: off })
    t.reader.start()
    await tick()
    expect(t.of('POST').map(c => c.url)).toEqual([`${SUBSCRIBE}?stream=0&params=${AWKWARD}`])
    await t.of('POST')[0].answer(registered(1, subscribeOf(AWKWARD, true)))
    t.reader.dispose()
    await tick()
    expect(t.of('DELETE').map(c => c.url)).toEqual([`${SUBSCRIBE}/s1?stream=0&params=${AWKWARD}&args=${EMPTY_ARGS}`])
  })

  it('asks the pulse with the query of the point address while messages arrive', async () => {
    const t = input({ live }, call => isPulse(call) ? { status: 200, data: null } : null)
    t.reader.start()
    await tick()
    await t.of('POST')[0].answer(registered(1, subscribeOf(KIM)))
    t.alive()
    await tick(2000)
    expect(t.pulses().map(c => c.url)).toEqual([`${pointOf(KIM)}&pulse=1`])
  })

  it('reads over the point address with args {} after a signal', async () => {
    const t = input({ live })
    t.reader.start()
    await tick()
    await t.of('POST')[0].answer(registered(1, subscribeOf(KIM)))
    t.alive()
    t.fire(TOPIC, { v: 1, kind: 'signal', seq: 1 })
    await tick(1000)
    expect(t.of('GET').map(c => c.url)).toEqual([`${pointOf(KIM)}&args=${EMPTY_ARGS}`])
  })

  it('reads over the point address with stream=0 at the end when the stream is off', async () => {
    const t = input({ live: { subscribe: { url: subscribeOf(KIM, true) }, stream: false } })
    t.reader.start()
    await tick()
    await t.of('POST')[0].answer(registered(1, subscribeOf(KIM, true)))
    t.alive()
    t.fire(TOPIC, { v: 1, kind: 'signal', seq: 1 })
    await tick(1000)
    expect(t.of('GET').map(c => c.url)).toEqual([`${pointOf(KIM)}&args=${EMPTY_ARGS}&stream=0`])
  })

  it('keeps its subscription when the answer repeats the address, character by character', async () => {
    const awkward = { subscribe: { url: subscribeOf(AWKWARD) }, version: { poll_ms: 3000, value: 'v1' } }
    const t = input({ url: pointOf(AWKWARD), live: awkward })
    t.reader.start()
    await tick()
    await t.of('POST')[0].answer(registered(1, subscribeOf(AWKWARD)))
    t.alive()
    t.fire(TOPIC, { v: 1, kind: 'signal', seq: 1 })
    await tick(1000)
    await t.of('GET')[0].answer(result(2, { live: { subscribe: { url: subscribeOf(AWKWARD) } } }))
    await tick(1000)
    expect(t.of('POST')).toHaveLength(1)
    expect(t.of('DELETE')).toHaveLength(0)
  })

  it('ends the subscription and starts a new one when the answer names another address', async () => {
    const t = input({ live })
    t.reader.start()
    await tick()
    await t.of('POST')[0].answer(registered(1, subscribeOf(KIM)))
    t.alive()
    t.fire(TOPIC, { v: 1, kind: 'signal', seq: 1 })
    await tick(1000)
    // the same address with the letters of the escape in lower case: another text for the helper
    await t.of('GET')[0].answer(result(2, { live: { subscribe: { url: subscribeOf(KIM.toLowerCase()) } } }))
    await tick(1000)
    expect(t.of('DELETE')).toHaveLength(1)
    expect(t.of('POST').map(c => c.url)).toEqual([subscribeOf(KIM), subscribeOf(KIM.toLowerCase())])
  })

  it('ends it too when the answer has the address without params', async () => {
    const t = input({ live })
    t.reader.start()
    await tick()
    await t.of('POST')[0].answer(registered(1, subscribeOf(KIM)))
    t.alive()
    t.fire(TOPIC, { v: 1, kind: 'signal', seq: 1 })
    await tick(1000)
    await t.of('GET')[0].answer(result(2, { live: { subscribe: { url: SUBSCRIBE } } }))
    await tick(1000)
    expect(t.of('POST').map(c => c.url)).toEqual([subscribeOf(KIM), SUBSCRIBE])
  })

  it('shows the refusal that the registration answers, and sent the params with it', async () => {
    const t = input({ live })
    t.reader.start()
    await tick()
    await t.of('POST')[0].answer({ status: 403, data: { point: 'rows', state: 'denied', error: { code: 'denied', message: 'No' } } })
    expect(t.reader.state().status).toBe('denied')
    expect(t.of('POST')[0].url).toBe(subscribeOf(KIM))
  })

  it('reads over the point address with params when the server has no room for the subscription', async () => {
    const t = input({ live })
    t.reader.start()
    await tick()
    await t.of('POST')[0].answer({ status: 429, data: { point: 'rows', state: 'failed', error: { code: 'rate_limited', message: 'Later' } } })
    await tick(1000)
    expect(t.of('GET').map(c => c.url)).toEqual([`${pointOf(KIM)}&args=${EMPTY_ARGS}`])
    await t.of('GET')[0].answer(result(7))
    expect(t.reader.state()).toMatchObject({ status: 'ready', data: { value: 7 } })
  })
})

describe('a changed input of a tile controller', () => {
  const http = (urls: string[], answer: (url: string) => HttpResponse): TileHttp => ({
    get: (url) => {
      urls.push(url)
      return Promise.resolve(answer(url))
    },
    post: () => Promise.reject(new Error('unused')),
  })
  const attrs = (url: string) => parseTileAttributes({
    'tile-id': 't',
    'request-id': 'r1:t',
    'data-sources': { main: { url, args: {}, refresh_ms: null, live_topic: null } },
  })
  const deps = (h: TileHttp): TileDeps => ({ http: h, subscribe: () => () => {}, confirm: async () => true, uuid: () => 'u', isVisible: () => true })
  const rows = (name: string): HttpResponse => ({ status: 200, data: { state: 'ready', data: { rows: [[name]] } } })

  it('reads again when only the params of its address changed, and keeps the old rows on screen meanwhile', async () => {
    const urls: string[] = []
    const pending: { resolve?: (res: HttpResponse) => void } = {}
    const slow: TileHttp = {
      get: (url) => {
        urls.push(url)
        if (url.includes(LEE))
          return new Promise<HttpResponse>((resolve) => { pending.resolve = resolve })
        return Promise.resolve(rows('Kim'))
      },
      post: () => Promise.reject(new Error('unused')),
    }
    const controller = createTileController(attrs(pointOf(KIM)), deps(slow), () => {}, () => {})
    controller.start()
    await tick()
    expect(controller.snapshot().inputs.main.data).toEqual({ rows: [['Kim']] })

    controller.reconfigure({ ...attrs(pointOf(LEE)), requestId: 'r2:t' })
    await tick()
    // the old rows stay while the new read is out
    const during = controller.snapshot().inputs.main
    expect(during.status).toBe('refreshing')
    expect(during.data).toEqual({ rows: [['Kim']] })
    expect(urls).toEqual([`${pointOf(KIM)}&args=${EMPTY_ARGS}`, `${pointOf(LEE)}&args=${EMPTY_ARGS}`])

    pending.resolve?.(rows('Lee'))
    await tick()
    expect(controller.snapshot().inputs.main.data).toEqual({ rows: [['Lee']] })
    expect(controller.snapshot().inputs.main.status).toBe('ready')
    controller.dispose()
  })

  it('reads nothing again when the same address comes with a new request id', async () => {
    const urls: string[] = []
    const controller = createTileController(attrs(pointOf(KIM)), deps(http(urls, () => rows('Kim'))), () => {}, () => {})
    controller.start()
    await tick()
    controller.reconfigure({ ...attrs(pointOf(KIM)), requestId: 'r2:t' })
    await tick()
    expect(urls).toHaveLength(1)
    controller.dispose()
  })

  it('drops the old rows when the point itself changed', async () => {
    const urls: string[] = []
    const pending: { resolve?: (res: HttpResponse) => void } = {}
    const slow: TileHttp = {
      get: (url) => {
        urls.push(url)
        if (url.includes('/points/other'))
          return new Promise<HttpResponse>((resolve) => { pending.resolve = resolve })
        return Promise.resolve(rows('Kim'))
      },
      post: () => Promise.reject(new Error('unused')),
    }
    const controller = createTileController(attrs(pointOf(KIM)), deps(slow), () => {}, () => {})
    controller.start()
    await tick()
    controller.reconfigure({ ...attrs(`/api/v1/dashboards/pages/p/points/other?params=${KIM}`), requestId: 'r2:t' })
    await tick()
    expect(controller.snapshot().inputs.main.data).toBeNull()
    pending.resolve?.(rows('x'))
    controller.dispose()
  })
})

describe('an action with params', () => {
  const entry = { url: '/acts/edit', confirm: false, allowed: true, params: { owner: 'Kim', row: null } }
  const done: HttpResponse = { status: 200, data: { state: 'done' } }

  function setup(opts: { post?: Array<HttpResponse | Error>, confirm?: () => Promise<boolean>, actions?: Record<string, unknown>, tileId?: string } = {}) {
    const queue = [...(opts.post ?? [done])]
    const bodies: string[] = []
    let uuids = 0
    const http: TileHttp = {
      get: () => Promise.reject(new Error('unused')),
      post: (_url, body) => {
        bodies.push(JSON.stringify(body))
        const next = queue.shift()
        if (!next)
          return Promise.reject(new Error('no response'))
        return next instanceof Error ? Promise.reject(next) : Promise.resolve(next)
      },
    }
    const config = parseTileAttributes({
      'tile-id': opts.tileId ?? 'edit_tile',
      'request-id': 'r1:t',
      'data-sources': { main: { url: pointOf(KIM), args: {}, refresh_ms: null, live_topic: null } },
      'actions': opts.actions ?? { edit: entry, plain: { url: '/acts/plain', confirm: false, allowed: true } },
    })
    const deps: TileDeps = { http, subscribe: () => () => {}, confirm: opts.confirm ?? (async () => true), uuid: () => `uuid-${++uuids}`, isVisible: () => true }
    const controller = createTileController(config, deps, () => {}, () => {})
    return { controller, bodies, config }
  }

  it('sends the tile and the parameters after args and idempotency_key', async () => {
    const { controller, bodies } = setup()
    await controller.runAction('edit', { note: 'x' })
    expect(bodies).toEqual(['{"args":{"note":"x"},"idempotency_key":"uuid-1","tile":"edit_tile","params":{"owner":"Kim","row":null}}'])
  })

  it('sends an empty params object as it is', async () => {
    const { controller, bodies } = setup({ actions: { edit: { ...entry, params: {} } } })
    await controller.runAction('edit', {})
    expect(bodies).toEqual(['{"args":{},"idempotency_key":"uuid-1","tile":"edit_tile","params":{}}'])
  })

  it('sends the old body for an action that has no params, byte for byte', async () => {
    const { controller, bodies } = setup({ post: [done] })
    await controller.runAction('plain', { user_id: 'u1' })
    expect(bodies).toEqual(['{"args":{"user_id":"u1"},"idempotency_key":"uuid-1"}'])
  })

  it('takes the values once, before the question to confirm, for every request of the call', async () => {
    const slow: HttpResponse = { status: 200, data: { state: 'computing', retry_after_ms: 100 } }
    let release: (value: boolean) => void = () => {}
    const { controller, bodies, config } = setup({
      post: [slow, slow, done],
      confirm: () => new Promise<boolean>((resolve) => { release = resolve }),
      actions: { edit: { ...entry, confirm: true, params: { owner: 'Kim', row: null } } },
    })
    const call = controller.runAction('edit', { note: 'x' })
    await tick()
    // the values change in place while the viewer reads the question
    Object.assign(config.actions.edit.params ?? {}, { owner: 'Lee', row: 'r9' })
    ;(config as { tileId: string }).tileId = 'other_tile'
    release(true)
    await tick(1000)
    await call
    expect(bodies).toHaveLength(3)
    const first = '{"args":{"note":"x"},"idempotency_key":"uuid-1","tile":"edit_tile","params":{"owner":"Kim","row":null}}'
    expect(bodies).toEqual([first, first, first])
  })

  it('sends the values of the call that it started in, also when a new configuration comes during the run', async () => {
    const slow: HttpResponse = { status: 200, data: { state: 'computing', retry_after_ms: 100 } }
    const { controller, bodies } = setup({ post: [slow, done] })
    const call = controller.runAction('edit', {})
    await tick()
    controller.reconfigure(parseTileAttributes({
      'tile-id': 'edit_tile',
      'request-id': 'r2:t',
      'data-sources': { main: { url: pointOf(LEE), args: {}, refresh_ms: null, live_topic: null } },
      'actions': { edit: { ...entry, params: { owner: 'Lee', row: null } } },
    }))
    await tick(1000)
    await call
    // a superseded action sends no further request
    expect(bodies).toEqual(['{"args":{},"idempotency_key":"uuid-1","tile":"edit_tile","params":{"owner":"Kim","row":null}}'])
  })

  it('follows the slow run of a superseded call with the same key, and starts no second run', async () => {
    const slow: HttpResponse = { status: 200, data: { state: 'computing', retry_after_ms: 100 } }
    const next = (id: string, owner: string) => parseTileAttributes({
      'tile-id': 'edit_tile',
      'request-id': id,
      'data-sources': { main: { url: pointOf(KIM), args: {}, refresh_ms: null, live_topic: null } },
      'actions': { edit: { ...entry, params: { owner, row: null } } },
    })
    // the board refreshes the tile while the call waits for its next request
    const { controller, bodies } = setup({ post: [slow, done, done] })
    const call = controller.runAction('edit', { a: 1 })
    await tick()
    controller.reconfigure(next('r2:t', 'Kim'))
    expect((await call).status).toBe('unknown')
    expect((await controller.runAction('edit', { a: 1 })).status).toBe('done')
    // the run ended, so the next call is a new one
    await controller.runAction('edit', { a: 1 })
    expect(bodies.map(b => JSON.parse(b).idempotency_key)).toEqual(['uuid-1', 'uuid-1', 'uuid-2'])

    // the board refreshes the tile before the first answer comes
    const early = setup({ post: [slow, done] })
    const first = early.controller.runAction('edit', { a: 1 })
    early.controller.reconfigure(next('r2:t', 'Kim'))
    expect((await first).status).toBe('unknown')
    await early.controller.runAction('edit', { a: 1 })
    expect(early.bodies.map(b => JSON.parse(b).idempotency_key)).toEqual(['uuid-1', 'uuid-1'])

    // another value is another call
    const other = setup({ post: [slow, done] })
    const old = other.controller.runAction('edit', { a: 1 })
    await tick()
    other.controller.reconfigure(next('r2:t', 'Lee'))
    await old
    await other.controller.runAction('edit', { a: 1 })
    expect(other.bodies.map(b => JSON.parse(b).idempotency_key)).toEqual(['uuid-1', 'uuid-2'])
  })

  it('keeps the key for a retry after an unknown outcome only when args, tile and params are equal', async () => {
    const first = setup({ post: [new Error('offline'), done] })
    await first.controller.runAction('edit', { a: 1 })
    await first.controller.runAction('edit', { a: 1 })
    expect(first.bodies.map(b => JSON.parse(b).idempotency_key)).toEqual(['uuid-1', 'uuid-1'])

    // other arguments
    const args = setup({ post: [new Error('offline'), done] })
    await args.controller.runAction('edit', { a: 1 })
    await args.controller.runAction('edit', { a: 2 })
    expect(args.bodies.map(b => JSON.parse(b).idempotency_key)).toEqual(['uuid-1', 'uuid-2'])

    // other parameters, after a new configuration
    const other = setup({ post: [new Error('offline'), done] })
    await other.controller.runAction('edit', { a: 1 })
    other.controller.reconfigure(parseTileAttributes({
      'tile-id': 'edit_tile',
      'request-id': 'r2:t',
      'data-sources': { main: { url: pointOf(KIM), args: {}, refresh_ms: null, live_topic: null } },
      'actions': { edit: { ...entry, params: { owner: 'Lee', row: null } } },
    }))
    await other.controller.runAction('edit', { a: 1 })
    expect(other.bodies.map(b => JSON.parse(b).idempotency_key)).toEqual(['uuid-1', 'uuid-2'])

    // another tile
    const tile = setup({ post: [new Error('offline'), done] })
    await tile.controller.runAction('edit', { a: 1 })
    tile.controller.reconfigure(parseTileAttributes({
      'tile-id': 'second_tile',
      'request-id': 'r2:t',
      'data-sources': { main: { url: pointOf(KIM), args: {}, refresh_ms: null, live_topic: null } },
      'actions': { edit: entry },
    }))
    await tile.controller.runAction('edit', { a: 1 })
    expect(tile.bodies.map(b => JSON.parse(b).idempotency_key)).toEqual(['uuid-1', 'uuid-2'])
  })
})

// The attributes below are those of a board of version 0.0.11 (an address without a query, args in the entry, no params in
// an action). They are fixed texts, not output of the new board.
describe('an old board with the new helper', () => {
  const attributes = {
    'tile-id': 't1',
    'request-id': 'r:1:t1',
    'data-sources': '{"main":{"url":"/api/v1/dashboards/pages/ops/points/by%20day","args":{"model":"claude-sonnet-4-6","limit":5},"refresh_ms":null,"live_topic":null}}',
    'actions': '{"set_status":{"url":"/api/v1/dashboards/pages/ops/actions/set","confirm":true,"allowed":true},"ping":{"url":"/api/v1/dashboards/pages/ops/actions/ping","confirm":false,"allowed":false}}',
  }

  it('reads with args in the address, as before', async () => {
    const urls: string[] = []
    const http: TileHttp = {
      get: (url) => {
        urls.push(url)
        return Promise.resolve({ status: 200, data: { state: 'ready', data: { text: 'x' } } })
      },
      post: () => Promise.reject(new Error('unused')),
    }
    const controller = createTileController(parseTileAttributes(attributes), { http, subscribe: () => () => {}, confirm: async () => true, uuid: () => 'u', isVisible: () => true }, () => {}, () => {})
    controller.start()
    await tick()
    expect(urls).toEqual(['/api/v1/dashboards/pages/ops/points/by%20day?args=%7B%22model%22%3A%22claude-sonnet-4-6%22%2C%22limit%22%3A5%7D'])
    controller.dispose()
  })

  it('sends the old body of an action: args and idempotency_key only', async () => {
    const bodies: string[] = []
    const http: TileHttp = {
      get: () => Promise.resolve({ status: 200, data: { state: 'ready', data: {} } }),
      post: (_url, body) => {
        bodies.push(JSON.stringify(body))
        return Promise.resolve({ status: 200, data: { state: 'done' } })
      },
    }
    const controller = createTileController(parseTileAttributes(attributes), { http, subscribe: () => () => {}, confirm: async () => true, uuid: () => 'uuid-1', isVisible: () => true }, () => {}, () => {})
    await controller.runAction('set_status', { name: 'a', status: 'b' })
    await controller.runAction('ping', {})
    expect(bodies).toEqual([
      '{"args":{"name":"a","status":"b"},"idempotency_key":"uuid-1"}',
      '{"args":{},"idempotency_key":"uuid-1"}',
    ])
    controller.dispose()
  })
})

// A board of this version meets a tile package with the helper of version 0.0.11. That helper passes the address on,
// and sends args {}. It drops params of an action entry, so it sends the old body, and the server refuses it for an
// action that asks for its tile.
describe('the new board with an old helper', () => {
  const attributes = {
    'tile-id': 'rows',
    'request-id': 'r:1:rows',
    'data-sources': JSON.stringify({
      main: {
        url: pointOf(AWKWARD),
        args: {},
        live: { subscribe: { url: subscribeOf(AWKWARD, true) }, version: { poll_ms: 5000 } },
      },
    }),
    'actions': JSON.stringify({ edit: { url: '/p/x/actions/edit', confirm: false, allowed: true, params: { owner: 'Kim', row: null } } }),
  }

  it('passes the address of the point and of the subscription on, with args {}', () => {
    const config = parseOld(attributes)
    expect(config.dataSources.main.url).toBe(pointOf(AWKWARD))
    expect(config.dataSources.main.args).toEqual({})
    expect(config.dataSources.main.live?.subscribe?.url).toBe(subscribeOf(AWKWARD, true))
    expect(readUrlOfOld(config.dataSources.main)).toBe(`${pointOf(AWKWARD)}&args=${EMPTY_ARGS}`)
  })

  it('does not know params of an action entry, so it keeps the old entry', () => {
    const config = parseOld(attributes)
    expect(config.actions.edit).toEqual({ url: '/p/x/actions/edit', confirm: false, allowed: true })
  })

  it('follows a new choice: a new subscription with the new params, and the rows of the new choice', async () => {
    const calls: Array<{ method: string, url: string }> = []
    const answers = (url: string, owner: string): HttpResponse => ({
      status: 200,
      data: {
        point: 'rows', state: 'ready', data: { rows: [[owner]] }, subscription: `s-${owner}`, topic: TOPIC, renew_ms: 30_000, seq: 0,
        live: { subscribe: { url }, version: { poll_ms: 5000, value: 'v1' } },
      },
    })
    const http = {
      get: (url: string) => {
        calls.push({ method: 'GET', url })
        return Promise.resolve<HttpResponse>({ status: 200, data: { point: 'rows', state: 'version', version: 'v1' } })
      },
      post: (url: string) => {
        calls.push({ method: 'POST', url })
        return Promise.resolve(answers(url, url.includes(LEE) ? 'Lee' : 'Kim'))
      },
      put: (url: string) => {
        calls.push({ method: 'PUT', url })
        return Promise.resolve(answers(url, 'Kim'))
      },
      delete: (url: string) => {
        calls.push({ method: 'DELETE', url })
        return Promise.resolve<HttpResponse>({ status: 200, data: {} })
      },
    } as TileHttp
    const of = (text: string, id: string) => parseOld({
      'tile-id': 'rows',
      'request-id': id,
      'data-sources': { main: { url: pointOf(text), args: {}, live: { subscribe: { url: subscribeOf(text) }, version: { poll_ms: 5000 } } } },
    })
    const controller = createOldController(of(KIM, 'r1:rows'), { http, subscribe: () => () => {}, listen: () => () => {}, confirm: async () => true, uuid: () => 'u', isVisible: () => true }, () => {}, () => {})
    controller.start()
    await tick()
    expect(controller.snapshot().inputs.main).toMatchObject({ status: 'ready', data: { rows: [['Kim']] } })

    controller.reconfigure(of(LEE, 'r2:rows'))
    // this version does not keep the old rows on screen
    expect(controller.snapshot().inputs.main.data).toBeNull()
    await tick()
    expect(controller.snapshot().inputs.main).toMatchObject({ status: 'ready', data: { rows: [['Lee']] } })
    expect(calls.filter(c => c.method === 'POST').map(c => c.url)).toEqual([subscribeOf(KIM), subscribeOf(LEE)])
    const ended = calls.filter(c => c.method === 'DELETE').map(c => c.url)
    expect(ended).toHaveLength(1)
    expect(ended[0]).toContain(`/subscriptions/s-Kim?params=${KIM}`)
    controller.dispose()
  })

  it('sends the old body for an action that asks for its tile, which the server refuses', async () => {
    const bodies: string[] = []
    const http: TileHttp = {
      get: () => Promise.reject(new Error('unused')),
      post: (_url, body) => {
        bodies.push(JSON.stringify(body))
        return Promise.resolve({ status: 400, data: { state: 'failed', error: { code: 'invalid_args', field: 'tile', message: 'x' } } })
      },
    }
    const controller = createOldController(parseOld(attributes), { http, subscribe: () => () => {}, confirm: async () => true, uuid: () => 'uuid-1', isVisible: () => true }, () => {}, () => {})
    const result = await controller.runAction('edit', { note: 'x' })
    expect(bodies).toEqual(['{"args":{"note":"x"},"idempotency_key":"uuid-1"}'])
    expect(result.status).toBe('failed')
    controller.dispose()
  })

  it('reads the same address as the new helper', () => {
    const old = parseOld(attributes).dataSources.main
    const current = parseTileAttributes(attributes).dataSources.main
    expect(readUrlOfOld(old)).toBe(readUrlOf(current))
    expect(old.live?.subscribe?.url).toBe(current.live?.subscribe?.url)
  })
})
