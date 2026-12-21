// SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
import { expect, it, vi } from 'vitest'
import { nounOf } from '../presentation/noun'
import { removalMessage } from './removal'
import type { IssueWork } from './work'

const issue = { id: 'i7', key: 'SHOP-7', values: { title: 'Checkout rewrite' } } as never
function work(answer: Promise<unknown>) { return { boardRead: vi.fn(() => answer) } as unknown as IssueWork }

it.each([
  [0, 'goes to the trash with its comments and history. An administrator'],
  [1, 'goes to the trash with its comments and history and its child issue. An administrator'],
  [2, 'goes to the trash with its comments and history and its 2 child issues. An administrator'],
])('names the %s child issues that go with the issue', async (total, text) => {
  const message = await removalMessage(work(Promise.resolve({ total })), 'b1', issue, nounOf([]))
  expect(message).toContain('SHOP-7 “Checkout rewrite” ' + text)
})

it('asks nothing when the child issues cannot be counted', async () => {
  await expect(removalMessage(work(Promise.reject(new Error('Board offline'))), 'b1', issue, nounOf([]))).rejects.toThrow('Board offline')
})
