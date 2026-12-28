// SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
// One client over the pim-inventory endpoints, through the host proxy, as the
// signed-in user. Errors surface with the server's message.
import { api } from '@wippy-fe/proxy'
import { request } from '../../../admin-http'
import type { Location, MovementResult, ReservationResult, StockResult } from './types'

export { ApiError } from '../../../admin-http'

const BASE = '/api/v1/pim-inventory/catalogs'
const catalog = (id: string) => `${BASE}/${encodeURIComponent(id)}`

function get<T>(path: string, what: string, params?: Record<string, string>): Promise<T> {
  return request<T>(() => api.get(path, { params }), what)
}

function post<T>(path: string, body: unknown, what: string): Promise<T> {
  return request<T>(() => api.post(path, body), what)
}

// key makes an idempotency key for one interactive command.
export function key(): string {
  return `ui-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 10)}`
}

type Cursor = string | NonNullable<StockResult['next']>
async function* pages<T extends { next?: Cursor }>(path: string, operation: string, params: Record<string, string>): AsyncGenerator<T> {
  let after: Cursor | undefined
  do {
    const query = { ...params }
    if (after !== undefined) query.after = typeof after === 'string' ? after : JSON.stringify(after)
    const page = await get<T>(path, operation, query)
    yield page
    after = page.next
  } while (after !== undefined)
}

export const inventory = {
  locations: async (id: string, active = false): Promise<Location[]> => {
    const result: Location[] = []
    for await (const page of pages<{ locations: Location[]; next?: string }>(`${catalog(id)}/locations`, 'locations', active ? { active: 'true' } : {})) {
      result.push(...page.locations)
    }
    return result
  },
  upsertLocation: (id: string, location: { id?: string; code: string; title: string; active?: boolean }) =>
    post<{ location: Location; created: boolean }>(`${catalog(id)}/locations`, { location }, 'location'),
  stock: async (id: string, productIds: string[]): Promise<StockResult> => {
    const result: StockResult = { stock: [], held: [] }
    for await (const page of pages<StockResult>(`${catalog(id)}/stock`, 'stock', { products: productIds.join(',') })) {
      result.stock.push(...page.stock)
      result.held.push(...page.held)
    }
    return result
  },
  receive: (id: string, productId: string, locationId: string, qty: number, commandKey: string, note?: string) =>
    post<MovementResult>(`${catalog(id)}/receive`, { key: commandKey, product: { id: productId }, location: { id: locationId }, qty, note }, 'receive'),
  adjust: (id: string, productId: string, locationId: string, onHand: number, commandKey: string, note?: string) =>
    post<MovementResult>(`${catalog(id)}/adjust`, { key: commandKey, product: { id: productId }, location: { id: locationId }, on_hand: onHand, note }, 'adjust'),
  release: (id: string, reservationId: string) =>
    post<ReservationResult>(`${catalog(id)}/release`, { reservation_id: reservationId }, 'release'),
}
