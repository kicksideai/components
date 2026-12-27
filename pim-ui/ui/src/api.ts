// SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
// One client over the kickside/pim catalog endpoints, through the host proxy.
// Every call runs as the signed-in user; errors surface as thrown Errors with
// the server's message, never as silently empty data.
import { api } from '@wippy-fe/proxy'
import { ApiError, failure, request } from '../../../admin-http'
import type { ApplyItem, ApplyResult, CatalogRow, GetResult, HistoryResult, ListTermsResult, QueryRequest, QueryResult, SchemaOptions, SchemaView } from './types'

export { ApiError }

const BASE = '/api/v1/pim/catalogs'
const termPages = new Map<string, Promise<ListTermsResult>>()

function get<T>(path: string, what: string, params?: Record<string, string>): Promise<T> {
  return request<T>(() => api.get(path, { params }), what)
}

function post<T>(path: string, body: unknown, what: string): Promise<T> {
  return request<T>(() => api.post(path, body), what)
}

function catalog(id: string): string {
  return `${BASE}/${encodeURIComponent(id)}`
}

export interface PrincipalLabel { id: string; label: string }

type SystemTabs = { success?: boolean; tabs?: { key?: unknown }[] }
let administration: Promise<boolean> | undefined

// The System page lists its tabs for the reader; catalog administration is the `pim` tab kickside/pim-admin adds.
// A reader the System page refuses has no administration to open.
function systemAdministration(): Promise<boolean> {
  const known = administration ?? api.get('/api/v1/settings/tabs').then(
    ({ data }: { data?: SystemTabs }) => data?.success === true && Array.isArray(data.tabs) && data.tabs.some((tab: { key?: unknown }) => tab.key === 'pim'),
    () => false,
  )
  administration = known
  return known
}

export const pim = {
  administration: systemAdministration,
  catalogSummary: (id: string) => get<CatalogRow>(`${catalog(id)}/summary`, 'catalog summary'),
  listCatalogs: (after?: number, text?: string, uiApp?: string) => get<{ catalogs: CatalogRow[]; after?: number; can_create_catalog?: boolean }>(BASE, 'catalog list', {
    ...(after == null ? {} : { after: String(after) }),
    ...(text ? { text } : {}),
    ...(uiApp ? { ui_app: uiApp } : {}),
  }),
  schema: (id: string) => get<SchemaView>(`${catalog(id)}/schema`, 'schema'),
  schemaOptions: (id: string) => get<SchemaOptions>(`${catalog(id)}/schema/options`, 'schema options'),
  query: (id: string, body: QueryRequest) => post<QueryResult>(`${catalog(id)}/query`, body, 'query'),
  product: (id: string, ref: { id?: string; sku?: string }, context?: Record<string, string>) =>
    get<GetResult>(`${catalog(id)}/product`, 'product', { ...(ref.id ? { id: ref.id } : { sku: ref.sku ?? '' }), ...(context ? { context: JSON.stringify(context) } : {}) }),
  apply: (id: string, items: ApplyItem[]) => post<ApplyResult>(`${catalog(id)}/apply`, { items }, 'apply'),
  termsPage: (id: string, vocabulary: string, after?: string): Promise<ListTermsResult> => {
    const cacheKey = JSON.stringify([id, vocabulary, after])
    let page = termPages.get(cacheKey)
    if (!page) {
      page = get<ListTermsResult>(`${catalog(id)}/terms`, 'terms', { vocabulary, limit: '50', ...(after ? { after } : {}) })
      termPages.set(cacheKey, page)
      void page.catch(() => { if (termPages.get(cacheKey) === page) termPages.delete(cacheKey) })
    }
    return page
  },
  invalidateTerms: (id: string) => {
    for (const key of termPages.keys()) if ((JSON.parse(key) as string[])[0] === id) termPages.delete(key)
  },
  history: (id: string, params: { id?: string; sku?: string; before?: string; limit?: number }) =>
    get<HistoryResult>(`${catalog(id)}/history`, 'history', Object.fromEntries(Object.entries(params).filter(([, v]) => v !== undefined).map(([k, v]) => [k, String(v)]))),
  // The directory answers { success, principals } outside the data envelope.
  principalLabels: async (ids: string[]): Promise<Record<string, string>> => {
    const refs = [...new Set(ids)].map(id => ({ type: 'user', id }))
    if (!refs.length) return {}
    let body: { success?: boolean; principals?: PrincipalLabel[]; error?: string } | undefined
    try { body = (await api.post('/api/v1/principals/resolve', { refs })).data }
    catch (error) { throw failure(error, 'People') }
    if (body?.success !== true || !Array.isArray(body.principals)) throw new ApiError({ error: body?.error }, 'People')
    return Object.fromEntries(body.principals.filter(person => person.label && person.label !== person.id).map(person => [person.id, person.label]))
  },
}
