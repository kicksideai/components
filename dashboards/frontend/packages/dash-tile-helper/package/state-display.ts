// SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
import type { RenderStatus, StateDisplay, StateDisplayChoice } from './types.ts'

/** The default of every state (tile contract section 4.4). */
export const DEFAULT_STATE_DISPLAY: StateDisplay = { refreshing: 'keep', computing: 'keep', error: 'keep' }

function choice(value: unknown): StateDisplayChoice {
  return value === 'replace' ? 'replace' : 'keep'
}

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === 'object' && value !== null && !Array.isArray(value)
}

/** The effective preference from a parsed object. A missing or unknown value counts as `keep`. */
export function resolveStateDisplay(value: unknown): StateDisplay {
  const raw = isRecord(value) ? value : {}
  return { refreshing: choice(raw.refreshing), computing: choice(raw.computing), error: choice(raw.error) }
}

/** What a tile that draws its own states shows for one status. */
export interface StatePresentation {
  /** A status panel replaces the data (or stands in for data that is not there yet). */
  panel: RenderStatus | null
  /** The old data stays, with a small mark that says what is happening. */
  mark: 'refreshing' | 'computing' | 'error' | null
}

/**
 * Tile contract section 4.4 in one function. The preference applies only while old data is on screen
 * (`hasData`). Without old data, `loading`, `computing` and `error` show a panel. `denied` always
 * shows a panel, and `empty` shows the empty panel. A tile with `draws_states: true` calls this with
 * its own `status`, `hasData` and `stateDisplay`, and draws the result.
 */
export function presentState(status: RenderStatus, hasData: boolean, display: StateDisplay): StatePresentation {
  switch (status) {
    case 'ready':
      return { panel: null, mark: null }
    case 'denied':
    case 'empty':
    case 'loading':
      return { panel: status, mark: null }
    case 'refreshing':
    case 'computing':
    case 'error':
      if (!hasData)
        return { panel: status === 'refreshing' ? 'loading' : status, mark: null }
      return display[status] === 'replace' ? { panel: status, mark: null } : { panel: null, mark: status }
  }
}
