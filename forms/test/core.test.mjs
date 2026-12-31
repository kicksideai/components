// SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
import { test } from 'node:test'
import assert from 'node:assert/strict'
import { EditSession, initial, oversized, projectAnswers, problem, validate } from '../static/core.js'
const definition = {
  sections: ['tax', 'ownership', 'mortgage'].map((id) => ({
    id,
    fields: [{ id: 'value', label: 'Value', type: 'text', required: true }],
  })),
}
const path = (section, rowId = 'first') => ({ section, rowId, field: 'value' })
const session = () =>
  new EditSession(
    definition,
    Object.fromEntries(definition.sections.map((s) => [s.id, [{ id: 'first', values: {} }]])),
    { recordId: 'order', expectedVersion: 'v1', definitionRev: 'd1', policyRev: 'p1' },
  )
const edit = (s, section, value) => s.patch({ op: 'set', path: path(section), value })
const plan = [
  { name: 'tax' },
  { name: 'parcels', command: true, section: 'tax' },
  { name: 'ownership', when: 'checkOwners' },
  { name: 'mortgage' },
]
const saved = ({ requestId, changes }) => ({
  requestId,
  version: 'v2',
  outcome: 'saved',
  accepted: changes.map((x) => x.path),
})
test('tax is acknowledged before ownership fails, message precedes tab and focus', async () => {
  const s = session(),
    trace = []
  edit(s, 'tax', '100.00')
  edit(s, 'mortgage', 'draft')
  assert.equal(
    await s.run(plan, {
      check(name) {
        trace.push(name)
        if (name === 'ownership') return { ...path(name), message: 'Missing owner' }
      },
      execute(intent) {
        trace.push('save')
        assert.equal(intent.changes.length, 1)
        return saved(intent)
      },
      condition: () => true,
      message: (m) => trace.push(m),
      select: (n) => trace.push('tab ' + n),
      focus: (p) => trace.push('focus ' + p.rowId),
    }),
    false,
  )
  assert.deepEqual(trace, ['tax', 'save', 'ownership', 'Missing owner', 'tab ownership', 'focus first'])
  assert.equal(s.context.expectedVersion, 'v2')
  assert.deepEqual(
    s.dirty.map((x) => x.path.section),
    ['mortgage'],
  )
  assert.doesNotMatch(JSON.stringify(s.trace), /100\.00|draft|Missing owner/)
})
test('silent checkpoint failure never validates the next section', async () => {
  const s = session()
  edit(s, 'tax', 'value')
  const checked = []
  await s.run(plan, {
    check: (n) => {
      checked.push(n)
    },
    execute: (i) => ({ requestId: i.requestId, outcome: 'invalid' }),
  })
  assert.deepEqual(checked, ['tax'])
  assert.equal(s.canClose, false)
})
for (const visibleOnly of [true, false])
  test('disabled ownership gate ' + visibleOnly, async () => {
    const s = session(),
      checked = []
    await s.run(plan, {
      check: (n) => {
        checked.push(n)
      },
      execute: saved,
      condition: () => visibleOnly,
    })
    assert.equal(checked.includes('ownership'), visibleOnly)
  })
test('tax-only action has no checkpoint', async () => {
  const s = session()
  assert.equal(await s.run(plan.slice(0, 1), { check: () => undefined }), true)
})
test('edits while saving survive partial acknowledgement and block double submit', async () => {
  const s = session()
  edit(s, 'tax', 'one')
  const w = Promise.withResolvers()
  const a = s.run([plan[1]], {
    execute: async (i) => {
      await w.promise
      return saved(i)
    },
  })
  assert.equal(await s.run([plan[1]], {}), false)
  edit(s, 'tax', 'two')
  w.resolve()
  assert.equal(await a, false)
  assert.equal(s.dirty[0].value, 'two')
  s.reset()
  assert.equal(s.draft.tax[0].values.value, 'one')
})
test('stale asynchronous checks do not focus moved rows', async () => {
  const s = session()
  s.patch({ op: 'insert', path: { section: 'tax', rowId: 'second' } })
  const a = s.run([plan[0]], { check: async () => path('tax'), focus: () => assert.fail() })
  s.patch({ op: 'move', path: { section: 'tax', rowId: 'second' }, beforeRowId: 'first' })
  assert.equal(await a, false)
  assert.equal(s.dirty[0].op, 'insert')
  assert.equal(s.dirty[0].beforeRowId, 'first')
})
test('unknown outcome retains request ID until reconciliation', async () => {
  const s = session()
  edit(s, 'tax', 'one')
  await s.run([plan[1]], { execute: (i) => ({ requestId: i.requestId, outcome: 'unknown' }) })
  assert.ok(s.pending.requestId)
  assert.throws(() => s.reset())
  assert.equal(s.acknowledge({ ...saved(s.pending), requestId: 'foreign' }), false)
  assert.equal(s.acknowledge(saved(s.pending)), true)
  assert.equal(s.canClose, true)
})
for (const outcome of ['conflict', 'denied'])
  test(outcome + ' preserves the draft and isolates windows', async () => {
    const s = session(),
      another = session()
    edit(s, 'tax', 'original')
    await s.run([plan[1]], { execute: (i) => ({ requestId: i.requestId, outcome }) })
    assert.equal(s.conflict, outcome)
    assert.equal(s.canClose, false)
    assert.equal(s.draft.tax[0].values.value, 'original')
    assert.equal(another.canClose, true)
  })
test('keeps absent, null, zero, blank and false distinct', () => {
  const s = session()
  for (const value of [null, 0, '', false]) {
    edit(s, 'tax', value)
    assert.equal(s.dirty[0].value, value)
  }
  s.patch({ op: 'unset', path: path('tax') })
  assert.equal(s.dirty.length, 0)
})
test('marks invalid dates and preserves exact decimal strings', () => {
  assert.ok(problem({ type: 'date' }, '2023-02-29'))
  assert.equal(problem({ type: 'date' }, '2024-02-29'), '')
  assert.equal(problem({ type: 'decimal' }, '9007199254740993.01'), '')
  assert.ok(problem({ type: 'decimal' }, '1e4'))
})
test('dependent fields are excluded without mutating the local draft', () => {
  const s = session()
  const d = structuredClone(definition)
  d.sections[0].fields.push({ id: 'dependent', type: 'text', when: { field: 'value', equals: 'yes' } })
  edit(s, 'tax', 'no')
  s.draft.tax[0].values.dependent = 'hidden'
  assert.deepEqual(projectAnswers(d, s.draft).tax[0].values, { value: 'no' })
  assert.equal(s.draft.tax[0].values.dependent, 'hidden')
})
test('host participation excludes values from submission and reconciliation rebases a conflict', () => {
  const s = session()
  edit(s, 'tax', 'one')
  assert.deepEqual(
    projectAnswers(s.definition, s.draft, (p) => ({ participates: p.section !== 'tax' })).tax[0].values,
    {},
  )
  s.conflict = 'conflict'
  s.reconcile(s.baseline, 9)
  assert.equal(s.context.expectedVersion, 9)
  assert.equal(s.conflict, null)
  assert.equal(s.canClose, true)
})
test('unrecognized data cannot silently disappear at submission', () => {
  const s = session()
  s.draft.tax[0].values.external = 'keep'
  assert.throws(() => projectAnswers(s.definition, s.draft), /Unknown field/)
})
test('changed draft while switching tabs cancels focus', async () => {
  const s = session()
  await s.focus(path('tax'), {
    select() {
      edit(s, 'tax', 'edit')
    },
    focus() {
      assert.fail()
    },
  })
})
test('adapter preserves unowned values, false and null and removes listeners', async () => {
  const { bindSchemaRow } = await import('../static/widget.js')
  const widget = new EventTarget()
  widget.setAttribute = () => {}
  const s = session()
  s.draft.tax[0].values.unowned = 'stay'
  const dispose = bindSchemaRow(widget, s, 'tax', 'first', { properties: { value: {} } })
  for (const value of [false, null, '', '0']) {
    widget.dispatchEvent(new CustomEvent('config-changed', { detail: { value } }))
    assert.deepEqual(s.draft.tax[0].values, { unowned: 'stay', value })
  }
  widget.dispatchEvent(new CustomEvent('config-changed', { detail: {} }))
  assert.deepEqual(s.draft.tax[0].values, { unowned: 'stay' })
  widget.dispatchEvent(new CustomEvent('config-changed', { detail: { value: '0' } }))
  dispose()
  widget.dispatchEvent(new CustomEvent('config-changed', { detail: {} }))
  assert.equal(s.draft.tax[0].values.value, '0')
})
test('initial rows have independent keys and validation follows section order and participation', () => {
  const rows = initial(definition)
  const ids = Object.values(rows).map(([row]) => row.id)
  assert.equal(new Set(ids).size, 3)
  const s = session()
  const [tax, ownership] = definition.sections
  assert.equal(s.validate([ownership, tax]).section, 'ownership')
  assert.equal(s.validate(undefined, (p) => ({ participates: p.section !== 'tax' })).section, 'ownership')
  assert.equal(
    s.validate(undefined, () => ({ required: false })),
    undefined,
  )
  edit(s, 'tax', '42')
  assert.equal(s.validate([tax]), undefined)
})

test('a lost command reply retains the exact pending intent for reconciliation', async () => {
  const s = session()
  edit(s, 'tax', '42')
  let dispatched
  await assert.rejects(
    s.run([{ name: 'save', command: true }], {
      execute(intent) {
        dispatched = intent
        throw Error('Connection lost')
      },
    }),
    /Connection lost/,
  )
  assert.deepEqual(s.pending, dispatched)
  assert.equal(s.trace.at(-1).phase, 'unknown')
  assert.equal(s.acknowledge(saved(dispatched)), true)
  assert.equal(s.dirty.length, 0)
})

test('skipping a gated step also omits its dependent steps and retained answers', () => {
  const flow = {
    layout: 'steps',
    sections: [
      { id: 'start', fields: [{ id: 'go', type: 'toggle' }] },
      {
        id: 'extra',
        when: { field: 'go', equals: true },
        fields: [{ id: 'level', type: 'rating', options: ['High', 'Low'] }],
      },
      { id: 'end', when: { field: 'level', equals: 'High' }, fields: [{ id: 'why', type: 'text' }] },
    ],
  }
  const draft = initial(flow)
  draft.start[0].values.go = true
  draft.extra[0].values.level = 'High'
  draft.end[0].values.why = 'Detailed response'
  assert.deepEqual(projectAnswers(flow, draft), draft)
  draft.start[0].values.go = false
  assert.deepEqual(projectAnswers(flow, draft), { start: draft.start })
  assert.equal(draft.end[0].values.why, 'Detailed response')
})
test('ranking requires a permutation while multiple choice accepts a subset', () => {
  for (const type of ['ranking', 'multi']) {
    const field = { type, options: ['A', 'B'] }
    assert.equal(problem(field, ['B', 'A']), '')
    assert.ok(problem(field, ['B', 'B']))
    assert.ok(problem(field, ['C']))
    assert.equal(problem(field, ['A']), type === 'ranking' ? 'Rank every option.' : '')
  }
})
test('a row accepted before its unaccepted neighbour keeps its place', () => {
  const rows = (...ids) => ({ tax: ids.map((id) => ({ id, values: {} })) })
  const s = new EditSession({ sections: [definition.sections[0]] }, rows('a', 'd'))
  for (const [rowId, beforeRowId] of [['c', 'd'], ['b', 'c']])
    s.patch({ op: 'insert', path: { section: 'tax', rowId }, beforeRowId })
  s.pending = { requestId: 'one', changes: s.dirty }
  assert.equal(
    s.acknowledge({ requestId: 'one', outcome: 'saved', version: 2, accepted: [{ section: 'tax', rowId: 'b' }] }),
    true,
  )
  assert.deepEqual(s.baseline.tax.map((r) => r.id), ['a', 'b', 'd'])
  assert.deepEqual(s.draft.tax.map((r) => r.id), ['a', 'b', 'c', 'd'])
  assert.deepEqual(
    s.dirty.map((c) => [c.op, c.path.rowId, c.beforeRowId]),
    [['insert', 'c', 'd']],
  )
})
test('an untouched field named like an object member is empty', () => {
  const d = {
    sections: [
      {
        id: 'constructor',
        fields: ['toString', 'valueOf'].map((id) => ({ id, label: id, type: 'text' })),
      },
    ],
  }
  const draft = initial(d)
  assert.equal(validate(d, draft), undefined)
  assert.deepEqual(projectAnswers(d, draft).constructor[0].values, {})
  d.sections[0].fields[0].required = true
  assert.equal(validate(d, draft).field, 'toString')
})
test('an answer has only the maximum its author sets, counted in characters', () => {
  assert.equal(problem({ type: 'textarea', label: 'Notes' }, 'a'.repeat(200000)), '')
  assert.equal(problem({ type: 'text', label: 'Name', max: 3 }, 'žļō'), '')
  assert.equal(problem({ type: 'text', label: 'Name', max: 3 }, 'žļōa'), 'Use at most 3 characters.')
})
test('answers above one request name the longest field', () => {
  const d = {
    sections: [
      {
        id: 'log',
        fields: ['Transcript', 'Notes'].map((label) => ({ id: label, label, type: 'textarea' })),
      },
    ],
  }
  const answers = (a, b) => ({
    log: [{ id: 'first', values: { Transcript: 'a'.repeat(a), Notes: 'ž'.repeat(b) } }],
  })
  assert.equal(oversized(d, { answers: answers(500000, 260000) }), undefined)
  assert.deepEqual(oversized(d, { answers: answers(500000, 300000) }), {
    section: 'log',
    rowId: 'first',
    field: 'Notes',
    message: 'Your answers are too long to send. Shorten Notes first.',
  })
})
test('empty rows above one request are too large as a whole', () => {
  const d = { sections: [{ id: 'log', repeated: true, fields: [{ id: 'note', label: 'Note', type: 'text' }] }] }
  const log = Array.from({ length: 40000 }, (_, i) => ({ id: 'row-' + i, values: i % 2 ? {} : { note: '' } }))
  assert.deepEqual(oversized(d, { answers: { log } }), {
    message: 'Your answers are too long to send. Remove some items first.',
  })
})
test('a reset starts an empty trace', async () => {
  const s = session()
  await s.run([{ name: 'tax' }], { check: () => undefined })
  assert.ok(s.trace.length)
  s.reset()
  assert.deepEqual(s.trace, [])
})
