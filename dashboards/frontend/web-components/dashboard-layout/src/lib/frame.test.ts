// SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
import { describe, expect, it } from 'vitest'
import type { RenderStateDetail } from '../types'
import {
  COMPUTING_DEADLINE_MS,
  FIRST_STATE_DEADLINE_MS,
  applyLoadFailure,
  applyRenderState,
  applyTimeout,
  basisDescription,
  dataTime,
  footerTimeLabel,
  parseBasis,
  parseWarnings,
  canTimeOut,
  coversTile,
  effectiveStateDisplay,
  incompatibleFrame,
  presentFrame,
  deadlineAt,
  createRequestIds,
  deadlineMs,
  initialFrame,
  isTerminal,
  requestOrder,
  restartFrame,
} from './frame'

const state = (requestId = 'r1:t', status: RenderStateDetail['status'] = 'loading'): RenderStateDetail => ({ request_id: requestId, status })

describe('createRequestIds', () => {
  it('makes unique ids that rise in order', () => {
    const ids = createRequestIds()
    const a = ids.next('t')
    const b = ids.next('t')
    const c = ids.next('other')
    expect(new Set([a, b, c]).size).toBe(3)
    expect(requestOrder(a)).toBeLessThan(requestOrder(b))
    expect(requestOrder(b)).toBeLessThan(requestOrder(c))
  })

  it('reads -1 for a foreign id', () => {
    expect(requestOrder('abc')).toBe(-1)
  })
})

describe('applyRenderState', () => {
  it('applies a state for the current request-id', () => {
    const next = applyRenderState(initialFrame('r1:t', 'loading'), {
      ...state('r1:t', 'ready'), source_title: 'Token use', computed_at: '2026-11-09T12:00:00Z',
    })
    expect(next.status).toBe('ready')
    expect(next.settled).toBe(true)
    expect(next.sourceTitle).toBe('Token use')
    expect(next.computedAt).toBe('2026-11-09T12:00:00Z')
  })

  it('ignores a state for an older request-id', () => {
    const current = restartFrame(initialFrame('r1:t'), 'r2:t', 'loading')
    const next = applyRenderState(current, state('r1:t', 'ready'))
    expect(next).toBe(current)
    expect(next.status).toBe('loading')
    expect(next.settled).toBe(false)
  })

  it('ignores a state for a request-id from the future', () => {
    const current = initialFrame('r1:t', 'loading')
    expect(applyRenderState(current, state('r9:t', 'ready'))).toBe(current)
  })

  it('ignores an unknown status', () => {
    const current = initialFrame('r1:t', 'loading')
    expect(applyRenderState(current, { request_id: 'r1:t', status: 'bogus' as never })).toBe(current)
  })

  it('keeps settled after a later refresh state', () => {
    let f = applyRenderState(initialFrame('r1:t', 'loading'), state('r1:t', 'ready'))
    f = applyRenderState(f, state('r1:t', 'loading'))
    expect(f.status).toBe('loading')
    expect(f.settled).toBe(true)
  })

  it('carries error details and clears them on the next state', () => {
    let f = applyRenderState(initialFrame('r1:t', 'loading'), {
      request_id: 'r1:t', status: 'error', error: { code: 'source_error', message: 'The source failed.' },
    })
    expect(f.errorCode).toBe('source_error')
    expect(f.errorMessage).toBe('The source failed.')
    f = applyRenderState(f, state('r1:t', 'ready'))
    expect(f.errorCode).toBeNull()
  })

  it('carries the field that an error names, and clears it on the next state', () => {
    let f = applyRenderState(initialFrame('r1:t', 'loading'), {
      request_id: 'r1:t', status: 'error', error: { code: 'invalid_options', message: 'The record has no artifact id.', field: 'artifact_id' },
    })
    expect(f.errorCode).toBe('invalid_options')
    expect(f.errorField).toBe('artifact_id')
    f = applyRenderState(f, state('r1:t', 'ready'))
    expect(f.errorField).toBeNull()
  })

  it('records stale and partial flags', () => {
    const f = applyRenderState(initialFrame('r1:t'), { ...state('r1:t', 'ready'), stale: true, completeness: 'partial' })
    expect(f.stale).toBe(true)
    expect(f.completeness).toBe('partial')
  })
})

describe('restartFrame', () => {
  it('resets status and settled, and keeps the source details', () => {
    const settled = applyRenderState(initialFrame('r1:t'), { ...state('r1:t', 'ready'), source_title: 'S', computed_at: 'c' })
    const next = restartFrame(settled, 'r2:t', 'loading')
    expect(next.requestId).toBe('r2:t')
    expect(next.settled).toBe(false)
    expect(next.status).toBe('loading')
    expect(next.sourceTitle).toBe('S')
    expect(next.computedAt).toBe('c')
  })

  it('keeps the live state for a new request of the same component only', () => {
    const live = applyRenderState(initialFrame('r1:t'), { ...state('r1:t', 'ready'), live: true })
    expect(restartFrame(live, 'r2:t', 'loading').live).toBe(true)
    expect(restartFrame(live, 'r2:t', 'loading-component').live).toBeNull()
    expect(applyLoadFailure(live, 'r1:t', 'No.').live).toBeNull()
  })
})

describe('deadlines', () => {
  it('allows 10 seconds, and 60 seconds while the tile computes', () => {
    expect(FIRST_STATE_DEADLINE_MS).toBe(10_000)
    expect(COMPUTING_DEADLINE_MS).toBe(60_000)
    expect(deadlineMs('loading')).toBe(10_000)
    expect(deadlineMs('loading-component')).toBe(10_000)
    expect(deadlineMs('computing')).toBe(60_000)
  })
})

describe('deadlineAt', () => {
  it('counts from the moment the status was entered', () => {
    expect(deadlineAt('loading', 1_000)).toBe(11_000)
    expect(deadlineAt('computing', 1_000)).toBe(61_000)
  })

  it('gives a fresh 10 seconds to a tile that goes from computing back to loading', () => {
    // Request starts at 0 and the tile reports computing at 3 s. It reports loading at 70 s.
    const computingEntered = 3_000
    const loadingEntered = 70_000
    expect(deadlineAt('computing', computingEntered)).toBe(63_000)
    // Counting from the request start (the old rule) would give 10 000, already past.
    expect(deadlineAt('loading', loadingEntered)).toBe(80_000)
    expect(deadlineAt('loading', loadingEntered)).toBeGreaterThan(loadingEntered)
  })

  it('applies the late timer of the earlier state only while the frame is still unsettled', () => {
    let f = applyRenderState(initialFrame('r1:t', 'loading'), state('r1:t', 'computing'))
    f = applyRenderState(f, state('r1:t', 'loading'))
    expect(f.status).toBe('loading')
    expect(canTimeOut(f)).toBe(true)
    expect(canTimeOut(applyTimeout(f, 'r1:t'))).toBe(false)
    expect(canTimeOut(applyRenderState(f, state('r1:t', 'ready')))).toBe(false)
  })
})

describe('applyTimeout', () => {
  it('times out a frame that never reached a terminal state', () => {
    const f = applyTimeout(initialFrame('r1:t', 'loading'), 'r1:t')
    expect(f.status).toBe('timeout')
    expect(f.timedOutWhileComputing).toBe(false)
    expect(coversTile(presentFrame(f, effectiveStateDisplay(undefined), false))).toBe(true)
  })

  it('remembers that the tile was computing', () => {
    const computing = applyRenderState(initialFrame('r1:t', 'loading'), state('r1:t', 'computing'))
    expect(applyTimeout(computing, 'r1:t').timedOutWhileComputing).toBe(true)
  })

  it('does not time out a settled frame', () => {
    const ready = applyRenderState(initialFrame('r1:t', 'loading'), state('r1:t', 'ready'))
    expect(applyTimeout(ready, 'r1:t')).toBe(ready)
  })

  it('does not time out a newer request with the timer of an older one', () => {
    const current = restartFrame(initialFrame('r1:t'), 'r2:t', 'loading')
    expect(applyTimeout(current, 'r1:t')).toBe(current)
  })

  it('lets a late terminal state replace the timeout', () => {
    const timedOut = applyTimeout(initialFrame('r1:t', 'loading'), 'r1:t')
    const f = applyRenderState(timedOut, state('r1:t', 'ready'))
    expect(f.status).toBe('ready')
    expect(f.settled).toBe(true)
  })
})

describe('applyLoadFailure', () => {
  it('shows a load failure for the current request only', () => {
    const f = applyLoadFailure(initialFrame('r1:t'), 'r1:t', 'no such tag')
    expect(f.status).toBe('load-failed')
    expect(f.errorMessage).toBe('no such tag')
    const other = initialFrame('r2:t')
    expect(applyLoadFailure(other, 'r1:t', 'x')).toBe(other)
  })

  it('is not replaced by a timeout', () => {
    const f = applyLoadFailure(initialFrame('r1:t'), 'r1:t', 'x')
    expect(applyTimeout(f, 'r1:t')).toBe(f)
  })
})

describe('frame classification', () => {
  it('knows the terminal statuses', () => {
    for (const s of ['ready', 'empty', 'denied', 'error']) expect(isTerminal(s)).toBe(true)
    for (const s of ['loading', 'refreshing', 'computing', 'timeout']) expect(isTerminal(s)).toBe(false)
  })
})

describe('refreshing and has_data', () => {
  it('applies refreshing, with has_data from the event', () => {
    const next = applyRenderState(initialFrame('r1:t', 'loading'), { request_id: 'r1:t', status: 'refreshing', has_data: true })
    expect(next.status).toBe('refreshing')
    expect(next.hasData).toBe(true)
    expect(next.settled).toBe(false)
  })

  it('takes a tile that predates has_data to show data while it refreshes, and none otherwise', () => {
    expect(applyRenderState(initialFrame('r1:t', 'loading'), { request_id: 'r1:t', status: 'refreshing' }).hasData).toBe(true)
    expect(applyRenderState(initialFrame('r1:t', 'loading'), { request_id: 'r1:t', status: 'error' }).hasData).toBe(false)
  })

  it('records the missing optional inputs', () => {
    const next = applyRenderState(initialFrame('r1:t', 'loading'), { request_id: 'r1:t', status: 'ready', completeness: 'partial', missing_inputs: ['trend', 7 as unknown as string] })
    expect(next.missingInputs).toEqual(['trend'])
    expect(next.completeness).toBe('partial')
  })

  it('keeps hasData over a restart to loading, and drops it for any other restart', () => {
    const shown = applyRenderState(initialFrame('r1:t', 'loading'), { request_id: 'r1:t', status: 'ready', has_data: true })
    expect(restartFrame(shown, 'r2:t', 'loading').hasData).toBe(true)
    expect(restartFrame(shown, 'r2:t', 'loading-component').hasData).toBe(false)
  })
})

describe('state display preference (tile contract section 4.4)', () => {
  const keepAll = effectiveStateDisplay(undefined)
  const frameIn = (status: RenderStateDetail['status'], hasData: boolean) =>
    applyRenderState(initialFrame('r1:t', 'loading'), { request_id: 'r1:t', status, has_data: hasData })

  it('defaults to keep, and fills a state the page leaves out from the default, one state at a time', () => {
    expect(keepAll).toEqual({ refreshing: 'keep', computing: 'keep', error: 'keep' })
    expect(effectiveStateDisplay({ state_display: { computing: 'replace' } })).toEqual({ refreshing: 'keep', computing: 'replace', error: 'keep' })
    expect(effectiveStateDisplay({ state_display: { error: 'blink' as 'keep' } }).error).toBe('keep')
  })

  it.each(['refreshing', 'computing', 'error'] as const)('%s with old data: keep gives a mark and the data, replace gives a panel', (status) => {
    expect(presentFrame(frameIn(status, true), { ...keepAll, [status]: 'keep' }, false)).toMatchObject({ panel: null, mark: status })
    expect(presentFrame(frameIn(status, true), { ...keepAll, [status]: 'replace' }, false)).toMatchObject({ panel: status, mark: null })
  })

  it('a preference for one state does not change the other two', () => {
    const display = effectiveStateDisplay({ state_display: { computing: 'replace' } })
    expect(presentFrame(frameIn('refreshing', true), display, false)).toMatchObject({ panel: null, mark: 'refreshing' })
    expect(presentFrame(frameIn('error', true), display, false)).toMatchObject({ panel: null, mark: 'error' })
    expect(presentFrame(frameIn('computing', true), display, false)).toMatchObject({ panel: 'computing', mark: null })
  })

  it('without old data loading, computing and error show a panel, whatever the preference', () => {
    const replace = { refreshing: 'replace', computing: 'replace', error: 'replace' } as const
    for (const display of [keepAll, replace]) {
      expect(presentFrame(initialFrame('r1:t', 'loading'), display, false).panel).toBe('loading')
      expect(presentFrame(frameIn('computing', false), display, false).panel).toBe('computing')
      expect(presentFrame(frameIn('error', false), display, false).panel).toBe('error')
    }
  })

  it('denied always shows a panel, with keep too', () => {
    expect(presentFrame(frameIn('denied', false), keepAll, false)).toMatchObject({ panel: 'denied', mark: null })
    expect(presentFrame(frameIn('denied', true), keepAll, false)).toMatchObject({ panel: 'denied', mark: null })
  })

  it('shows the data and no panel when ready, and the bar only while a read runs', () => {
    expect(presentFrame(frameIn('ready', true), keepAll, false)).toEqual({ panel: null, mark: null, bar: false })
    expect(presentFrame(frameIn('refreshing', true), keepAll, false).bar).toBe(true)
    expect(presentFrame(frameIn('error', true), keepAll, false).bar).toBe(false)
  })

  it('a tile that draws its own states gets nothing drawn over it, except what it cannot report itself', () => {
    for (const status of ['loading', 'refreshing', 'computing', 'error', 'denied', 'empty'] as const) {
      expect(presentFrame(frameIn(status, true), keepAll, true)).toEqual({ panel: null, mark: null, bar: false })
    }
    const timedOut = applyTimeout(initialFrame('r1:t', 'loading'), 'r1:t')
    expect(presentFrame(timedOut, keepAll, true).panel).toBe('timeout')
    expect(presentFrame(applyLoadFailure(initialFrame('r1:t'), 'r1:t', 'x'), keepAll, true).panel).toBe('load-failed')
  })

  it('covers the tile when a panel shows', () => {
    expect(coversTile({ panel: 'error', mark: null, bar: false })).toBe(true)
    expect(coversTile({ panel: null, mark: 'error', bar: false })).toBe(false)
  })

  it('an incompatible tile shows an incompatibility error and never times out or takes a report', () => {
    const frame = incompatibleFrame('r1:t', 'No installed component has major version 2.')
    expect(presentFrame(frame, keepAll, false).panel).toBe('incompatible')
    expect(frame.errorMessage).toContain('major version 2')
    expect(canTimeOut(frame)).toBe(false)
    expect(applyRenderState(frame, { request_id: 'r1:t', status: 'ready' })).toBe(frame)
  })
})

describe('data age basis and warnings (data point contract section 4.2)', () => {
  it('keeps a known basis and drops an unknown one', () => {
    const frame = (basis: unknown) => applyRenderState(initialFrame('r1:t', 'loading'), { ...state('r1:t', 'ready'), data_as_of: 't', data_as_of_basis: basis as string })
    expect(frame('source').dataAsOfBasis).toBe('source')
    expect(frame('live_read').dataAsOfBasis).toBe('live_read')
    expect(frame('fetched').dataAsOfBasis).toBe('fetched')
    expect(frame('guess').dataAsOfBasis).toBeNull()
    expect(frame(undefined).dataAsOfBasis).toBeNull()
    expect(parseBasis(7)).toBeNull()
  })

  it('keeps the basis across a state that sends no data time, and drops it for a new time without a basis', () => {
    const first = applyRenderState(initialFrame('r1:t', 'loading'), { ...state('r1:t', 'ready'), data_as_of: 't1', data_as_of_basis: 'source' })
    const refreshing = applyRenderState(first, state('r1:t', 'refreshing'))
    expect(refreshing.dataAsOf).toBe('t1')
    expect(refreshing.dataAsOfBasis).toBe('source')
    const older = applyRenderState(first, { ...state('r1:t', 'ready'), data_as_of: 't2' })
    expect(older.dataAsOfBasis).toBeNull()
    expect(restartFrame(first, 'r2:t', 'loading').dataAsOfBasis).toBe('source')
  })

  it('drops the older data time when a newer result brings none, so the footer shows the time of that result', () => {
    const first = applyRenderState(initialFrame('r1:t', 'loading'), { ...state('r1:t', 'ready'), computed_at: 'c1', data_as_of: 't1', data_as_of_basis: 'source' })
    const next = applyRenderState(first, { ...state('r1:t', 'ready'), computed_at: 'c2' })
    expect(next.dataAsOf).toBeNull()
    expect(next.dataAsOfBasis).toBeNull()
    expect(dataTime(next)).toBe('c2')
    // the same result again, or a state with no time of its own, keeps it
    expect(applyRenderState(first, { ...state('r1:t', 'refreshing'), computed_at: 'c1' }).dataAsOf).toBe('t1')
  })

  it('keeps well-formed warnings only, at most ten', () => {
    expect(parseWarnings(undefined)).toEqual([])
    expect(parseWarnings('x')).toEqual([])
    expect(parseWarnings([null, 3, { code: 'a' }, { message: '' }, { message: '  ' }, { code: 'b', message: 'Kept' }, { message: 'No code' }]))
      .toEqual([{ code: 'b', message: 'Kept' }, { code: '', message: 'No code' }])
    expect(parseWarnings(Array.from({ length: 12 }, (_, i) => ({ code: 'c', message: `m${i}` })))).toHaveLength(10)
    const next = applyRenderState(initialFrame('r1:t', 'loading'), { ...state('r1:t', 'ready'), warnings: [{ code: 'a', message: 'One' }] })
    expect(next.warnings).toEqual([{ code: 'a', message: 'One' }])
  })

  it('labels the time by the basis only', () => {
    expect(footerTimeLabel('source')).toBe('Data as of')
    expect(footerTimeLabel('live_read')).toBe('Live data, read')
    expect(footerTimeLabel('fetched')).toBe('Updated')
    expect(footerTimeLabel(null)).toBe('Updated')
    expect(basisDescription(null)).toBe('')
    expect(basisDescription('fetched')).not.toBe('')
  })

  it('reads data_as_of first and computed_at only when it is missing', () => {
    expect(dataTime({ dataAsOf: 'a', computedAt: 'c' })).toBe('a')
    expect(dataTime({ dataAsOf: null, computedAt: 'c' })).toBe('c')
    expect(dataTime({ dataAsOf: null, computedAt: null })).toBeNull()
  })
})
