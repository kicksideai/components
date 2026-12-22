// SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
import { describe, expect, it } from 'vitest'
import { hasRuns, runOutcome, runOutputs, runStop } from './runs'
import type { Schema, StageRun } from './types'

const run = (patch: Partial<StageRun> = {}): StageRun => ({ visit: 3, attempt: 1, state: 'building', started_at: '2026-12-20T10:00:00Z', ...patch })

const schema: Schema = {
  fields: [],
  relation_types: [],
  item_types: [
    { id: 'release', title: 'Release', process: 'release', fields: [], parent_types: [false] },
    { id: 'task', title: 'Task', process: 'delivery', fields: [], parent_types: [false] },
  ],
  processes: [
    { id: 'release', initial: 'planned', states: [{ id: 'planned', name: 'Planned' }, { id: 'building', name: 'Building', kind: 'automated' }] },
    { id: 'delivery', initial: 'todo', states: [{ id: 'todo', name: 'To do' }] },
  ],
}

describe('stage runs', () => {
  it('offers runs only for item types whose process has an automated state', () => {
    expect(hasRuns(schema, 'release')).toBe(true)
    expect(hasRuns(schema, 'task')).toBe(false)
    expect(hasRuns(schema, 'missing')).toBe(false)
  })

  it('names the outcome of finished, retrying and running attempts', () => {
    expect(runOutcome(run({ outcome: 'passed', finished_at: '2026-12-20T10:01:00Z' }))).toEqual({ label: 'Passed', severity: 'success' })
    expect(runOutcome(run({ outcome: 'failed' })).severity).toBe('danger')
    expect(runOutcome(run({ outcome: 'canceled', outputs: { reason: 'transition' } })).label).toBe('Canceled')
    expect(runOutcome(run({ outcome: 'canceled', outputs: { reason: 'declined' } }))).toEqual({ label: 'Declined', severity: 'warn' })
    expect(runOutcome(run({ retry_at: '2026-12-20T10:02:00Z' })).label).toBe('Retry scheduled')
    expect(runOutcome(run()).label).toBe('Running')
  })

  it('gives the reason of a stop to the last attempt of its visit', () => {
    const stop = { visit: 2, code: 'required_field', field: 'priority', message: 'Stopped: Done needs Priority. Fill it and the item moves on.' }
    const rows = [run({ visit: 2, attempt: 2 }), run({ visit: 2, attempt: 1 }), run({ visit: 1, attempt: 1 })]
    expect(rows.map(row => runStop(row, rows, [stop]))).toEqual([stop, undefined, undefined])
    expect(runStop(rows[0], rows)).toBeUndefined()
  })

  it('links only http outputs and shows other values as text', () => {
    const outputs = runOutputs(run({ outputs: { log: 'https://ci.example.test/run/1', artifact: 'bundle', count: 2, script: 'javascript:alert(1)' } }))
    expect(outputs).toEqual([
      { key: 'Log', text: 'https://ci.example.test/run/1', href: 'https://ci.example.test/run/1' },
      { key: 'Artifact', text: 'bundle', href: undefined },
      { key: 'Count', text: '2', href: undefined },
      { key: 'Script', text: 'javascript:alert(1)', href: undefined },
    ])
    expect(runOutputs(run({ outputs: { artifact: 'bundle' } }), [{ code: 'artifact', title: 'Build artifact', form: 'text' }] as never)[0].key).toBe('Build artifact')
  })
})
