// SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
import { describe, expect, it } from 'vitest'
import type { CompiledTile } from '../types'
import { buildDataSources } from './tile-attrs'

// Tile contract section 7: the claim's stream settings reach the helper in the `live` object of the streamed input.

describe('stream settings of the claim in data-sources', () => {
  const live = { subscribe: { url: '/p/x/points/a/subscriptions' }, refresh_ms: 5000 }

  it('copies modes and max_rate_hz into the live object of the streamed input only', () => {
    const streamed: CompiledTile = {
      tag: 'dash-chart',
      stream: { input: 'main', modes: ['replace'], max_rate_hz: 10 },
      data: { main: { point: 'a', live }, other: { point: 'b', live: { subscribe: { url: '/p/x/points/b/subscriptions' } } } },
    }
    const sources = buildDataSources('/p/x', streamed, {}) as Record<string, { live: Record<string, unknown> }>
    expect(sources.main.live.stream).toEqual({ modes: ['replace'], max_rate_hz: 10 })
    expect(sources.main.live.subscribe).toEqual(live.subscribe)
    expect('stream' in sources.other.live).toBe(false)
  })

  it('uses every subscribed input when the claim names no input, and leaves an input without a subscription alone', () => {
    const streamed: CompiledTile = {
      tag: 'x',
      stream: { max_rate_hz: 4 },
      data: { main: { point: 'a', live }, plain: { point: 'b', live: { refresh_ms: 1000 } } },
    }
    const sources = buildDataSources('/p/x', streamed, {}) as Record<string, { live: Record<string, unknown> }>
    expect(sources.main.live.stream).toEqual({ max_rate_hz: 4 })
    expect('stream' in sources.plain.live).toBe(false)
  })

  it('keeps the choice of a page that turned the stream off, also when the claim takes a stream', () => {
    const off: CompiledTile = {
      tag: 'x',
      stream: { input: 'main', modes: ['replace'], max_rate_hz: 10 },
      data: { main: { point: 'a', live: { ...live, stream: false } } },
    }
    const sources = buildDataSources('/p/x', off, {}) as Record<string, { live: Record<string, unknown> }>
    expect(sources.main.live.stream).toBe(false)
  })

  it('does not change the live object of a tile without a stream', () => {
    const plain: CompiledTile = { tag: 'x', data: { main: { point: 'a', live } } }
    const sources = buildDataSources('/p/x', plain, {}) as Record<string, { live: unknown }>
    expect(sources.main.live).toEqual(live)
  })
})
