// SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
import { beforeEach, describe, expect, it, vi } from 'vitest'

// The default dependencies against the listener contract of the live source (real-time contract section 5.3).
// `on()` of the proxy hands over `{ topic, data }`. A live source (frontend/.../live.ts of the real-time work)
// takes `deps.listen(topic, handler)` and expects `handler(payload)`, where the payload is the message body:
// `{ v, kind, seq, ... }` for a stream message or a signal. The double below reads the payload the way the live
// source does: by `kind` and `seq`.

const listeners: Array<{ topic: string, callback: (message: unknown) => void, off: ReturnType<typeof vi.fn> }> = []

vi.mock('@wippy-fe/proxy', () => ({
  on: (topic: string, callback: (message: unknown) => void) => {
    const off = vi.fn()
    listeners.push({ topic, callback, off })
    return off
  },
  api: {},
}))

const { createDefaultDeps, defaultListen, defaultSubscribe, messagePayload } = await import('../package/default-deps.ts')

// Load the mocked proxy once. Await Vitest's pending dynamic imports before observing subscriptions.
await import('@wippy-fe/proxy')

const flush = () => vi.dynamicImportSettled()

/** The reading side of the live source: what it does with a payload that `listen` hands over. */
function liveSourceDouble() {
  const applied: Array<{ kind: unknown, seq: unknown }> = []
  return {
    applied,
    onMessage(payload: unknown) {
      if (typeof payload !== 'object' || payload === null)
        return
      const body = payload as Record<string, unknown>
      if (body.v !== 1 || (body.kind !== 'stream' && body.kind !== 'signal'))
        return
      applied.push({ kind: body.kind, seq: body.seq })
    },
  }
}

beforeEach(() => {
  listeners.length = 0
})

describe('defaultListen hands over the payload, not the wrapper of the proxy', () => {
  it('gives a stream message body to the handler', async () => {
    const double = liveSourceDouble()
    defaultListen('dash:sub:abc', double.onMessage)
    await flush()
    expect(listeners).toHaveLength(1)
    expect(listeners[0].topic).toBe('dash:sub:abc')
    listeners[0].callback({
      topic: 'dash:sub:abc',
      data: { v: 1, kind: 'stream', seq: 42, mode: 'replace', data: { schema: 'kickside.dashboard_frame', fields: [], rows: [] } },
    })
    // With the wrapper passed on, the live source would have ignored this message.
    expect(double.applied).toEqual([{ kind: 'stream', seq: 42 }])
  })

  it('gives a signal body to the handler', async () => {
    const double = liveSourceDouble()
    defaultListen('dash:sub:abc', double.onMessage)
    await flush()
    listeners[0].callback({ topic: 'dash:sub:abc', data: { v: 1, kind: 'signal', seq: 7 } })
    expect(double.applied).toEqual([{ kind: 'signal', seq: 7 }])
  })

  it('gives undefined for a message with no data, as for the reconnect topic', async () => {
    const received: unknown[] = []
    defaultListen('@reconnect', payload => received.push(payload))
    await flush()
    listeners[0].callback({ topic: '@reconnect' })
    listeners[0].callback(null)
    listeners[0].callback('text')
    expect(received).toEqual([undefined, undefined, undefined])
  })

  it('stops listening: before the proxy loaded, nothing subscribes; after, the proxy unsubscribes once', async () => {
    const early = defaultListen('t1', () => {})
    early()
    await flush()
    expect(listeners).toHaveLength(0)

    const stop = defaultListen('t2', () => {})
    await flush()
    expect(listeners).toHaveLength(1)
    stop()
    stop()
    expect(listeners[0].off).toHaveBeenCalledTimes(1)
  })

  it('is the listen of the default dependencies', async () => {
    const deps = createDefaultDeps(async () => true)
    expect(deps.listen).toBe(defaultListen)
    const double = liveSourceDouble()
    deps.listen?.('dash:sub:z', double.onMessage)
    await flush()
    listeners[0].callback({ topic: 'dash:sub:z', data: { v: 1, kind: 'signal', seq: 1 } })
    expect(double.applied).toHaveLength(1)
  })
})

describe('messagePayload', () => {
  it('reads data of a record and nothing else', () => {
    expect(messagePayload({ topic: 't', data: { a: 1 } })).toEqual({ a: 1 })
    expect(messagePayload({ topic: 't' })).toBeUndefined()
    expect(messagePayload([1])).toBeUndefined()
    expect(messagePayload(undefined)).toBeUndefined()
  })
})

describe('defaultSubscribe (a signal to everyone)', () => {
  it('calls back without the message, so a signal only triggers a read', async () => {
    const callback = vi.fn()
    defaultSubscribe('dash:orders:changed', callback)
    await flush()
    listeners[0].callback({ topic: 'dash:orders:changed', data: {} })
    expect(callback).toHaveBeenCalledTimes(1)
    expect(callback).toHaveBeenCalledWith()
  })

  it('calls back when the WebSocket reconnects, because a signal sent while it was down is lost', async () => {
    const callback = vi.fn()
    defaultSubscribe('dash:orders:changed', callback)
    await flush()
    expect(listeners.map(l => l.topic)).toEqual(['dash:orders:changed', '@reconnect'])
    listeners[1].callback({ topic: '@reconnect' })
    expect(callback).toHaveBeenCalledTimes(1)
    expect(callback).toHaveBeenCalledWith()
  })

  it('stops both listeners on unsubscribe', async () => {
    const off = defaultSubscribe('dash:orders:changed', vi.fn())
    await flush()
    off()
    expect(listeners[0].off).toHaveBeenCalledTimes(1)
    expect(listeners[1].off).toHaveBeenCalledTimes(1)
  })

  it('subscribes nothing when it is stopped before the proxy loads', async () => {
    const off = defaultSubscribe('dash:orders:changed', vi.fn())
    off()
    await flush()
    expect(listeners).toHaveLength(0)
  })
})
