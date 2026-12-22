// SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
export type Values = Record<string, unknown>

export interface Item {
  id: string
  key: string
  type: string
  state: string | Record<string, string>
  values: Values
}

export interface ItemPage {
  items?: Item[]
  after?: unknown
  incomplete?: boolean
  reindexing?: boolean
}

export interface Field { code: string; title?: string; form?: string; index?: string; cardinality?: string }
export interface ItemType { id: string; title?: string; process?: string; fields?: string[] }
export interface State { id: string; name?: string; category?: string; kind?: string }
export interface Process { id: string; states: State[] }
export interface Schema { fields: Field[]; item_types: ItemType[]; processes: Process[] }
export interface PluginState { plugin: string; config?: { due_field?: string; start_field?: string } }
export interface BoardSchema { compiled: Schema; plugins?: PluginState[] | Record<string, never> }

export interface Finding { code?: string; field?: string }
export interface Outcome { status: string; rolled_back?: boolean; findings?: Finding[] }
export interface WriteResult { applied: boolean; outcomes: Outcome[]; seq?: number; as_of?: number; token?: string }

// The fields a calendar places items by.
export interface Dates { due: Field; start?: Field }

export type Tone = 'info' | 'warn' | 'danger' | 'success' | undefined

// An item with its days as YYYY-MM-DD.
export interface Entry {
  id: string
  title: string
  status: string
  tone: Tone
  done: boolean
  start?: string
  due?: string
  item: Item
}
