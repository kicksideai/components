// SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
import type { ConfirmRequest, HttpResponse, SubscribeFn, TileDeps, TileHttp } from './types.ts'

/**
 * The real network layer: the authenticated API client and `on()` of `@wippy-fe/proxy`.
 * The proxy loads on first use, so the rest of the helper imports in Node without a Host.
 */

async function client() {
  const { api } = await import('@wippy-fe/proxy')
  return api
}

/** The authenticated client answers any HTTP status without throwing. Only a network failure throws. */
export const defaultHttp: TileHttp = {
  async get(url: string, signal?: AbortSignal): Promise<HttpResponse> {
    const api = await client()
    const res = await api.get(url, { validateStatus: () => true, ...(signal ? { signal } : {}) })
    return { status: res.status, data: res.data as unknown }
  },
  async post(url: string, body: unknown, signal?: AbortSignal): Promise<HttpResponse> {
    const api = await client()
    const res = await api.post(url, body, { validateStatus: () => true, ...(signal ? { signal } : {}) })
    return { status: res.status, data: res.data as unknown }
  },
  async put(url: string, body: unknown, signal?: AbortSignal): Promise<HttpResponse> {
    const api = await client()
    const res = await api.put(url, body, { validateStatus: () => true, ...(signal ? { signal } : {}) })
    return { status: res.status, data: res.data as unknown }
  },
  async delete(url: string, signal?: AbortSignal): Promise<HttpResponse> {
    const api = await client()
    const res = await api.delete(url, { validateStatus: () => true, ...(signal ? { signal } : {}) })
    return { status: res.status, data: res.data as unknown }
  },
}

/**
 * `on(topic, callback)` returns the unsubscribe function. It may arrive after the caller already unsubscribed.
 * A signal that the server sends while the WebSocket is down is lost. So the callback also runs once each time the
 * host reconnects the WebSocket (`@reconnect`), and the tile reads again as for a signal (live contract section 7).
 */
export const defaultSubscribe: SubscribeFn = (topic, callback) => {
  let cancelled = false
  const offs: Array<() => void> = []
  void import('@wippy-fe/proxy').then(({ on }) => {
    if (cancelled)
      return
    offs.push(on(topic, () => callback()))
    offs.push(on('@reconnect', () => callback()))
  })
  return () => {
    cancelled = true
    for (const off of offs.splice(0))
      off()
  }
}

/**
 * The payload of a message that `on()` of the proxy delivers. The proxy hands over `{ topic, data }`; a live source
 * wants `data`: the message body of the real-time contract (`{ v, kind, seq, ... }`). A message without a `data`
 * member gives undefined.
 */
export function messagePayload(message: unknown): unknown {
  return typeof message === 'object' && message !== null && !Array.isArray(message) ? (message as Record<string, unknown>).data : undefined
}

/** Like defaultSubscribe, but the callback gets the payload of each message. A live source reads stream messages with it. */
export const defaultListen: NonNullable<TileDeps['listen']> = (topic, callback) => {
  let cancelled = false
  let off: (() => void) | null = null
  void import('@wippy-fe/proxy').then(({ on }) => {
    if (cancelled)
      return
    off = on(topic, (message: unknown) => callback(messagePayload(message)))
  })
  return () => {
    cancelled = true
    off?.()
    off = null
  }
}

export function randomUuid(): string {
  const c = globalThis.crypto
  if (typeof c?.randomUUID === 'function')
    return c.randomUUID()
  const bytes = new Uint8Array(16)
  c.getRandomValues(bytes)
  bytes[6] = (bytes[6] & 0x0F) | 0x40
  bytes[8] = (bytes[8] & 0x3F) | 0x80
  const hex = Array.from(bytes, b => b.toString(16).padStart(2, '0')).join('')
  return `${hex.slice(0, 8)}-${hex.slice(8, 12)}-${hex.slice(12, 16)}-${hex.slice(16, 20)}-${hex.slice(20)}`
}

export function pageIsVisible(): boolean {
  return typeof document === 'undefined' || document.visibilityState !== 'hidden'
}

/** Calls `fn` each time the page becomes visible. Returns the function that stops it. Without a document it does nothing. */
export function onPageShow(isVisible: () => boolean, fn: () => void): () => void {
  const doc = (globalThis as { document?: Partial<Pick<Document, 'addEventListener' | 'removeEventListener'>> }).document
  const changed = () => {
    if (isVisible())
      fn()
  }
  doc?.addEventListener?.('visibilitychange', changed)
  return () => doc?.removeEventListener?.('visibilitychange', changed)
}

export function createDefaultDeps(confirm: (request: ConfirmRequest) => Promise<boolean>): TileDeps {
  return {
    http: defaultHttp,
    subscribe: defaultSubscribe,
    listen: defaultListen,
    confirm,
    uuid: randomUuid,
    isVisible: pageIsVisible,
  }
}
