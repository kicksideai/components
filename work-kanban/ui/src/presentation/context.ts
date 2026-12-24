// SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
import type { BoardSchema } from '../work/types'
import type { Json, SavedView } from './query'

export interface FieldDescriptor {
  code: string
  title?: string
  type: string
  form: string
  index: string
  cardinality: string
  access?: { read?: unknown[] }
  options?: { id: string, label?: string }[]
}
export interface StatusDescriptor {
  id: string
  name: string
  category?: string
  require?: string[]
  regions?: { initial: string }[]
}
interface Move { id: string, preparer?: string, from: string[], any?: boolean, to: string }
interface ProcessDescriptor {
  id: string
  initial: string
  states: StatusDescriptor[]
  transitions?: Move[]
}
interface ItemType {
  id: string
  title: string
  process: string
  plugin?: string
}

function rows<T>(source: unknown): T[] {
  return Array.isArray(source) ? source : []
}

function admittedTypes(saved?: SavedView) {
  const clauses = saved?.view.where && 'and' in saved.view.where ? saved.view.where.and : [saved?.view.where]
  const type = clauses.find(clause => clause && 'field' in clause && clause.field === 'type')
  if (type && 'value' in type) {
    if (type.op === 'in' && Array.isArray(type.value)) return new Set(type.value)
    if (type.op === 'eq') return new Set([type.value])
  }
}

export function presentationContext(schema: BoardSchema, saved?: SavedView) {
  const admitted = admittedTypes(saved)
  const itemTypes = rows<ItemType>(schema.compiled.item_types)
    .filter(type => admitted ? admitted.has(type.id) : !type.plugin)
  const processes = new Set(itemTypes.map(type => type.process))
  const definitions = rows<ProcessDescriptor>(schema.compiled.processes)
  const used = new Set<string>()
  const statuses = definitions
    .filter(process => processes.has(process.id))
    .flatMap(process => process.states)
    .filter(state => !used.has(state.id) && !!used.add(state.id))
  const fields = rows<FieldDescriptor>(schema.compiled.fields)
  const priority = fields.find(field => field.code === 'priority')
  return {
    itemTypes, statuses, fields, definitions,
    typeLabels: Object.fromEntries(itemTypes.map(type => [type.id, type.title])),
    statusLabels: Object.fromEntries(statuses.map(state => [state.id, state.name || state.id])),
    priorityLabels: Object.fromEntries((priority?.options ?? []).map(option => [option.id, option.label ?? option.id])),
  }
}
export type PresentationContext = ReturnType<typeof presentationContext>

// The states an item reaches from these ones, themselves included.
function reached(process: ProcessDescriptor, starts: string[]) {
  const found = new Set(starts)
  for (const id of found) for (const move of rows<Move>(process.transitions)) if (!move.any && rows(move.from).includes(id)) found.add(move.to)
  return found
}

// The states with a column on the board. An item in a parallel stage stands in the stage's own column, so a state that
// lies only inside such a stage has none.
export function boardStates(context: PresentationContext) {
  const used = new Set(context.itemTypes.map(type => type.process))
  const own = new Set<string>(), inside = new Set<string>()
  for (const process of context.definitions.filter(process => used.has(process.id))) {
    const branches = reached(process, process.states.flatMap(state => rows<{ initial: string }>(state.regions).map(region => region.initial)))
    const open = reached(process, [process.initial, ...rows<Move>(process.transitions).filter(move => move.any).map(move => move.to)])
    for (const { id } of process.states) (branches.has(id) && !open.has(id) ? inside : own).add(id)
  }
  return context.statuses.map(state => state.id).filter(id => own.has(id) || !inside.has(id))
}

export function indexedField(field: FieldDescriptor) {
  return ['key', 'number'].includes(field.index) && field.access?.read === undefined
}

export function statusSeverity(status: StatusDescriptor | undefined) {
  if (status?.id === 'blocked') return 'danger'
  if (status?.category === 'completed' || status?.category === 'done' || status?.id === 'done') return 'success'
  if (status?.category === 'started') return 'info'
  return 'secondary'
}

// An item in a parallel stage stands in one state of each branch.
export function statusOf(context: PresentationContext, state: string | Record<string, string>) {
  const ids = typeof state === 'string' ? [state] : Object.values(state)
  return {
    label: ids.map(id => context.statusLabels[id] ?? id).join(', '),
    tone: statusSeverity(context.statuses.find(status => status.id === ids[0])),
  }
}

export function principalRef(value: Json | undefined): { kind: 'user' | 'group', id: string } | undefined {
  if (!value || typeof value !== 'object' || Array.isArray(value)) return
  const { kind, id } = value
  if ((kind === 'user' || kind === 'group') && typeof id === 'string') return { kind, id }
}
