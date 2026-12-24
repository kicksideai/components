// SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
import { expect, it } from 'vitest'
import { nounOf } from './noun'

const board = (...titles: string[]) => titles.map(title => ({ title }))

it.each([
  ['Request', 'request', 'requests', 'Request', 'a request'],
  ['Story', 'story', 'stories', 'Story', 'a story'],
  ['Change', 'change', 'changes', 'Change', 'a change'],
  ['Box', 'box', 'boxes', 'Box', 'a box'],
  ['Day', 'day', 'days', 'Day', 'a day'],
  ['Order line', 'order line', 'order lines', 'Order line', 'an order line'],
  ['RFC', 'RFC', 'RFCs', 'RFC', 'a RFC'],
])('names the items of a board with one kind after %s', (title, one, many, One, a) => {
  expect(nounOf(board(title))).toEqual({ one, many, One, a })
})

it('says issue on a board with several kinds or none', () => {
  const issue = { one: 'issue', many: 'issues', One: 'Issue', a: 'an issue' }
  expect(nounOf(board('Bug', 'Story'))).toEqual(issue)
  expect(nounOf([])).toEqual(issue)
  expect(nounOf([{ title: 'Request' }, { title: 'Milestone', plugin: 'planning' }])).toMatchObject({ one: 'request' })
})
