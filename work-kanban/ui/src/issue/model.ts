// SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
import { WorkError } from '../work/client'
import { workFailure } from '../work/errors'
import { workRows } from './cursor'
import type { BoardSchema } from '../work/types'
import type { DeclaredTransition, Detail, Field, FieldValue, History, Issue, IssueDetail, IssueType, Schema, Transition, Values, WriteResult } from './types'

export const issuePageLimit = 20
export const richTextFields = ['description', 'acceptance_criteria']

const common = ['title', 'name', 'description', 'assignee', 'priority', 'story_points', 'due_date']

export function compiledSchema(board: BoardSchema): Schema {
  return board.compiled as unknown as Schema
}

export function title(issue: Issue) {
  const value = issue.values.title ?? issue.values.name
  return typeof value === 'string' && value ? value : issue.key
}

export function stateLabel(schema: Schema, issue: Issue) {
  const process = schema.processes.find(entry => entry.id === schema.item_types.find(type => type.id === issue.type)?.process)
  const label = (id: string) => process?.states.find(state => state.id === id)?.name ?? id.replaceAll('_', ' ')
  return typeof issue.state === 'string' ? label(issue.state) : Object.values(issue.state).map(label).join(', ')
}

export function fieldsFor(schema: Schema, type?: IssueType, required: string[] = []): Field[] {
  const fields = new Map(schema.fields.map(field => [field.code, field]))
  const ordered = new Set([...required, ...common, ...(type?.fields ?? [])])
  return Array.from(ordered).flatMap(code => {
    const field = fields.get(code)
    return field && type?.fields.includes(code) ? [field] : []
  })
}

export function visibleFields(schema: Schema, issue: Issue): Field[] {
  const type = schema.item_types.find(row => row.id === issue.type)
  const process = schema.processes.find(entry => entry.id === type?.process)
  const required = process?.states.find(state => state.id === issue.state)?.require
  return fieldsFor(schema, type, required).filter(field => Object.hasOwn(issue.value_states, field.code))
}

export function isCommon(field: Field) {
  return common.includes(field.code)
}

export function provided(value: FieldValue) {
  return value != null && value !== '' && (!Array.isArray(value) || value.length > 0)
}

export function transitionInputs(schema: Schema, detail: Detail, id: string, region?: string): Field[] | undefined {
  const edge = detail.access.write && workRows(detail.transitions).find(row => row.id === id && row.region === region)
  if (!edge) return
  const kind = schema.item_types.find(type => type.id === detail.item.type)
  const process = schema.processes.find(entry => entry.id === kind?.process)
  const target = process?.states.find(state => state.id === edge.to)
  const missing = new Set([...workRows(edge.require), ...(target?.require ?? [])]
    .filter(code => !provided(detail.item.values[code])))
  return schema.fields.filter(field => missing.has(field.code) && detail.field_edit?.[field.code] !== 'field_denied'
    && (detail.field_edit?.[field.code] === 'editable' || field.transition_only))
}

export interface StatusChoice {
  edge: Transition
  reason?: string
  // The move waits for a link to the issue that blocks this one.
  needsBlocker?: boolean
}

function blockedReason(edge: DeclaredTransition, kind?: string, blockers: readonly string[] = []) {
  if (kind === 'gate' && edge.id !== 'reject') return 'Finish the required review before moving this issue.'
  if (kind === 'parallel') return 'Complete the required workflow branches before moving this issue.'
  const when = edge.when
  if (when?.rel === 'blocks' && when.dir === 'inward' && when.where?.field === 'category'
    && when.where.op === 'nin' && when.where.value?.length === 2
    && when.where.value.includes('completed') && when.where.value.includes('canceled')) {
    if (when.q === 'some') return 'Nothing blocks this yet.'
    if (when.q === 'none') return blockers.length ? 'Still blocked by ' + blockers.join(', ') + '.' : 'Resolve or remove what blocks this first.'
  }
  return 'The current workflow rules or destination capacity block this transition.'
}

export function statusChoices(schema: Schema, detail: Detail, blockers: readonly string[] = []): StatusChoice[] {
  if (!detail.access.write) return []
  const { type, state } = detail.item
  const process = schema.processes.find(row => row.id === schema.item_types.find(kind => kind.id === type)?.process)
  const declared = workRows(process?.transitions)
  const edges = workRows(detail.transitions).filter(edge => !declared.some(route => route.id === edge.id && route.preparer))
  const choices: StatusChoice[] = edges.map(edge => ({ edge }))
  if (!process) return choices
  const automatic = new Set(process.states.flatMap(({ run }) => [run?.on_pass, run?.on_fail, run?.on_cancel, run?.on_exhausted]))
  const active: [region: string | undefined, state: string][] = typeof state === 'string' ? [[undefined, state]] : Object.entries(state)
  for (const [region, current] of active) {
    const kind = process.states.find(row => row.id === current)?.kind
    for (const edge of declared) {
      const internal = edge.preparer || edge.people === false
        || edge.people !== true && (edge.auto || automatic.has(edge.id))
      if (internal || !edge.any && !workRows(edge.from).includes(current)
        || edges.some(candidate => candidate.id === edge.id && candidate.region === region)) continue
      const needsBlocker = kind !== 'gate' && kind !== 'parallel' && edge.when?.rel === 'blocks' && edge.when.dir === 'inward' && edge.when.q === 'some'
      choices.push({ edge: { ...edge, region }, reason: blockedReason(edge, kind, blockers), ...(needsBlocker ? { needsBlocker } : {}) })
    }
  }
  return choices
}

export function fieldChanges(before: Values, draft: Values, allowed: string[]) {
  const values: Values = {}
  const clear: string[] = []
  for (const code of allowed) {
    const value = draft[code]
    if (JSON.stringify(value) === JSON.stringify(before[code])) continue
    if (provided(value)) values[code] = value
    else if (provided(before[code])) clear.push(code)
  }
  return { ...(Object.keys(values).length ? { values } : {}), ...(clear.length ? { clear } : {}) }
}

export interface HistoryRow {
  entry: History
  field?: Field
}

// historyRows pairs each history entry with its schema field. The field values an issue is created with
// share the issue's creation sequence, so the creation entry stands for them.
export function historyRows(schema: Schema, issue: Pick<IssueDetail, 'created_seq'>, entries: History[]): HistoryRow[] {
  return entries
    .filter(entry => !entry.kind.startsWith('comment') && !(entry.field && entry.seq === issue.created_seq))
    .map(entry => entry.kind === 'state'
      ? { entry: { ...entry, before: branches(entry.before), after: branches(entry.after) }, field: statusField(schema) }
      : { entry, field: entry.field ? schema.fields.find(field => field.code === entry.field) : undefined })
}

const outcomes = ['passed', 'failed', 'canceled']
const events: Record<string, (one: string) => string> = {
  created: one => 'created the ' + one,
  deleted: one => 'deleted the ' + one,
  restored: one => 'restored the ' + one,
  purged: one => 'deleted the ' + one + ' for good',
  moved_in: one => 'moved the ' + one + ' here from another board',
  moved_out: one => 'moved the ' + one + ' to another board',
  migration: one => 'fitted the ' + one + ' to new board settings',
  parent: () => 'changed the parent',
  parent_refused: () => 'could not change the parent',
  link: () => 'added a link',
  unlink: () => 'removed a link',
  rank: () => 'changed the order',
  'approval.recorded': () => 'recorded an approval',
  'stage.entered': () => 'started the stage',
  'stage.progressed': () => 'reported progress',
  'stage.reported': () => 'finished the stage',
  'timer.fired': () => 'ran a timer',
}

// historyText says what an entry did, after the name of its actor. The values of a changed field or status follow it.
export function historyText({ entry, field }: HistoryRow, one: string): string {
  if (entry.kind === 'state') return 'changed status'
  if (entry.field) return 'changed ' + (field?.title ?? entry.field)
  const after = entry.after as { outcome?: string } | null | undefined
  if (entry.kind === 'stage.reported' && after?.outcome && outcomes.includes(after.outcome)) return 'reported the stage as ' + after.outcome
  return events[entry.kind]?.(one) ?? entry.kind.replace(/[._]/g, ' ')
}

// showsValues tells whether an entry reads with its values: those of a field or the status, not the data of an event.
export function showsValues({ entry }: HistoryRow): boolean {
  return (entry.kind === 'state' || !!entry.field) && (entry.before != null || entry.after != null)
}

// The status as a field, so that a change of it reads with the names of the board's columns.
function statusField(schema: Schema): Field {
  const names = new Map(schema.processes.flatMap(process => process.states).map(state => [state.id, state.name]))
  return { code: 'state', title: 'Status', form: 'enum', options: [...names].map(([id, label]) => ({ id, label })) }
}

// In a parallel stage the status is the state of each branch.
function branches(state: History['before']): History['before'] {
  return state && typeof state === 'object' && !Array.isArray(state) ? Object.values(state) as History['before'] : state
}

export class RefusedWrite extends WorkError {
  constructor(readonly finding?: { code?: string; field?: string }, status?: string) {
    super({ code: finding?.code ?? status, retryable: false }, 200)
  }
}

export function checkedWrite(result: WriteResult): WriteResult {
  const refused = result.outcomes.find(outcome => outcome.rolled_back || !['applied', 'unchanged'].includes(outcome.status))
  if (refused || !result.applied && !result.outcomes.length) {
    const failure = result.outcomes.find(outcome => outcome.findings?.length && !outcome.rolled_back) ?? refused
    throw new RefusedWrite(failure?.findings?.[0], failure?.status)
  }
  return result
}

const issueMessages: Record<string, string> = {
  required_field: 'Fill in the required field to continue.',
  field_required: 'Fill in the required field to continue.',
  when_failed: 'The conditions for that move are not met.',
  gate_release_required: 'Finish the required review before moving this issue.',
  wip_limit: 'The destination is at capacity. Move something out before trying again.',
  wip_limit_exceeded: 'The destination is at capacity. Move something out before trying again.',
  item_not_found: 'This is no longer available.',
  parent_required: 'Select a parent to continue.',
  parent_type: 'Select a parent of an eligible type.',
  parent_trashed: 'Select a parent that is still on the board.',
  version_mismatch: 'This changed while you were editing. Review the current version before saving again.',
}

// The code goes to support when the message is a general one; a sentence that explains the problem stands alone.
export function issueProblem(error: unknown, schema?: Schema) {
  const failure = workFailure(error)
  const code = failure.code
  const field = error instanceof RefusedWrite && schema?.fields.find(row => row.code === error.finding?.field)
  const explained = code !== undefined && Object.hasOwn(issueMessages, code)
  const message = explained ? issueMessages[code]! : failure.message
  return { code: explained ? undefined : code, message: field ? `${field.title}. ${message}` : message }
}

// A list of issues is rendered on the page, where the module's sheet does not apply. It opens before its rows arrive, so
// its width does not depend on them, and a long title is cut with an ellipsis and carries its full text.
export const issueList = {
  overlayStyle: { width: 'min(24rem, calc(100vw - 2rem))' },
}
export const issueTitle = { minWidth: 0, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' } as const

// What an open list without rows says: that it loads, why it could not, or that there is nothing. A select marked as
// loading ignores clicks, so a list opens at once and says it here.
export function emptyList(page: { pending: { value: boolean }; error: { value: unknown } }, loading: string, none: string) {
  if (page.pending.value) return loading
  return page.error.value ? issueProblem(page.error.value).message : none
}

export class KeyedWrite<Body extends object, Result> {
  private pending?: Body & { key: string }

  constructor(
    private readonly send: (body: Body & { key: string }) => Promise<Result>,
    private readonly key: () => string = () => crypto.randomUUID(),
  ) {}

  get uncertain() {
    return this.pending !== undefined
  }

  async submit(body: Body): Promise<Result> {
    const request = this.pending ?? Object.freeze({ ...(JSON.parse(JSON.stringify(body)) as Body), key: this.key() })
    this.pending = request
    try {
      const result = await this.send(request)
      this.pending = undefined
      return result
    } catch (error) {
      if (!(error instanceof WorkError && error.retryable)) this.pending = undefined
      throw error
    }
  }
}
