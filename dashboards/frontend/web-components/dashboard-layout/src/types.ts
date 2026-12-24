// SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
/** Props of the `dashboard-layout` element. HTML attributes are kebab-case, props are camelCase. */
export interface ComponentProps {
  pageTitle?: string
  header?: PageHeader | null
  footer?: 'full' | 'quiet' | 'report'
  subPath?: string
  pageUrl?: string
  /** The page id. The board carries it as `data-page-id` (tile contract, theme hooks). */
  pageId?: string
  /** The readable page name. The board carries it as `data-page-name`. */
  pageName?: string
  /** The page revision, from the compiled props. The inspect bar and `data-page-revision` show it. */
  pageRevision?: string | number
  /** The host draws the page title, subtitle and refresh control. */
  hostHeader?: boolean
  /** The fixed width of inspect mode in pixels, as text. A value outside 364 to 3840 is no inspect mode. */
  inspectWidth?: string | number
  /** Set by the page app when the page could not be read again on entry into inspect mode. The bar then says so. */
  inspectError?: string
  compositionPattern?: string
  layout?: LayoutProp
  tiles?: Record<string, CompiledTile>
  params?: Record<string, ParamDecl>
  /** The frame around each tile, from the engine: `x` is the width it adds, `y` the height (tile contract section 5.6). */
  frame?: FrameMetrics
  /** The board widths at which the layouts md, lg and xl start. */
  widths?: Record<string, number>
  /** The page CSS, already scoped under `.board` by the compiler. The board draws it in one style element of its shadow root. */
  pageCss?: string
}

export interface FrameMetrics {
  x: number
  y: number
  /** Padding inside each frame, outside the tile element. Absent in older compiled props. */
  padding?: number
}

export interface PageHeader {
  eyebrow?: string
  subtitle?: string
  badge?: string
  badge_note?: string
  controls?: string[]
}

/** `@wippy-fe/layout` `breakpoints` and `layouts`, as the page spec stores them. */
export interface LayoutProp {
  /** `content` (also when absent): each row takes the height of its content. `fixed`: the sizes of the trees are the heights. */
  row_height?: 'content' | 'fixed'
  breakpoints?: Record<string, number>
  layouts: Record<string, PanelTreeProp>
}

export interface PanelSlotProp {
  panel: string
  /** Absent only in a layout with rows of content height. */
  size?: string
  minSize?: string
  maxSize?: string
}

export interface PanelTreeProp {
  direction: 'horizontal' | 'vertical'
  children: Array<PanelSlotProp | PanelTreeProp>
  size?: string
}

export interface ParamDecl {
  type: string
  label?: string
  /** Missing when the default is null: the server cannot write null inside an object. */
  default?: unknown
  from_path?: number
}

export interface CompiledDataSource {
  point: string
  args?: Record<string, unknown>
  /** The real-time settings of the input (real-time contract section 8). The board copies it into data-sources. */
  live?: Record<string, unknown>
  /** False for an optional input of the claim. */
  required?: boolean
  /** The older flat form. `live` replaces both. */
  refresh_ms?: number | null
  live_topic?: string | null
}

export type StateChoice = 'keep' | 'replace'

export interface StateDisplay {
  refreshing?: StateChoice
  computing?: StateChoice
  error?: StateChoice
}

export interface CompiledAction {
  /** The page's action name. The tile may know the action under another, local name. */
  action?: string
  confirm?: boolean
  /** True when the viewer who read the props may run the action. The endpoint still checks each call. */
  allowed?: boolean
  refreshes?: string[]
  /** True for an action that asks for the facts of its tile. The board then sends the tile and its parameters. */
  tile_context?: boolean
}

export type SurfaceBase = 'card' | 'plain'

export interface CompiledTile {
  /** The readable tile name. The frame carries it as `data-tile-name`. */
  name?: string
  /** The name of the surface type of the tile. Absent means `card`. The frame carries it as `data-surface`. */
  surface?: string
  /** The core drawing that the surface type starts from. Absent means `card`. */
  surface_base?: SurfaceBase
  emphasis?: 'hero' | 'default' | 'quiet'
  tag: string
  fields?: Record<string, unknown>
  options?: Record<string, unknown>
  data?: Record<string, CompiledDataSource>
  actions?: Record<string, CompiledAction>
  params?: string[]
  param?: string | null
  on?: Record<string, unknown>
  /** The tile type and the major number of the claim this page was stored with (tile contract section 2.3). */
  tile?: string
  tile_major?: number
  composition_side?: boolean
  /** Content widths at which the tile starts to draw differently: `{ medium: 480, expanded: 800 }`. */
  min_content_height?: number
  /** The part names that the claim declares in its css block, sorted. The page outline prints only these and their aliases. */
  css_parts?: string[]
  size_classes?: Record<string, number>
  /** The state display preference after the merge of page, claim and default. A missing state means keep. */
  state_display?: StateDisplay
  /** True when the tile draws its own states. The board then draws no mark and no panel over it. */
  draws_states?: boolean
  /** The claim may own updating feedback without taking over errors or empty states. */
  refreshing?: 'frame' | 'self'
  /** Present when the tile takes a stream. */
  stream?: { input?: string, modes?: string[], max_rate_hz?: number }
  /** Present when no installed claim has the stored major number. The board shows an error and mounts nothing. */
  incompatible?: { reason?: string }
}

export type RenderStatus = 'loading' | 'refreshing' | 'computing' | 'ready' | 'empty' | 'denied' | 'error'

/** Detail of the `tile-event` event (contracts section 8). */
export interface TileEventDetail {
  request_id: string
  name: string
  detail?: unknown
}

/** Detail of the `render-state` event (contracts section 8). */
export interface RenderStateDetail {
  request_id: string
  status: RenderStatus
  error?: { code?: string, message?: string, field?: string }
  computed_at?: string | null
  data_as_of?: string | null
  /** Where `data_as_of` came from (data point contract section 4.2). Another value, or none, counts as no basis. */
  data_as_of_basis?: string | null
  updated_at?: string | null
  live?: boolean
  source_title?: string | null
  stale?: boolean
  completeness?: string | null
  /** Messages of the source or the engine. The frame keeps at most 10 well-formed items. */
  warnings?: Array<{ code?: string, message?: string }>
  /** True while the tile shows data from an earlier read. */
  has_data?: boolean
  /** Optional inputs that were denied or failed. */
  missing_inputs?: string[]
}
