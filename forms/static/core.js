// SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
// The runtime consumes JSON snapshots. A path is independent of visual position.
const copy = structuredClone
const id = () => 'r' + crypto.randomUUID()
const own = (obj, key) => Object.hasOwn(obj, key)
// Field ids are free text, so an answer is read as an own property.
export const answer = (values, field) => (own(values, field) ? values[field] : undefined)
const same = (a, b) => JSON.stringify(a) === JSON.stringify(b)
const rowAt = (state, p) => state[p.section]?.find((row) => row.id === p.rowId)
// One request, as large as an item of Data Sync or an input of Workflows may be.
const LIMIT = 1048576
const bytes = (value) => new TextEncoder().encode(JSON.stringify(value)).length
const equalPath = (a, b) => a.section === b.section && a.rowId === b.rowId && a.field === b.field
export function initial(definition) {
  return Object.fromEntries(definition.sections.map((s) => [s.id, [{ id: id(), values: {} }]]))
}
export function activeFields(section, values) {
  const present = new Set()
  return section.fields.filter((f) => {
    if (f.when && (!present.has(f.when.field) || answer(values, f.when.field) !== f.when.equals)) return false
    present.add(f.id)
    return true
  })
}
export function activeSections(definition, draft) {
  const observed = new Map()
  return definition.sections.filter((section) => {
    if (section.when && observed.get(section.when.field) !== section.when.equals) return false
    if (!section.repeated) {
      const values = draft[section.id][0].values
      for (const field of activeFields(section, values)) observed.set(field.id, answer(values, field.id))
    }
    return true
  })
}
export function projectAnswers(definition, draft, flags = () => ({})) {
  const known = new Set(definition.sections.map((s) => s.id))
  for (const key of Object.keys(draft)) if (!known.has(key)) throw Error('Unknown section: ' + key)
  for (const s of definition.sections) {
    const fields = new Set(s.fields.map((f) => f.id))
    for (const row of draft[s.id])
      for (const key of Object.keys(row.values)) {
        if (!fields.has(key)) throw Error('Unknown field: ' + key)
      }
  }
  return Object.fromEntries(
    activeSections(definition, draft).map((s) => [
      s.id,
      draft[s.id].map((row) => ({
        id: row.id,
        values: Object.fromEntries(
          activeFields(s, row.values)
            .filter(
              (f) =>
                own(row.values, f.id) &&
                flags({ section: s.id, rowId: row.id, field: f.id })?.participates !== false,
            )
            .map((f) => [f.id, row.values[f.id]]),
        ),
      })),
    ]),
  )
}
export function problem(field, value) {
  if (value === undefined || value === null || value === '')
    return field.required ? 'Complete ' + field.label + '.' : ''
  if (field.type === 'multi' || field.type === 'ranking') {
    if (
      !Array.isArray(value) ||
      !value.length ||
      new Set(value).size !== value.length ||
      value.some((v) => !field.options.includes(v))
    )
      return 'Select listed options.'
    if (field.type === 'ranking' && value.length !== field.options.length) return 'Rank every option.'
    return ''
  }
  if (field.type === 'toggle') return typeof value === 'boolean' ? '' : 'Choose yes or no.'
  if (typeof value !== 'string' || !value.trim()) return 'Check ' + field.label + '.'
  if (field.max && [...value].length > field.max) return 'Use at most ' + field.max + ' characters.'
  if (field.type === 'email' && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value))
    return 'Enter a valid email address.'
  if (field.type === 'decimal' && !/^-?\d+(\.\d+)?$/.test(value)) return 'Enter a decimal number.'
  if (
    field.type === 'date' &&
    (!/^\d{4}-\d\d-\d\d$/.test(value) ||
      value.startsWith('0000') ||
      !Number.isFinite(Date.parse(value)) ||
      new Date(value).toISOString().slice(0, 10) !== value)
  )
    return 'Enter a valid date.'
  if (field.options && !field.options.includes(value)) return 'Select a listed option.'
  return ''
}
export function validate(
  definition,
  draft,
  sections = activeSections(definition, draft),
  flags = () => ({}),
) {
  for (const s of sections) {
    for (const row of draft[s.id]) {
      for (const f of activeFields(s, row.values)) {
        const path = { section: s.id, rowId: row.id, field: f.id }
        const state = flags(path) ?? {}
        if (state.participates === false) continue
        const message = problem({ ...f, required: state.required ?? f.required }, answer(row.values, f.id))
        if (message) return { ...path, message }
      }
    }
  }
}
// oversized names the longest answer of a request above the limit, if it has one.
export function oversized(definition, request) {
  if (bytes(request) <= LIMIT) return
  let longest
  // An empty text takes two bytes and cannot be shortened.
  let size = 2
  for (const s of definition.sections) {
    for (const row of request.answers[s.id] ?? []) {
      for (const f of s.fields) {
        const length = own(row.values, f.id) ? bytes(row.values[f.id]) : 0
        if (length <= size) continue
        size = length
        longest = {
          section: s.id,
          rowId: row.id,
          field: f.id,
          message: 'Your answers are too long to send. Shorten ' + f.label + ' first.',
        }
      }
    }
  }
  return longest ?? { message: 'Your answers are too long to send. Remove some items first.' }
}
export function changes(base, draft) {
  const out = []
  for (const [section, rows] of Object.entries(draft)) {
    const before = own(base, section) ? base[section] : []
    const order = before.map((r) => r.id).filter((k) => rows.some((r) => r.id === k))
    for (const r of before)
      if (!order.includes(r.id)) out.push({ op: 'remove', path: { section, rowId: r.id } })
    for (let i = rows.length - 1; i >= 0; i--) {
      const row = rows[i],
        rowId = row.id,
        path = { section, rowId }
      const idx = order.indexOf(rowId),
        beforeRowId = rows[i + 1]?.id
      if (idx === -1 || order[idx + 1] !== beforeRowId) {
        if (idx >= 0) order.splice(idx, 1)
        order.splice(beforeRowId ? order.indexOf(beforeRowId) : order.length, 0, rowId)
        out.push({ op: idx < 0 ? 'insert' : 'move', path, beforeRowId })
      }
      const old = rowAt(base, path)?.values ?? {}
      for (const field of new Set([...Object.keys(old), ...Object.keys(row.values)])) {
        if (!own(row.values, field)) out.push({ op: 'unset', path: { ...path, field } })
        else if (!same(old[field], row.values[field]))
          out.push({ op: 'set', path: { ...path, field }, value: copy(row.values[field]) })
      }
    }
  }
  return out
}
function apply(state, c) {
  const { section, rowId, field } = c.path,
    list = state[section]
  const row = rowAt(state, c.path)
  if (c.op === 'set' || c.op === 'unset') {
    if (!row || !field || field === '__proto__') throw Error('Unknown edit target')
    if (c.op === 'unset') delete row.values[field]
    else row.values[field] = copy(c.value)
    return
  }
  if (
    !['insert', 'remove', 'move'].includes(c.op) ||
    !list ||
    !rowId ||
    Boolean(row) === (c.op === 'insert')
  )
    throw Error('Invalid row operation')
  if (row) list.splice(list.indexOf(row), 1)
  if (c.op === 'remove') return
  const index = c.beforeRowId ? list.findIndex((r) => r.id === c.beforeRowId) : list.length
  if (index < 0) throw Error('Missing row anchor')
  list.splice(index, 0, row ?? { id: rowId, values: {} })
}
// accepted applies the acknowledged part of an intent. A row whose neighbour is not
// accepted takes the place before the next row that the baseline holds.
function accepted(state, intent, paths) {
  const next = copy(state)
  const anchor = (section, rowId) => {
    if (!rowId || rowAt(next, { section, rowId })) return rowId
    const neighbour = intent.changes.find(
      (c) => c.op === 'insert' && c.path.section === section && c.path.rowId === rowId,
    )
    return anchor(section, neighbour?.beforeRowId)
  }
  for (const c of intent.changes)
    if (paths.some((p) => equalPath(c.path, p)))
      apply(next, { ...c, beforeRowId: anchor(c.path.section, c.beforeRowId) })
  return next
}
export class EditSession {
  constructor(definition, values = initial(definition), context = {}) {
    this.definition = copy(definition)
    this.context = copy(context)
    this.sessionId = crypto.randomUUID()
    this.baseline = copy(values)
    this.draft = copy(values)
    this.revision = 0
    this.trace = []
  }
  patch(change) {
    const next = copy(this.draft)
    apply(next, change)
    this.draft = next
    this.revision++
  }
  get dirty() {
    return changes(this.baseline, this.draft)
  }
  get canClose() {
    return !this.busy && !this.pending && !this.dirty.length
  }
  reconcile(values, version) {
    if (this.busy || this.pending) throw Error('Resolve the pending action first')
    this.baseline = copy(values)
    this.context.expectedVersion = version
    this.conflict = null
    this.reset()
  }
  reset() {
    if (this.busy || this.pending) throw Error('Resolve the pending action first')
    this.draft = copy(this.baseline)
    this.revision++
    this.issue = null
    this.trace = []
  }
  validate(sections, flags) {
    return validate(this.definition, this.draft, sections, flags)
  }
  acknowledge(result) {
    const intent = this.pending
    if (!intent || result.requestId !== intent.requestId) return false
    if (result.outcome === 'unknown') return false
    if (result.outcome === 'saved') {
      this.baseline = accepted(this.baseline, intent, result.accepted)
      this.context.expectedVersion = result.version
    }
    this.pending = null
    this.conflict = ['conflict', 'denied'].includes(result.outcome) ? result.outcome : null
    return result.outcome === 'saved'
  }
  async focus(issue, host) {
    const revision = this.revision
    this.issue = issue
    if (issue.message) await host.message?.(issue.message)
    if (this.revision !== revision) return
    if (issue.section) await host.select?.(issue.section)
    if (this.revision === revision) await host.focus?.(issue)
  }
  async run(plan, host) {
    if (this.busy || this.pending || this.conflict) return false
    this.busy = true
    this.issue = null
    try {
      for (const step of plan) {
        if (step.when && !host.condition(step.when)) continue
        const rev = this.revision
        this.trace.push({ step: step.name, phase: 'start', revision: rev })
        let issue
        if (step.command) {
          this.pending = {
            ...this.context,
            sessionId: this.sessionId,
            requestId: crypto.randomUUID(),
            draftRevision: rev,
            action: step.name,
            changes: this.dirty.filter((c) => !step.section || c.path.section === step.section),
          }
          let result
          try {
            result = await host.execute(copy(this.pending))
          } catch (error) {
            this.trace.push({ step: step.name, phase: 'unknown' })
            throw error
          }
          if (!this.acknowledge(result)) {
            if (!this.pending && result.path && this.revision === rev)
              await this.focus({ ...result.path, message: result.message }, host)
            this.trace.push({ step: step.name, phase: 'stopped' })
            return false
          }
        } else {
          issue = await host.check(step.name, copy(this.draft))
        }
        if (rev !== this.revision) {
          this.trace.push({ step: step.name, phase: 'stale' })
          return false
        }
        if (issue) {
          await this.focus(issue, host)
          this.trace.push({ step: step.name, phase: 'failed' })
          return false
        }
        this.trace.push({ step: step.name, phase: 'complete' })
      }
      return true
    } finally {
      this.busy = false
    }
  }
}
