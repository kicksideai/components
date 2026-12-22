// SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
import { api } from '@wippy-fe/proxy'
import { ApiError, request } from '../../../admin-http'
import type { BoardSchema, Item, ItemPage, Values, WriteResult } from './types'

export { ApiError } from '../../../admin-http'

function post<T>(board: string, operation: string, body: unknown, what: string): Promise<T> {
  return request<T>(() => api.post(`/api/v1/work/boards/${encodeURIComponent(board)}/${operation}`, body), what)
}

export function readSchema(board: string) {
  return post<BoardSchema>(board, 'get_schema', {}, 'Board schema')
}

export async function queryItems(board: string, body: Record<string, unknown>): Promise<{ rows: Item[]; after?: unknown }> {
  const page = await post<ItemPage>(board, 'query', body, 'Calendar')
  if (page.reindexing || page.incomplete) {
    throw new ApiError({ details: { code: 'work_read_incomplete' }, retryable: true }, 'Calendar', 503)
  }
  return { rows: page.items ?? [], after: page.after }
}

export async function countItems(board: string, where: unknown) {
  return (await post<{ total?: number }>(board, 'count', { where }, 'Item count')).total
}

export async function setValues(board: string, item: string, values: Values) {
  const result = await post<WriteResult>(board, 'apply', {
    key: crypto.randomUUID(), mode: 'atomic', ops: [{ op: 'set', item, values }],
  }, 'Date')
  const refused = result.outcomes.find(outcome => outcome.rolled_back || !['applied', 'unchanged'].includes(outcome.status))
  if (refused) throw new ApiError({ details: { code: refused.findings?.[0]?.code ?? refused.status } }, 'Date', 409)
  return result.seq ?? result.as_of
}
