// SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
// One client over the kickside/pim catalog endpoints, through the host proxy.
// Every call runs as the signed-in user; errors surface as thrown Errors with
// the server's message, never as silently empty data.
import { api } from '@wippy-fe/proxy'
import { ApiError, failure, request } from '../../../admin-http'
import type {
  ApplyItem, ApplyResult, AssetMeta, CatalogRow, ComponentMeta, GetResult,
  HistoryResult, ListTermsResult, ProductLabel, QueryRequest, QueryResult,
  SchemaOptions, SchemaView, UploadAssetResult,
} from './types'

export { ApiError }

const BASE = '/api/v1/pim/catalogs'
const termPages = new Map<string, Promise<ListTermsResult>>()
const assetMetas = new Map<string, Promise<AssetMeta>>()
const componentMetas = new Map<string, Promise<ComponentMeta>>()
const productMetas = new Map<string, Promise<ProductLabel>>()

function get<T>(path: string, what: string, params?: Record<string, string>): Promise<T> {
  return request<T>(() => api.get(path, { params }), what)
}

function post<T>(path: string, body: unknown, what: string): Promise<T> {
  return request<T>(() => api.post(path, body), what)
}

function catalog(id: string): string {
  return `${BASE}/${encodeURIComponent(id)}`
}

export function assetUrl(catalogId: string, assetId: string): string {
  return `${catalog(catalogId)}/assets/${encodeURIComponent(assetId)}`
}

function safeInternalPath(raw: unknown): string | undefined {
  if (typeof raw !== 'string') return undefined
  const trimmed = raw.trim()
  if (!trimmed.startsWith('/') || trimmed.startsWith('//') || /[\x00-\x1f\x7f]/.test(trimmed)) return undefined
  return trimmed
}

export function componentRoute(id: string, implId?: string, meta?: Record<string, unknown>): string | undefined {
  const direct = safeInternalPath(meta?.route) ?? safeInternalPath(meta?.path) ?? safeInternalPath(meta?.url)
  if (direct) return direct
  const enc = encodeURIComponent(id)
  const impl = typeof implId === 'string' ? implId : ''
  const cls = typeof meta?.thread_class === 'string' ? meta.thread_class : ''
  if (impl === 'kickside.pim.binding:catalog' || cls === 'pim.catalog') return `/pim/${enc}`
  if (impl === 'kickside.work.binding:board' || cls === 'work.board') return `/work-kanban/${enc}`
  if (impl.startsWith('kickside.crm.') || cls === 'crm') return `/crm/${enc}`
  if (impl.startsWith('kickside.knowledge.') || cls === 'knowledge') return `/knowledge/${enc}`
  if (impl.startsWith('kickside.agents.')) return `/agents/${enc}`
  if (impl.startsWith('kickside.automation.')) return `/automation/${enc}`
  if (impl.startsWith('kickside.docscout.')) return `/docscout/${enc}`
  if (impl.startsWith('kickside.research.')) return `/research/${enc}`
  if (impl.startsWith('kickside.dashboards.')) return `/dashboards/${enc}`
  if (impl.startsWith('kickside.channel.') || impl.startsWith('kickside.dm.') || impl.startsWith('kickside.sessions.')) return `/sessions/${enc}`
  return undefined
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
  product: (id: string, ref: { id?: string; sku?: string }, context?: Record<string, string>, token?: string) =>
    get<GetResult>(`${catalog(id)}/product`, 'product', {
      ...(ref.id ? { id: ref.id } : { sku: ref.sku ?? '' }),
      ...(context ? { context: JSON.stringify(context) } : {}),
      ...(token ? { token } : {}),
    }),
  apply: (id: string, items: ApplyItem[], idempotency?: string) => post<ApplyResult>(`${catalog(id)}/apply`, {
    items,
    ...(idempotency ? { idempotency: { namespace: 'pim-ui', key: idempotency } } : {}),
  }, 'apply'),
  uploadAsset: async (id: string, file: File, attribute?: string): Promise<UploadAssetResult> => {
    const form = new FormData()
    form.append('file', file, file.name || 'file')
    if (attribute) form.append('attribute', attribute)
    const uploaded = await request<UploadAssetResult>(
      () => api.post(`${catalog(id)}/assets`, form, { headers: { 'Content-Type': 'multipart/form-data' } }),
      'asset upload',
    )
    const meta: AssetMeta = {
      asset_id: uploaded.asset_id,
      filename: uploaded.filename,
      media_type: uploaded.media_type,
      size: uploaded.size,
    }
    assetMetas.set(`${id}\0${uploaded.asset_id}`, Promise.resolve(meta))
    return uploaded
  },
  assetMeta: (id: string, assetId: string): Promise<AssetMeta> => {
    const cacheKey = `${id}\0${assetId}`
    let pending = assetMetas.get(cacheKey)
    if (!pending) {
      pending = get<AssetMeta>(assetUrl(id, assetId), 'asset', { meta: 'true' })
      assetMetas.set(cacheKey, pending)
      void pending.catch(() => { if (assetMetas.get(cacheKey) === pending) assetMetas.delete(cacheKey) })
    }
    return pending
  },
  assetBlob: async (id: string, assetId: string): Promise<Blob> => {
    try {
      const { data } = await api.get<Blob>(assetUrl(id, assetId), { responseType: 'blob' })
      if (data instanceof Blob) return data
      throw new ApiError({ kind: 'INTERNAL', message: 'asset: invalid binary response' }, 'asset')
    } catch (error) {
      if (error instanceof ApiError) throw error
      const resp = (error as { response?: { data?: unknown; status?: number } })?.response
      if (resp?.data instanceof Blob && resp.data.type.includes('application/json')) {
        try {
          const body = JSON.parse(await resp.data.text()) as Record<string, unknown>
          throw failure({ response: { data: body, status: resp.status } }, 'asset')
        } catch (parsed) {
          if (parsed instanceof ApiError) throw parsed
        }
      }
      throw failure(error, 'asset')
    }
  },
  componentMeta: (id: string): Promise<ComponentMeta> => {
    let pending = componentMetas.get(id)
    if (!pending) {
      pending = (async () => {
        let body: { success?: boolean; component_id?: string; impl_id?: string; meta?: Record<string, unknown>; error?: string } | undefined
        try { body = (await api.get(`/api/v1/components/${encodeURIComponent(id)}`)).data }
        catch (error) { throw failure(error, 'component') }
        if (body?.success !== true) throw new ApiError({ error: body?.error }, 'component')
        const meta = body.meta && typeof body.meta === 'object' ? body.meta : undefined
        const rawTitle = typeof meta?.title === 'string' ? meta.title.trim() : typeof meta?.name === 'string' ? meta.name.trim() : ''
        const icon = typeof meta?.icon === 'string' && meta.icon.trim() ? meta.icon.trim() : undefined
        return {
          component_id: body.component_id || id,
          title: rawTitle || undefined,
          icon,
          impl_id: typeof body.impl_id === 'string' ? body.impl_id : undefined,
          route: componentRoute(body.component_id || id, body.impl_id, meta),
        }
      })()
      componentMetas.set(id, pending)
      void pending.catch(() => { if (componentMetas.get(id) === pending) componentMetas.delete(id) })
    }
    return pending
  },
  productMeta: (catalogId: string, productId: string): Promise<ProductLabel> => {
    const cacheKey = `${catalogId}\0${productId}`
    let pending = productMetas.get(cacheKey)
    if (!pending) {
      pending = pim.product(catalogId, { id: productId }).then(got => {
        const rawName = got.values?.['core.name']?.value
        const title = typeof rawName === 'string' && rawName.trim() ? rawName.trim() : undefined
        return { sku: got.product.sku, title }
      })
      productMetas.set(cacheKey, pending)
      void pending.catch(() => { if (productMetas.get(cacheKey) === pending) productMetas.delete(cacheKey) })
    }
    return pending
  },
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
