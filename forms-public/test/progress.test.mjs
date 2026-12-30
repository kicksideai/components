// SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
import { beforeEach, test } from 'node:test'
import assert from 'node:assert/strict'

const store = new Map()
globalThis.localStorage = {
  getItem: (key) => store.get(key) ?? null,
  setItem: (key, value) => store.set(key, value),
  removeItem: (key) => store.delete(key),
}
globalThis.location = { pathname: '/f/visit' }
const { forget, keep, restore } = await import('../static/progress.js')

const definition = {
  sections: [{ id: 'visit', fields: [{ id: 'name', type: 'text' }, { id: 'proof', type: 'file' }] }],
}
const form = () => ({
  index: 0,
  request: 'one',
  session: { draft: { visit: [{ id: 'first', values: { name: 'Mira', proof: 'version' } }] } },
})
beforeEach(() => store.clear())

test('kept answers return for the same revision without attached files', () => {
  const current = form()
  assert.equal(keep(2, definition, current), true)
  assert.deepEqual(restore(2), {
    revision: 2,
    request: 'one',
    section: 'visit',
    values: { visit: [{ id: 'first', values: { name: 'Mira' } }] },
  })
  assert.equal(current.session.draft.visit[0].values.proof, 'version')
})

test('another revision and a forgotten draft start empty', () => {
  keep(2, definition, form())
  assert.equal(restore(3), undefined)
  assert.equal(store.size, 0)
  keep(2, definition, form())
  forget()
  assert.equal(restore(2), undefined)
})

test('a browser without room keeps nothing', () => {
  const { setItem } = localStorage
  keep(2, definition, form())
  localStorage.setItem = () => {
    throw new Error('QuotaExceededError')
  }
  assert.equal(keep(2, definition, form()), false)
  localStorage.setItem = setItem
  assert.equal(store.size, 0)
})
