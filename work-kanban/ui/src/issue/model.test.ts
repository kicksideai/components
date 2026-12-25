// SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
import { describe, expect, it, vi } from 'vitest'
import { WorkError } from '../work/client'
import { checkedWrite, historyRows, issueProblem, KeyedWrite, transitionInputs, visibleFields, fieldChanges, statusChoices } from './model'
import { completeItemPage } from './work'
import type { Detail, History, Schema } from './types'

const schema: Schema = {
  fields: [
    { code: 'private', title: 'Private', form: 'text' },
    { code: 'resolution', title: 'Resolution', form: 'text' },
    { code: 'title', title: 'Summary', form: 'text' },
    { code: 'assignee', title: 'Assignee', type: 'principal' },
  ],
  item_types: [{ id: 'story', title: 'Story', fields: ['private', 'title', 'assignee', 'resolution'], parent_types: ['epic'], process: 'story' }],
  processes: [{ id: 'story', initial: 'todo', states: [
    { id: 'todo', name: 'To Do', require: ['title'] },
    { id: 'done', name: 'Done', require: ['resolution'] },
  ] }],
  relation_types: [],
}

const detail: Detail = {
  item: { id: 'story', key: 'ROPS-1', type: 'story', state: 'todo', version: 8, created_seq: 1, values: { title: 'Read this' },
    value_states: { title: 'provided', assignee: 'absent', resolution: 'absent' } },
  access: { read: true, write: true, admin: false, delete: false },
  field_edit: { title: 'editable', private: 'field_denied', assignee: 'editable', resolution: 'editable' },
  transitions: [{ id: 'complete', name: 'Complete', to: 'done', require: [] }],
}

describe('issue field and command mapping', () => {
  it('refuses an incomplete page for issue reads', () => {
    expect(() => completeItemPage({ items: [], after: 'cursor', incomplete: true })).toThrow(WorkError)
  })
  it('shows only the caller-visible fields and orders summary and common fields first', () => {
    expect(visibleFields(schema, detail.item).map(field => field.code)).toEqual(['title', 'assignee', 'resolution'])
  })
  it('requires the target state inputs from a runnable edge and rejects an unlisted edge', () => {
    expect(transitionInputs(schema, detail, 'complete')?.map(field => field.code)).toEqual(['resolution'])
    expect(transitionInputs(schema, detail, 'block')).toBeUndefined()
  })
  it('shows runnable and blocked human transitions while explaining a review gate', () => {
    const workflow: Schema = { ...schema, processes: [{
      ...schema.processes[0], states: [{ id: 'todo', name: 'Review', kind: 'gate' }, schema.processes[0].states[1]],
      transitions: [
        { id: 'accept', name: 'Accept', from: ['todo'], to: 'done', require: [] },
        { id: 'reject', name: 'Reject', from: ['todo'], to: 'todo', require: [] },
        { id: 'automated', name: 'Automated', from: ['todo'], to: 'done', require: [], auto: true },
        { id: 'reopen', name: 'Reopen', from: ['done'], to: 'todo', require: [] },
      ],
    }] }
    const transitions = [{ id: 'reject', name: 'Reject', to: 'todo', require: [] }]
    expect(statusChoices(workflow, { ...detail, transitions })).toMatchObject([
      { edge: { id: 'reject' } },
      { edge: { id: 'accept' }, reason: 'Finish the required review before moving this issue.' },
    ])
    expect(statusChoices(workflow, { ...detail, access: { ...detail.access, write: false }, transitions })).toEqual([])
  })
  it('keeps prepared routes out of the ordinary status menu', () => {
    const workflow: Schema = { ...schema, processes: [{
      ...schema.processes[0], transitions: [{
        id: 'complete', name: 'Complete', from: ['todo'], to: 'done', require: [], preparer: 'plugin:complete',
      }],
    }] }
    expect(statusChoices(workflow, detail)).toEqual([])
  })
  it('patches only editable fields, keeps false and zero and explicitly clears a typed set', () => {
    expect(fieldChanges({ title: 'A', labels: ['old'], priority: 7, flag: true, private: 'before' },
      { title: 'A', labels: [], priority: 0, flag: false, private: 'after' }, ['title', 'labels', 'priority', 'flag']))
      .toEqual({ values: { priority: 0, flag: false }, clear: ['labels'] })
  })
  it('shows command findings even when Work returns an HTTP success envelope', () => {
    expect(() => checkedWrite({ applied: false, outcomes: [{ status: 'rejected', findings: [{ code: 'when_failed' }] }] }))
      .toThrow(expect.objectContaining({ code: 'when_failed', retryable: false }))
  })
  it('replays the exact ambiguous request, including the original version and key', async () => {
    const write = vi.fn().mockRejectedValueOnce(new WorkError()).mockResolvedValueOnce('applied')
    const createKey = vi.fn(() => 'first-key')
    const command = new KeyedWrite(write, createKey)
    const body = { ops: [{ op: 'set', expect_version: 8, values: { title: 'Edited' } }] }
    await expect(command.submit(body)).rejects.toBeInstanceOf(WorkError)
    expect(command.uncertain).toBe(true)
    await expect(command.submit({ ops: [{ op: 'set', expect_version: 9, values: { title: 'Newer' } }] })).resolves.toBe('applied')
    expect(write.mock.calls[1]?.[0]).toBe(write.mock.calls[0]?.[0])
    expect(write.mock.calls[1]?.[0]).toEqual({ ...body, key: 'first-key' })
    expect(command.uncertain).toBe(false)
  })
  it('folds the values an issue is created with into its creation entry', () => {
    const change = (seq: number, n: number, kind: string, field?: string, after?: string): History =>
      ({ seq, n, kind, actor: 'u1', at: '2026-12-11T10:00:0' + seq + 'Z', field, after })
    const entries = [
      change(9, 1, 'set', 'priority', 'low'),
      change(8, 1, 'comment.added'),
      change(5, 3, 'set', 'priority', 'high'),
      change(5, 2, 'set', 'title', 'Set up CI pipeline'),
      change(5, 1, 'created'),
    ]
    expect(historyRows(schema, { created_seq: 5 }, entries).map(row => [row.entry.seq, row.entry.kind, row.entry.field])).toEqual([
      [9, 'set', 'priority'],
      [5, 'created', undefined],
    ])
  })
  it('renders creation entries split across history pages identically before and after the next page loads', () => {
    const change = (seq: number, n: number, kind: string, field?: string): History =>
      ({ seq, n, kind, actor: 'u1', at: new Date(Date.UTC(2026, 11, 11, 10, 0, seq)).toISOString(), field })
    const edits = Array.from({ length: 18 }, (_, index) => change(30 - index, 1, 'set', 'priority'))
    const first = [...edits, change(5, 3, 'set', 'priority'), change(5, 2, 'set', 'title')]
    const second = [change(5, 1, 'created')]
    const rendered = (entries: History[]) => historyRows(schema, { created_seq: 5 }, entries)
      .map(row => [row.entry.seq, row.entry.n, row.entry.kind, row.entry.field])
    const before = rendered(first)
    const after = rendered([...first, ...second])
    expect(before).toEqual(edits.map(entry => [entry.seq, entry.n, entry.kind, entry.field]))
    expect(after).toEqual([...before, [5, 1, 'created', undefined]])
  })
  it('names the states of a status change, each branch of a parallel stage included', () => {
    const states = [{ id: 'todo', name: 'To Do' }, { id: 'functional_check', name: 'Functional check' }, { id: 'safety_check', name: 'Safety check' }]
    const named = { ...schema, processes: [{ ...schema.processes[0]!, states }] } as typeof schema
    const [row] = historyRows(named, { created_seq: 1 }, [{ seq: 9, n: 1, kind: 'state', actor: 'u1', at: '2026-12-11T10:00:09Z',
      before: 'todo', after: { functional: 'functional_check', safety: 'safety_check' } as unknown as History['after'] }])
    const label = (id: unknown) => row?.field?.options?.find(option => option.id === id)?.label
    expect(label(row?.entry.before)).toBe('To Do')
    expect((row?.entry.after as unknown as string[]).map(label)).toEqual(['Functional check', 'Safety check'])
  })
  it('tells the steps of an automated stage in words, with the name of the stage and without its raw record', () => {
    const states = [{ id: 'todo', name: 'To Do' }, { id: 'auto_review', name: 'Auto review', kind: 'automated' }]
    const named = { ...schema, processes: [{ ...schema.processes[0]!, states }] } as typeof schema
    const step = (kind: string, after: object) => {
      const [row] = historyRows(named, { created_seq: 1 }, [{ seq: 9, n: 1, kind, actor: 'u1', at: '2026-12-11T10:00:09Z',
        after: { state: 'auto_review', visit: 1, attempt: 1, ...after } as unknown as History['after'] }])
      return [row?.label, row?.entry.after]
    }
    expect(step('stage.entered', {})).toEqual(['Started Auto review', undefined])
    expect(step('stage.entered', { attempt: 2 })).toEqual(['Started Auto review, attempt 2', undefined])
    expect(step('stage.progressed', { progress: { done: 1 } })).toEqual(['Reported progress on Auto review', undefined])
    expect(step('stage.reported', { outcome: 'passed' })).toEqual(['Finished Auto review: passed', undefined])
    expect(step('stage.reported', { outcome: 'failed' })).toEqual(['Finished Auto review: failed', undefined])
  })
  it('pairs field history with the schema field that labels its options', () => {
    const priority = { code: 'priority', title: 'Priority', form: 'enum', options: [{ id: 'high', label: 'High' }, { id: 'low', label: 'Low' }] }
    const [row] = historyRows({ ...schema, fields: [...schema.fields, priority] }, { created_seq: 1 },
      [{ seq: 9, n: 1, kind: 'set', actor: 'u1', at: '2026-12-11T10:00:09Z', field: 'priority', before: 'high', after: 'low' }])
    expect(row?.field).toBe(priority)
    expect(row?.field?.options?.find(option => option.id === row.entry.after)?.label).toBe('Low')
  })
})

it('names the code of a problem only when no sentence of its own explains it', () => {
  expect(issueProblem(new WorkError({ code: 'version_mismatch' }, 409)))
    .toEqual({ message: 'This changed while you were editing. Review the current version before saving again.' })
  expect(issueProblem(new WorkError({ code: 'projection_paused' }, 409)))
    .toEqual({ code: 'projection_paused', message: 'Work could not complete the request. Try again.' })
})
