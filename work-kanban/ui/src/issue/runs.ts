// SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
import type { Stop } from '../presentation/query'
import type { Schema, StageRun } from './types'

type Severity = 'secondary' | 'info' | 'success' | 'warn' | 'danger'

const outcomes: Record<string, { label: string; severity: Severity }> = {
  passed: { label: 'Passed', severity: 'success' },
  failed: { label: 'Failed', severity: 'danger' },
  canceled: { label: 'Canceled', severity: 'secondary' },
}

export function runOutcome(run: StageRun): { label: string; severity: Severity } {
  if (run.outcome === 'canceled' && run.outputs?.reason === 'declined') return { label: 'Declined', severity: 'warn' }
  if (run.outcome) return outcomes[run.outcome] ?? { label: run.outcome.replace(/_/g, ' '), severity: 'secondary' }
  if (run.retry_at) return { label: 'Retry scheduled', severity: 'warn' }
  return { label: 'Running', severity: 'info' }
}

// The last attempt of a stopped visit carries the reason.
export function runStop(run: StageRun, rows: readonly StageRun[], stopped: readonly Stop[] = []): Stop | undefined {
  const stop = stopped.find(row => row.visit === run.visit)
  return stop && rows.every(row => row.visit !== run.visit || row.attempt <= run.attempt) ? stop : undefined
}

function linkOf(value: unknown): string | undefined {
  if (typeof value !== 'string') return
  try {
    const url = new URL(value)
    return url.protocol === 'https:' || url.protocol === 'http:' ? url.href : undefined
  } catch {
    return
  }
}

// An output that carries a field of the board reads by that field's title.
function outputName(key: string, fields: Schema['fields']): string {
  const title = fields.find(field => field.code === key)?.title
  if (title) return title
  const words = key.replace(/[_-]+/g, ' ').trim()
  return words ? words[0].toUpperCase() + words.slice(1) : key
}

export function runOutputs(run: StageRun, fields: Schema['fields'] = []): { key: string; text: string; href?: string }[] {
  return Object.entries(run.outputs ?? {}).map(([key, value]) => ({
    key: outputName(key, fields), text: typeof value === 'string' ? value : JSON.stringify(value), href: linkOf(value),
  }))
}

// Runs exist for items whose process declares an automated state.
export function hasRuns(schema: Schema, type: string): boolean {
  const process = schema.item_types.find(row => row.id === type)?.process
  return schema.processes.some(row => row.id === process && row.states.some(state => state.kind === 'automated'))
}
