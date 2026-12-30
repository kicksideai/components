// SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
import { expect, test, vi } from 'vitest'

test('an invitation waits in the card until its respondent opens it', async () => {
  const fetch = vi.fn(async (_url: string, _request: { body: string }) => ({
    status: 200,
    json: async () => ({
      revision: 1,
      definition: {
        title: 'Salary review',
        sections: [{ id: 'visit', title: 'Visit', fields: [{ id: 'name', label: 'Name', type: 'text' }] }],
      },
    }),
  }))
  vi.stubGlobal('fetch', fetch)
  history.replaceState(null, '', '/f/visit#invite=secret')
  const main = document.body.appendChild(document.createElement('main'))
  const form = main.appendChild(document.createElement('kickside-form'))
  await import('../../../forms-public/static/page.js')
  const card = form.shadowRoot!.querySelector('div')!
  expect(main.children).toHaveLength(1)
  expect(card.textContent).toBe('You were invited to answer a form.Open invitation')
  expect(location.hash).toBe('')
  expect(fetch).not.toHaveBeenCalled()
  card.querySelector('button')!.click()
  await vi.waitFor(() => expect(card.querySelector('h1')?.textContent).toBe('Salary review'))
  expect(fetch).toHaveBeenCalledTimes(1)
  expect(JSON.parse(fetch.mock.calls[0]![1].body)).toEqual({ token: 'secret', action: 'open' })
  expect(card.textContent).not.toContain('Open invitation')
})
