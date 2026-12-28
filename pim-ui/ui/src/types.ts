// SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
// Response and declaration types used by the PIM pages.
export type ComponentProps = Record<string, unknown>

export interface CatalogAccess { read: boolean; write: boolean; admin: boolean }

export interface CatalogRow {
  catalog_id: string
  title: string
  description?: string
  ui_app?: string
  product_count?: number
  item_count?: number
  generation?: number
  access: CatalogAccess
}

export interface AttributeView {
  id: number
  type: string
  form: string
  scope: string[]
  cardinality: string
  index: string
  index_contexts: string[]
  unique: boolean
  vocabulary?: string
  default?: unknown
  plugin?: string
  config: Record<string, unknown>
  width: Width
}

export type Width = 'full' | 'half' | 'third' | 'quarter'
export interface AttributeDecl {
  id?: number; code: string; type: string; scope?: string[]; cardinality?: string; index?: string
  index_contexts?: Record<string, string>[]; unique?: boolean; vocabulary?: string; default?: unknown
  config?: Record<string, unknown>; width?: Width
}
export interface AspectDecl { namespace: string; write?: { sources?: string[] }; attributes?: AttributeDecl[] }
export interface DimensionDecl { name: string; members: string[]; fallback?: Record<string, string[]> }
export interface VocabularyDecl { code: string; hierarchical?: boolean }
export interface VariationDecl { axes?: string[]; own?: string[] }
export interface RequirementDecl { id: string; context?: Record<string, string>; require?: string[]; authored?: string[] }
export interface CheckDecl { check: string; reads?: string[]; cost?: string; config?: Record<string, unknown>; enforce?: string }
export interface FamilyDecl { code: string; aspects?: string[]; variation?: VariationDecl[]; requirements?: RequirementDecl[]; checks?: CheckDecl[] }
export interface SourceDecl { id: string; ordering?: string; writes?: string[]; principals?: string[]; audit?: boolean }
export interface ChannelDecl { id: string; requirements?: string[]; families?: string[] }
export interface PluginDecl { use: string; schema?: unknown }
export interface RemoveDecl { dimensions?: string[]; vocabularies?: string[]; aspects?: string[]; families?: string[]; sources?: string[]; channels?: string[]; attributes?: string[]; scopes?: string[]; plugins?: string[] }
export interface Declaration {
  dimensions?: DimensionDecl[]; vocabularies?: VocabularyDecl[]; aspects?: AspectDecl[]; families?: FamilyDecl[]
  sources?: SourceDecl[]; channels?: ChannelDecl[]; policy?: Record<string, number | string | false>; scopes?: string[]
  plugins?: PluginDecl[]; remove?: RemoveDecl
}

export interface ScopeOption { id: string; title?: string; access: string; filters: Record<string, { type: string; ops: string[] }> }
export interface Placement {
  slot: 'panel' | 'editor' | 'link' | 'column' | 'action'; tag: string; title: string
  access: 'read' | 'write' | 'admin'; order?: number; target?: string; type_ref?: string; kind?: string; aspects?: string[]
}
export interface PluginView {
  plugin: string; title?: string; description?: string; icon?: string; installed: boolean; active: boolean
  attachment_id?: string; config?: Record<string, unknown>; requires: string[]; tools: string[]
  lifecycle: { state: 'pending' | 'ready' | 'failed' | 'stale'; error?: { kind: string; code?: string; message: string } }
  projections: Record<string, { last_seq: number; parked: boolean; bootstrapping: boolean; error?: string }>
  placements: Placement[]
  problem?: { code: string; message: string; field?: string }
}
export interface SchemaOptions { scopes: ScopeOption[] }

export interface Dimension { name: string; members: string[]; fallback: Record<string, string[]> }
export interface Level { axes: string[] }
export interface Family {
  code: string
  levels: Level[]
  item_level: number
  requirements: { id: string; require: string[]; authored: string[] }[]
}
export interface Channel { id: string; requirements: string[]; families?: string[] }

export interface SchemaView {
  access: CatalogAccess
  schema_generation: number
  declaration: Declaration
  attributes: Record<string, AttributeView>
  families: Record<string, Family>
  channels: Record<string, Channel>
  dimensions: Dimension[]
  vocabularies: Record<string, { code: string; hierarchical: boolean }>
  sources: Record<string, { id: string; ordering: string }>
  plugins: PluginView[]
  as_of: number
  generation: number
  rebuilding: boolean
}

export interface ProductRow {
  product_id: string
  sku: string
  family: string
  level: number
  is_item: boolean
  status: string
  version: number
  parent_id?: string
  root_id: string
  updated_at?: string
  values?: Record<string, unknown>
  ready?: Record<string, boolean>
}

export interface Cursor { id: string; v?: string | number | boolean }
export interface ProductRef { id?: string; sku?: string }
export interface ValueCoordinate { attr: string; ctx?: Record<string, string>; source?: string; value?: unknown }
export interface ValueEntry extends ValueCoordinate { value: unknown }
export interface ApplyItem {
  product?: ProductRef; create?: { family?: string; parent?: ProductRef }; upsert?: boolean
  expect_version?: number | 'any'; seq?: number
  set?: ValueEntry[]; clear?: ValueCoordinate[]; unset?: ValueCoordinate[]; move?: { parent: ProductRef }
  status?: string; delete?: boolean; restore?: boolean
  term?: { vocabulary: string; code: string }; labels?: Record<string, string>; parent?: string; retired?: boolean
  term_merge?: { vocabulary: string; from: string; into: string }
}
export type Where = { and: Where[] } | { or: Where[] } | { not: Where }
  | { field: string; ctx?: Record<string, string>; op: string; value?: unknown }
export interface QueryRequest {
  where?: Where; text?: string; family?: string; status?: string
  sort?: { field: string; ctx?: Record<string, string>; dir?: 'asc' | 'desc' }
  limit?: number; after?: Cursor; count?: boolean
  ready?: { set: string; value: boolean }; published?: { channel: string }; parent?: ProductRef; root?: ProductRef
  scopes?: { id: string; where: Record<string, Record<string, unknown>> }[]
  min_seq?: number; columns?: string[]; context?: Record<string, string>
}
export interface QueryResult { items: ProductRow[]; after?: Cursor; total?: number; rebuilding: boolean; as_of: number }

export interface HistoryEntry {
  seq: number
  n: number
  subject: string
  sku?: string
  kind: string
  attribute?: string
  ctx?: string
  before?: unknown
  after?: unknown
  actor: string
  source?: string
  at: string
}
export interface HistoryResult { entries: HistoryEntry[]; next?: string; as_of: number }

export interface ResolvedValue {
  value?: unknown
  state: string
  ctx?: string
  source?: string
  inherited?: boolean
  fallback?: boolean
  owner?: string
}

export interface Finding { code?: string; message?: string; attribute?: string; context?: string; set?: string; check?: string }

export interface GetResult {
  product: ProductRow
  values: Record<string, ResolvedValue>
  readiness?: Record<string, Finding[]>
  lineage?: ProductRow[]
  as_of: number
}

export interface Outcome {
  index?: number
  outcome: string
  product_id?: string
  sku?: string
  version?: number
  findings?: Finding[]
}
export interface ApplyResult {
  outcomes: Outcome[]
  applied: boolean
  seq?: number
  as_of?: number
  replayed?: boolean
  token?: string
  projection_pending?: boolean
}

export interface AssetMeta {
  asset_id: string
  filename: string
  media_type: string
  size: number
}

export interface UploadAssetResult extends AssetMeta {
  asset?: { ref: ['asset', string] }
  token?: string
}

export interface ComponentMeta {
  component_id: string
  title?: string
  icon?: string
  impl_id?: string
  route?: string
}

export interface ProductLabel {
  sku: string
  title?: string
}

export interface ResolvedRefs {
  assets?: Record<string, AssetMeta>
  products?: Record<string, ProductLabel>
  components?: Record<string, ComponentMeta>
}

// Slots are the placements of a catalog's active plugins this reader may see,
// grouped the way the pages mount them.
export interface Slots {
  panels: Placement[]
  columns: Placement[]
  actions: Placement[]
  editors: Record<string, string>
  links: Record<string, { picker?: string; detail?: string }>
}

export interface TermRow { code: string; labels: Record<string, string>; parent?: string; retired: boolean }
export interface ListTermsResult { terms: TermRow[]; next?: string; as_of: number }
