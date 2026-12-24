// SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
import { beforeEach, describe, expect, it, vi } from 'vitest'
import { createTileController } from '../package/controller.ts'
import { parseTileAttributes } from '../package/attrs.ts'
import { createLiveSource } from '../package/live.ts'
import type * as LiveModule from '../package/live.ts'
import type { LiveSourceOptions } from '../package/live.ts'
import type { RenderStateDetail, TileDeps } from '../package/types.ts'

// The controller must reach the live source through the module, so the test replaces it.
interface Created {
  options: LiveSourceOptions
  start: ReturnType<typeof vi.fn>
  stop: ReturnType<typeof vi.fn>
}
const created: Created[] = []
vi.mock('../package/live.ts', async (importOriginal) => {
  const original = await importOriginal<typeof LiveModule>()
  return {
    ...original,
    createLiveSource: vi.fn((options: LiveSourceOptions) => {
      const source = { options, start: vi.fn(), stop: vi.fn() }
      created.push(source)
      return source
    }),
  }
})

const flush = () => new Promise<void>(resolve => setTimeout(resolve, 0))

function ready(text: string) {
  return { state: 'ready', data: { text }, computed_at: '2026-11-19T12:00:00Z', source_title: 'Notes' }
}

function setup(sources: Record<string, unknown>) {
  const urls: string[] = []
  const emitted: RenderStateDetail[] = []
  const deps: TileDeps = {
    http: {
      get: (url) => {
        urls.push(url)
        return Promise.resolve({ status: 200, data: ready('plain') })
      },
      post: () => Promise.reject(new Error('no post')),
    },
    subscribe: () => () => {},
    confirm: async () => true,
    uuid: () => 'uuid',
    isVisible: () => true,
  }
  const config = parseTileAttributes({ 'tile-id': 't', 'request-id': 'r1:t', 'data-sources': sources })
  const controller = createTileController(
    config,
    deps,
    (name, detail) => {
      if (name === 'render-state')
        emitted.push(detail as RenderStateDetail)
    },
    () => {},
  )
  return { controller, urls, emitted }
}

const LIVE = { main: { url: '/pts/main', args: {}, live: { subscribe: { url: '/pts/main/subscriptions' } } } }
const PLAIN = { main: { url: '/pts/main', args: {} } }

beforeEach(() => {
  created.length = 0
  vi.mocked(createLiveSource).mockClear()
})

describe('controller without live.subscribe', () => {
  it('starts its own first read and creates no live source', async () => {
    const { controller, urls } = setup(PLAIN)
    expect(createLiveSource).not.toHaveBeenCalled()
    controller.start()
    await flush()
    expect(urls).toHaveLength(1)
    expect(controller.snapshot().inputs.main.status).toBe('ready')
  })

  it('ignores a live object without subscribe', () => {
    setup({ main: { url: '/pts/main', args: {}, live: { refresh_ms: 30000, signal: { topic: 'dash:x:changed' } } } })
    expect(createLiveSource).not.toHaveBeenCalled()
  })
})

describe('controller with live.subscribe', () => {
  it('creates the live source with its options and starts and stops it with the tile', () => {
    const { controller } = setup({ ...LIVE, other: { url: '/pts/other', args: {} } })
    expect(createLiveSource).not.toHaveBeenCalled()
    controller.start()
    expect(createLiveSource).toHaveBeenCalledTimes(1)
    const options = created[0].options
    expect(options.input).toBe('main')
    expect(options.source.live?.subscribe?.url).toBe('/pts/main/subscriptions')
    expect(typeof options.apply).toBe('function')
    expect(typeof options.report).toBe('function')
    expect(typeof options.requestRead).toBe('function')
    expect(created[0].start).toHaveBeenCalledTimes(1)
    controller.dispose()
    expect(created[0].stop).toHaveBeenCalledTimes(1)
  })

  it('does not start its own first read for that input', async () => {
    const { controller, urls } = setup(LIVE)
    controller.start()
    await flush()
    expect(urls).toHaveLength(0)
    expect(controller.snapshot().inputs.main.status).toBe('loading')
  })

  it('shows a result that the live source applies, and reports the render state', () => {
    const { controller, emitted } = setup(LIVE)
    controller.start()
    created[0].options.apply(ready('pushed'), 3)
    expect(controller.snapshot().inputs.main.status).toBe('ready')
    expect(controller.snapshot().inputs.main.data).toEqual({ text: 'pushed' })
    expect(emitted[emitted.length - 1]?.status).toBe('ready')
  })

  it('drops a result with a lower seq than the last one applied', () => {
    const { controller } = setup(LIVE)
    controller.start()
    created[0].options.apply(ready('newer'), 5)
    created[0].options.apply(ready('older'), 4)
    expect(controller.snapshot().inputs.main.data).toEqual({ text: 'newer' })
    created[0].options.apply(ready('latest'), 5)
    expect(controller.snapshot().inputs.main.data).toEqual({ text: 'latest' })
  })

  it('requestRead makes one numbered read over the plain url', async () => {
    const { controller, urls } = setup(LIVE)
    controller.start()
    created[0].options.requestRead()
    await flush()
    expect(urls).toHaveLength(1)
    expect(urls[0].startsWith('/pts/main?args=')).toBe(true)
    expect(controller.snapshot().inputs.main.data).toEqual({ text: 'plain' })
  })

  it('a read that began before an applied result does not overwrite it', async () => {
    const { controller } = setup(LIVE)
    controller.start()
    created[0].options.requestRead()
    created[0].options.apply(ready('pushed'), 1)
    await flush()
    expect(controller.snapshot().inputs.main.data).toEqual({ text: 'pushed' })
  })

  it('report denied drops the data, report error keeps it stale, refreshing keeps the value', () => {
    const { controller } = setup(LIVE)
    controller.start()
    created[0].options.apply(ready('first'), 1)
    created[0].options.report('refreshing')
    expect(controller.snapshot().inputs.main.status).toBe('refreshing')
    created[0].options.apply(ready('second'), 2)
    expect(controller.snapshot().inputs.main.status).toBe('ready')
    created[0].options.report('error', { code: 'source_error', message: 'The stream failed.' })
    const failed = controller.snapshot().inputs.main
    expect(failed.status).toBe('error')
    expect(failed.stale).toBe(true)
    expect(failed.data).toEqual({ text: 'second' })
    created[0].options.report('denied')
    const denied = controller.snapshot().inputs.main
    expect(denied.status).toBe('denied')
    expect(denied.data).toBeNull()
  })

  it('ignores the live source after dispose', () => {
    const { controller } = setup(LIVE)
    controller.start()
    controller.dispose()
    created[0].options.apply(ready('late'), 9)
    expect(controller.snapshot().inputs.main.status).toBe('loading')
  })
})

describe('an input without live.subscribe on the same tile', () => {
  it('is read by the controller, and ordinary results and errors of the live input do not touch it', async () => {
    const { controller, urls } = setup({ ...LIVE, other: { url: '/pts/other', args: {} } })
    controller.start()
    await flush()
    // only the plain input made a first read
    expect(urls).toHaveLength(1)
    expect(urls[0].startsWith('/pts/other?')).toBe(true)
    const before = controller.snapshot().inputs.other
    expect(before.status).toBe('ready')

    created[0].options.apply(ready('pushed'), 1)
    created[0].options.report('refreshing')
    created[0].options.report('error', { code: 'format_mismatch', message: 'x' })
    const inputs = controller.snapshot().inputs
    expect(inputs.main.status).toBe('error')
    expect(inputs.other.status).toBe('ready')
    expect(inputs.other.data).toEqual(before.data)
    expect(inputs.other.stale).toBe(false)

    // a read that the live source asks for is a read of its own input only
    created[0].options.requestRead()
    await flush()
    expect(urls).toHaveLength(2)
    expect(urls[1].startsWith('/pts/main?')).toBe(true)
  })

  it('a denied live input is denied itself and drops its own data', async () => {
    // What happens to the other inputs of a tile when a required input is denied is decided by the
    // controller of the tile helper (the data of the siblings is cleared and read again), not by the
    // live source, so it is not asserted here.
    const { controller } = setup({ ...LIVE, other: { url: '/pts/other', args: {} } })
    controller.start()
    await flush()
    created[0].options.apply(ready('pushed'), 1)
    created[0].options.report('denied')
    const main = controller.snapshot().inputs.main
    expect(main.status).toBe('denied')
    expect(main.data).toBeNull()
  })
})

describe('live settings of a data source entry', () => {
  it('keeps the known keys of live and leaves the entry unchanged without it', () => {
    const config = parseTileAttributes({
      'data-sources': {
        a: { url: '/a', live: { refresh_ms: 30000, signal: { topic: 'dash:a' }, subscribe: { url: '/a/subscriptions' }, extra: 1 } },
        b: { url: '/b' },
      },
    })
    expect(config.dataSources.a.live).toEqual({ refresh_ms: 30000, signal: { topic: 'dash:a' }, subscribe: { url: '/a/subscriptions' } })
    expect('live' in config.dataSources.b).toBe(false)
  })
})
