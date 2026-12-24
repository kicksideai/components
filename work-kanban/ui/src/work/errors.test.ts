// SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
import { expect, it } from 'vitest'
import { WorkError } from './client'
import { workFailure } from './errors'

it('tells a person that a read ran out of time and what helps', () => {
  const error = new WorkError({ kind: 'Timeout', details: { code: 'read_deadline' } }, 504)
  expect(workFailure(error)).toEqual({
    message: 'This board took too long to answer. Try again, or narrow the filter.', code: 'read_deadline',
  })
  expect(error.retryable).toBe(true)
})

it('answers in words while a stopped plugin holds a view back', () => {
  const error = new WorkError({ kind: 'Unavailable', retryable: true, details: { code: 'projection_pending' } }, 503)
  expect(workFailure(error).message).toBe('Work could not complete the request. Try again.')
  expect(error.retryable).toBe(true)
})
