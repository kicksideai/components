// SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
import { describe, expect, it } from 'vitest'
import { PAGE_MESSAGES, pageMessage, pageStateForAnswer, pageStateForStatus } from './pageState'

describe('pageStateForStatus', () => {
  it('maps the status of the props request', () => {
    expect(pageStateForStatus(null)).toBe('error')
    expect(pageStateForStatus(200)).toBe('ready')
    expect(pageStateForStatus(403)).toBe('denied')
    expect(pageStateForStatus(404)).toBe('unavailable')
    expect(pageStateForStatus(500)).toBe('unavailable')
  })
})

describe('pageStateForAnswer', () => {
  it('shows a page that the engine marked pending as pending, not as a page to draw', () => {
    expect(pageStateForAnswer(200, { state: 'pending', reason: "route '/a' is used by the page 'b'" })).toBe('pending')
  })

  it('draws a page with its props', () => {
    expect(pageStateForAnswer(200, { 'page-url': '/x', layout: {}, tiles: {}, params: {} })).toBe('ready')
  })

  it('keeps the states of a refusal, whatever the body says', () => {
    expect(pageStateForAnswer(403, { state: 'pending' })).toBe('denied')
    expect(pageStateForAnswer(404, null)).toBe('unavailable')
    expect(pageStateForAnswer(null, null)).toBe('error')
  })
})

describe('a page that names a part that is no longer installed', () => {
  const body = { error: { code: 'page_broken', message: 'The page names a declaration that is gone' } }

  it('has a state of its own, and any other server fault keeps its state', () => {
    expect(pageStateForAnswer(500, body)).toBe('broken')
    expect(pageStateForAnswer(500, { error: { code: 'internal' } })).toBe('unavailable')
    expect(pageStateForAnswer(404, body)).toBe('unavailable')
  })

  it('says who can help, and never to try again', () => {
    expect(pageMessage('broken')).toEqual({ title: 'This page must be built again', detail: 'It uses a part that is no longer installed. Ask the person who made the page, or an administrator, to build it again.' })
    expect(pageMessage('broken', "point 'orders' (app.data:dataset)").detail).toMatch(/to build it again\. Missing: point 'orders' \(app\.data:dataset\)\.$/)
  })
})

describe('pageMessage', () => {
  it('says that a pending page is not ready yet and gives the reason of the engine', () => {
    const message = pageMessage('pending', "route '/a' is used by the page 'b'")
    expect(message.title).toBe('This page is not ready yet')
    expect(message.detail).toContain("route '/a' is used by the page 'b'")
  })

  it('has a message for every state that is not ready, and no reason for the others', () => {
    for (const state of ['denied', 'unavailable', 'pending', 'error'] as const)
      expect(PAGE_MESSAGES[state].title).not.toBe('')
    expect(pageMessage('denied', 'ignored')).toEqual(PAGE_MESSAGES.denied)
  })
})
