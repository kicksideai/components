// SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
import { expect, it } from 'vitest'
import { issueKey } from './issueKey'

it('reads a full key in any case and a bare number as a key of this board', () => {
  expect(issueKey(' shop-123 ', 'SHOP')).toBe('SHOP-123')
  expect(issueKey('123', 'SHOP')).toBe('SHOP-123')
  expect(issueKey('OLD-7', 'SHOP')).toBe('OLD-7')
})
it('asks for a key when the text cannot be one', () => {
  for (const text of ['', '  ', 'login', 'SHOP-', '-3', '12a']) expect(issueKey(text, 'SHOP')).toBeUndefined()
  expect(issueKey('123')).toBeUndefined()
})
