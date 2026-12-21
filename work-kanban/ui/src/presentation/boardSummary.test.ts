// SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
import { effectScope, nextTick, ref, shallowRef } from 'vue'
import { expect, it, vi } from 'vitest'
import { summaryText, useBoardSummary } from './boardSummary'

const statuses = [
  { id: 'todo', name: 'To Do', category: 'unstarted' }, { id: 'doing', name: 'In Progress', category: 'started' },
  { id: 'blocked', name: 'Blocked', category: 'started' }, { id: 'done', name: 'Done', category: 'completed' },
]
const settle = async () => { await nextTick(); await new Promise(resolve => setTimeout(resolve)) }

it('counts what is open, in progress and blocked', () => {
  expect(summaryText([{ state: 'todo', count: 3 }, { state: 'doing', count: 2 }, { state: 'blocked', count: 1 }, { state: 'done', count: 9 }], statuses))
    .toBe('6 open · 2 in progress · 1 blocked')
})

function summary(read = vi.fn()) {
  const board = ref('b1'), counted = shallowRef<{ state: string, count: number }[]>(), seen = ref<number>()
  const scope = effectScope()
  const text = scope.run(() => useBoardSummary({ board: () => board.value, statuses: () => statuses, counted: () => counted.value, seen: () => seen.value, read }))!
  return { board, counted, seen, text, read, scope }
}

it('reads the same counts on a tab that shows no columns, once for each state of the board', async () => {
  const read = vi.fn().mockResolvedValue([{ state: 'todo', count: 4 }])
  const { seen, text, counted, scope } = summary(read)
  expect(read).not.toHaveBeenCalled()
  seen.value = 7; await settle()
  expect(read).toHaveBeenCalledExactlyOnceWith(7)
  expect(text.value).toBe('4 open · 0 in progress · 0 blocked')
  seen.value = 7; await settle()
  expect(read).toHaveBeenCalledOnce()
  read.mockResolvedValue([{ state: 'done', count: 4 }])
  seen.value = 8; await settle()
  expect(text.value).toBe('0 open · 0 in progress · 0 blocked')
  counted.value = [{ state: 'doing', count: 1 }]; await settle()
  expect(text.value).toBe('1 open · 1 in progress · 0 blocked')
  scope.stop()
})

it('keeps the counts of one board off another and shows none it could not read', async () => {
  const read = vi.fn().mockResolvedValue([{ state: 'todo', count: 4 }])
  const { board, seen, text, scope } = summary(read)
  seen.value = 7; await settle()
  board.value = 'b2'; await nextTick()
  expect(text.value).toBeUndefined()
  read.mockRejectedValue(new Error('offline'))
  seen.value = 9; await settle()
  expect(text.value).toBeUndefined()
  scope.stop()
})
