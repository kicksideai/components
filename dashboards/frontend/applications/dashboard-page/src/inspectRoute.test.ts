// SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
import { describe, expect, it } from 'vitest'
import { inspectWidthFromSearch, splitInspectRoute } from './inspectRoute'
import { toSubPath } from './subPath'

describe('splitInspectRoute', () => {
  it('takes the reserved last segment off the route', () => {
    expect(splitInspectRoute('/~inspect-768')).toEqual({ route: '/', width: '768' })
    expect(splitInspectRoute('~inspect-390')).toEqual({ route: '', width: '390' })
    expect(splitInspectRoute('/~inspect-1280/')).toEqual({ route: '/', width: '1280' })
    expect(splitInspectRoute('/%7Einspect-768')).toEqual({ route: '/', width: '768' })
  })

  it('keeps the values of a drill-down path', () => {
    const split = splitInspectRoute('/emea/q3%202026/~inspect-768')
    expect(split).toEqual({ route: '/emea/q3%202026', width: '768' })
    expect(toSubPath(split.route)).toBe('/emea/q3%202026')
  })

  it('keeps the query and the hash', () => {
    expect(splitInspectRoute('/emea/~inspect-768?tab=2#top')).toEqual({ route: '/emea?tab=2#top', width: '768' })
  })

  it('reads only the last segment, so a drill-down value in the middle is a value', () => {
    expect(splitInspectRoute('/~inspect-768/emea')).toEqual({ route: '/~inspect-768/emea', width: null })
    expect(splitInspectRoute('/emea/~inspect-')).toEqual({ route: '/emea/~inspect-', width: null })
    expect(splitInspectRoute('/emea/~inspect-76x')).toEqual({ route: '/emea/~inspect-76x', width: null })
    expect(splitInspectRoute('/emea/inspect-768')).toEqual({ route: '/emea/inspect-768', width: null })
  })

  it('has no inspect mode for a route without the segment', () => {
    expect(splitInspectRoute('/')).toEqual({ route: '/', width: null })
    expect(splitInspectRoute('/emea/q3')).toEqual({ route: '/emea/q3', width: null })
    expect(splitInspectRoute('')).toEqual({ route: '', width: null })
    expect(splitInspectRoute(undefined)).toEqual({ route: '', width: null })
  })

  it('passes a width outside the board range on: the board ignores it', () => {
    expect(splitInspectRoute('/~inspect-100')).toEqual({ route: '/', width: '100' })
    expect(splitInspectRoute('/~inspect-99999')).toEqual({ route: '/', width: '99999' })
  })

  it('uses the query parameter inspect_width when a page engine drops the segment', () => {
    expect(splitInspectRoute('/emea?inspect_width=768')).toEqual({ route: '/emea', width: '768' })
    expect(splitInspectRoute('/?a=1&inspect_width=390&b=2')).toEqual({ route: '/?a=1&b=2', width: '390' })
    expect(splitInspectRoute('/?inspect_width=abc')).toEqual({ route: '/', width: null })
  })

  it('prefers the segment over the query parameter', () => {
    expect(splitInspectRoute('/~inspect-768?inspect_width=390')).toEqual({ route: '/', width: '768' })
  })
})

describe('inspectWidthFromSearch', () => {
  it('reads inspect_width from a location query string', () => {
    expect(inspectWidthFromSearch('?inspect_width=1280')).toBe('1280')
    expect(inspectWidthFromSearch('?a=1&inspect_width=390')).toBe('390')
    expect(inspectWidthFromSearch('?inspect_width=x')).toBeNull()
    expect(inspectWidthFromSearch('')).toBeNull()
    expect(inspectWidthFromSearch(undefined)).toBeNull()
  })
})
