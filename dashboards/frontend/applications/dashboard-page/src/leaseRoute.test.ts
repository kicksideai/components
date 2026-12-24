// SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
import { describe, expect, it } from 'vitest'
import { leaseFromSearch, splitLease } from './leaseRoute'

describe('splitLease', () => {
  const id = '11111111-2222-4333-8444-555555555555'

  it.each([
    [`/dash/sales?lease=${id}`, '/dash/sales'],
    [`/emea?tab=2&lease=${id}&x=%201#top`, '/emea?tab=2&x=%201#top'],
    [`?lease=${id}`, ''],
    [`/?le%61se=${id.replace('-', '%2D')}&lease=99999999-2222-4333-8444-555555555555`, '/'],
  ])('takes the lease out of %s', (route, rest) => {
    expect(splitLease(route)).toEqual({ route: rest, lease: id })
  })

  it.each(['/dash/sales', `/lease=${id}`, `/a?release=${id}&b=lease`, `/a?#lease=${id}`, '/a?', '/a?lease', '/a?lease=2024&tab=1'])('leaves %s unchanged', (route) => {
    expect(splitLease(route)).toEqual({ route, lease: null })
  })

  it('reads no route and a location query', () => {
    expect(splitLease(undefined)).toEqual({ route: '', lease: null })
    expect(leaseFromSearch(`?tab=1&lease=${id}`)).toBe(id)
    expect(leaseFromSearch('?tab=1')).toBeNull()
    expect(leaseFromSearch('')).toBeNull()
  })
})
