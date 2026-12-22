// SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
import type { WorkClient } from '../work/client'
import type { BoardAccess, WorkFinding } from '../work/types'

export type Json = null | boolean | number | string | Json[] | { [key: string]: Json }
export type Predicate = {
  field: string
  op: string
  value: Json
} | { and: Predicate[] } | { or: Predicate[] } | { not: Predicate }
export interface ScopeQuery { id: string, where: Record<string, Record<string, Json>> }
export interface FilterSelection { where?: Predicate, scope?: ScopeQuery }
export type Cursor = Record<string, Json>
export type Sort = { field: string, dir?: 'asc' | 'desc' }
export interface SavedView {
  board_id: string
  view_id: string
  title: string
  view: {
    type: string
    where?: Predicate
    scopes?: ScopeQuery[]
    group_by?: string
    sub_group_by?: string
    order?: Sort | Sort[]
    boards?: string | string[]
    columns?: string[]
  }
}
// Stop is why a finished stage run could not move its item on, in the words of the server.
export interface Stop { visit: number; code: string; field?: string; message: string }
export interface ItemSummary {
  stopped?: Stop[]
  id: string
  key: string
  type: string
  state: string | Record<string, string>
  parent?: string
  version: number
  values: Record<string, Json>
}
export interface Transition {
  id: string
  name: string
  to: string
  require?: string[]
  region?: string
}
export interface ItemDetail {
  item: ItemSummary
  access: BoardAccess
  field_edit?: Record<string, 'editable' | 'field_denied' | 'read_only'>
  transitions?: Transition[]
}
export interface QueryBucket {
  field: string
  value?: Json
  count: number
  items: ItemSummary[]
  after?: Cursor
  groups?: QueryBucket[]
}
export interface QueryPage {
  as_of: number
  items: ItemSummary[]
  after?: Cursor
  groups?: QueryBucket[]
  group_after?: string
  group_limited?: boolean
  reindexing?: boolean
  incomplete?: boolean
}
export interface WorkOperation {
  op: 'rank' | 'transition' | 'set'
  item: string
  expect_version?: number
  transition?: string
  region?: string
  after?: string
  before?: string
  clear?: string[]
  values?: Record<string, Json>
}
export interface WorkCommand {
  key: string
  mode: 'atomic'
  ops: WorkOperation[]
}
export interface ApplyResult {
  token?: string
  as_of?: number
  seq?: number
  outcomes: { status: string, findings?: WorkFinding[], error?: WorkFinding }[]
}

const defaultOrder: Sort[] = [{ field: 'rank' }]
export const columnPageSize = 20
export const boardFirstPageSize = 10
export const backlogPageSize = 25

export function and(...parts: (Predicate | undefined)[]): Predicate | undefined {
  const clauses = parts.flatMap(part => part ? 'and' in part ? part.and : [part] : [])
  return clauses.length > 1 ? { and: clauses } : clauses[0]
}

export function queryFor(saved: SavedView, filters: readonly FilterSelection[]) {
  const { where, scopes, order } = saved.view
  const selection = and(where, ...filters.map(filter => filter.where))
  const selectedScopes = [...(scopes ?? []), ...filters.flatMap(filter => filter.scope ? [filter.scope] : [])]
  return {
    ...(selection ? { where: selection } : {}),
    ...(selectedScopes.length ? { scopes: selectedScopes } : {}),
    order: order ?? defaultOrder,
  }
}

export function pageIdentity(board: string, generation: number, saved: SavedView, filters: readonly FilterSelection[]) {
  return JSON.stringify([board, generation, saved.view_id, saved.view, filters])
}

export interface BucketPosition {
  state: string
  lane?: Predicate
  after?: Cursor
}

export function bucketQuery(query: ReturnType<typeof queryFor>, bucket: BucketPosition, minSeq?: number, limit = columnPageSize) {
  return {
    ...query,
    where: and(query.where, { field: 'state', op: 'eq', value: bucket.state }, bucket.lane),
    after: bucket.after,
    min_seq: minSeq,
    limit,
  }
}

export type ViewReader = ((type: 'kanban_board' | 'kanban_backlog') => Promise<SavedView>) & {
  // Shared list and table views of the board in Work's order; each opens as its own tab.
  shared: () => Promise<SavedView[]>
}

const sharedTypes = new Set(['kanban_list', 'kanban_table'])
const sharedTabPrefix = 'view-'

// The tab of a shared list or table view; undefined when its id cannot form a Kanban route segment.
export function sharedTab(view: SavedView): string | undefined {
  const tab = sharedTabPrefix + view.view_id
  return /^[a-z][a-z0-9_-]*$/.test(tab) ? tab : undefined
}

export function isSharedTab(tab: string) {
  return tab.startsWith(sharedTabPrefix)
}

export function createViewReader(work: Pick<WorkClient, 'boardRead'>, board: string): ViewReader {
  const views = new Map<string, SavedView>()
  const shared: SavedView[] = []
  let after: string | undefined
  let exhausted = false
  let pending: Promise<void> | undefined

  async function load() {
    const page: { views: (SavedView | { status: string })[], after?: string } =
      await work.boardRead(board, 'list_views', { limit: 50, after })
    for (const entry of Array.isArray(page.views) ? page.views : []) {
      if (!('view' in entry)) continue
      const type = entry.view?.type
      if ((type === 'kanban_board' || type === 'kanban_backlog') && !views.has(type)) views.set(type, entry)
      if (sharedTypes.has(type) && !entry.view.boards && sharedTab(entry)) shared.push(entry)
    }
    after = page.after
    exhausted = !after
  }

  async function next() {
    pending ??= load().finally(() => { pending = undefined })
    await pending
  }

  async function read(type: 'kanban_board' | 'kanban_backlog') {
    while (!views.has(type) && !exhausted) await next()
    const match = views.get(type)
    if (match) {
      if (match.view.boards || (type === 'kanban_board' && match.view.group_by !== 'state')) {
        throw new Error('This saved view no longer selects a single Kanban board.')
      }
      return match
    }
    throw new Error(type === 'kanban_board' ? 'This board needs a shared Board view.' : 'This board needs a shared Backlog view.')
  }

  return Object.assign(read, {
    async shared() {
      while (!exhausted) await next()
      return [...shared]
    },
  })
}

export type ViewTab = 'board' | 'backlog'

export interface FirstViewRead {
  board: string
  tab: ViewTab
  view: Promise<SavedView>
  page: Promise<QueryPage | undefined>
}

export function viewType(tab: ViewTab) {
  return tab === 'board' ? 'kanban_board' : 'kanban_backlog'
}

export function runFirstViewPage(work: Pick<WorkClient, 'runView'>, tab: ViewTab, view: SavedView) {
  if (tab === 'backlog' && view.view.group_by) return
  return work.runView<QueryPage>(view.view_id, { limit: tab === 'board' ? boardFirstPageSize : backlogPageSize })
}

export function requireComplete(page: QueryPage) {
  if (page.reindexing) throw new Error('Work is indexing this view. Try again shortly.')
  if (page.incomplete || page.group_limited) throw new Error('Work could only read part of this view. Try narrowing the filters.')
  return page
}

export function readItemDetail(work: WorkClient, board: string, id: string, include?: 'transitions'[]) {
  return work.boardRead<ItemDetail>(board, 'get', { item: { id }, include })
}

export function titleOf(item: ItemSummary) {
  return typeof item.values.title === 'string' ? item.values.title : item.key
}
