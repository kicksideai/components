// SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import { parseTileAttributes } from '../package/attrs.ts'
import { buildRenderState, createTileController } from '../package/controller.ts'
import type { HttpResponse, RenderStateDetail, TileDeps, TileHttp } from '../package/types.ts'

const tick = () => vi.advanceTimersByTimeAsync(0)

beforeEach(() => vi.useFakeTimers())
afterEach(() => vi.useRealTimers())

function ready(data: unknown = { text: 'hello' }): HttpResponse {
  return { status: 200, data: { state: 'ready', data } }
}

/** A tile with two inputs, `main` and `trend` (optional when asked). Each read is answered by `answer(url)`. */
function setup(answer: (url: string) => HttpResponse, optionalTrend = false) {
  const urls: string[] = []
  const emitted: RenderStateDetail[] = []
  const http: TileHttp = {
    get: (url) => {
      urls.push(url)
      return Promise.resolve(answer(url))
    },
    post: () => Promise.reject(new Error('unused')),
  }
  const deps: TileDeps = { http, subscribe: () => () => {}, confirm: async () => true, uuid: () => 'u', isVisible: () => true }
  const sources = (counters: { main?: number, trend?: number }) => ({
    main: { url: '/pts/main', args: {}, refresh_ms: null, live_topic: null, ...(counters.main ? { refresh: counters.main } : {}) },
    trend: { url: '/pts/trend', args: {}, refresh_ms: null, live_topic: null, ...(optionalTrend ? { required: false } : {}), ...(counters.trend ? { refresh: counters.trend } : {}) },
  })
  const config = (requestId: string, counters: { main?: number, trend?: number }) =>
    parseTileAttributes({ 'tile-id': 't', 'request-id': requestId, 'data-sources': sources(counters) })
  const controller = createTileController(config('r1:t', {}), deps, (name, detail) => {
    if (name === 'render-state')
      emitted.push(detail as RenderStateDetail)
  }, () => {})
  return { controller, urls, emitted, config }
}

describe('the refresh counter of data-sources', () => {
  it('reads an input once when its counter rises, and reads the other input not at all', async () => {
    const { controller, urls, config } = setup(() => ready())
    controller.start()
    await tick()
    expect(urls).toHaveLength(2)
    controller.reconfigure(config('r2:t', { main: 1 }))
    await tick()
    expect(urls.slice(2)).toEqual(['/pts/main?args=%7B%7D'])
    controller.dispose()
  })

  it('reads every input once when every counter rises (a page refresh), and the data stays on screen', async () => {
    const { controller, urls, emitted, config } = setup(() => ready())
    controller.start()
    await tick()
    controller.reconfigure(config('r2:t', { main: 1, trend: 1 }))
    expect(controller.snapshot().status).toBe('refreshing')
    expect(controller.snapshot().hasData).toBe(true)
    await tick()
    expect(urls.slice(2).sort()).toEqual(['/pts/main?args=%7B%7D', '/pts/trend?args=%7B%7D'])
    expect(emitted[emitted.length - 1]).toMatchObject({ request_id: 'r2:t', status: 'ready' })
    controller.dispose()
  })

  it('does not read again when a new configuration keeps the counter', async () => {
    const { controller, urls, config } = setup(() => ready())
    controller.start()
    await tick()
    controller.reconfigure(config('r2:t', { main: 1 }))
    await tick()
    controller.reconfigure(config('r3:t', { main: 1 }))
    await tick()
    expect(urls).toHaveLength(3)
    controller.dispose()
  })

  it('follows a run that is still computing with its token', async () => {
    let calls = 0
    const { controller, urls, config } = setup((url) => {
      if (url.startsWith('/pts/main') && calls++ === 0)
        return { status: 200, data: { state: 'computing', operation: 'op-1', retry_after_ms: 9000 } }
      return ready()
    })
    controller.start()
    await tick()
    controller.reconfigure(config('r2:t', { main: 1 }))
    await tick()
    const mainReads = urls.filter(u => u.startsWith('/pts/main'))
    expect(mainReads).toHaveLength(2)
    expect(mainReads[1]).toContain('operation=op-1')
    controller.dispose()
  })

  it('ignores the counter before the tile starts', async () => {
    const { controller, urls, config } = setup(() => ready())
    controller.reconfigure(config('r2:t', { main: 1 }))
    await tick()
    expect(urls).toHaveLength(0)
    controller.dispose()
  })

  it('shows rate_limited through the error path', async () => {
    let refused = false
    const { controller, emitted, config } = setup(() => refused
      ? { status: 429, data: { error: { code: 'rate_limited', message: 'Too many reads.' } } }
      : ready())
    controller.start()
    await tick()
    refused = true
    controller.reconfigure(config('r2:t', { main: 1 }))
    await tick()
    const last = emitted[emitted.length - 1]
    expect(last.status).toBe('error')
    expect(last.error?.code).toBe('rate_limited')
    expect(last.stale).toBe(true)
    controller.dispose()
  })

  it('parses only a whole number above zero', () => {
    const parsed = (refresh: unknown) => parseTileAttributes({
      'data-sources': { main: { url: '/p', args: {}, refresh } },
    }).dataSources.main.refresh
    expect(parsed(3)).toBe(3)
    expect(parsed(0)).toBeUndefined()
    expect(parsed(1.5)).toBeUndefined()
    expect(parsed('2')).toBeUndefined()
    expect(parsed(undefined)).toBeUndefined()
  })
})

describe('the tile own state', () => {
  const failed = { status: 200, data: { state: 'failed', error: { code: 'invalid_options', message: 'The record has no artifact id.', input: 'trend', field: 'artifact_id' } } }

  it('an optional input that failed is partial and not an error, until the tile reports its failure', async () => {
    const { controller, emitted } = setup(url => url.startsWith('/pts/trend') ? failed : ready(), true)
    controller.start()
    await tick()
    expect(emitted[emitted.length - 1]).toMatchObject({ status: 'ready', completeness: 'partial', missing_inputs: ['trend'] })
    controller.setLocal({ status: 'error', error: { code: 'invalid_options', message: 'The record has no artifact id.', field: 'artifact_id' } })
    expect(emitted[emitted.length - 1]).toEqual({
      request_id: 'r1:t',
      status: 'error',
      has_data: false,
      error: { code: 'invalid_options', message: 'The record has no artifact id.', field: 'artifact_id' },
    })
    controller.setLocal(null)
    expect(emitted[emitted.length - 1]).toMatchObject({ status: 'ready', completeness: 'partial' })
    controller.dispose()
  })

  it('a denied required input outranks the tile own state', async () => {
    const { controller, emitted } = setup(url => url.startsWith('/pts/main') ? { status: 403, data: { state: 'denied' } } : ready())
    controller.start()
    await tick()
    controller.setLocal({ status: 'empty' })
    expect(emitted[emitted.length - 1].status).toBe('denied')
    controller.dispose()
  })

  it('reports empty for a state of its own, and no data', async () => {
    const { controller, emitted } = setup(() => ready())
    controller.start()
    await tick()
    controller.setLocal({ status: 'empty' })
    expect(emitted[emitted.length - 1]).toEqual({ request_id: 'r1:t', status: 'empty', has_data: false })
    controller.dispose()
  })

  it('buildRenderState leaves the inputs out when the tile has its own state', () => {
    const detail = buildRenderState('r1:t', 'error', [], [], { status: 'error', error: { code: 'x', message: 'y', field: 'props' } })
    expect(detail).toEqual({ request_id: 'r1:t', status: 'error', has_data: false, error: { code: 'x', message: 'y', field: 'props' } })
  })
})
