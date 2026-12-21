// SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
import { expect, it, vi } from 'vitest'
import type { WorkClient } from '../work/client'
import { bucketQuery, createViewReader, pageIdentity, queryFor, readItemDetail, sharedTab, type SavedView } from './query'

const cursor = { id: 'issue-21', value: 'work-rank' }
const view: SavedView = {
  view_id: 'view', board_id: 'board', title: 'Board',
  view: { type: 'kanban_board', group_by: 'state', order: [{ field: 'rank' }], where: { field: 'type', op: 'eq', value: 'story' } },
}
const filter = { where: { field: 'priority', op: 'eq', value: 'high' } }

it('combines the saved selection with checked filters and preserves the original cursor and rank order', () => {
  const query = queryFor(view, [filter])
  const bucket = bucketQuery(query, { state: 'todo', after: cursor }, 100)
  expect(bucket).toEqual({
    where: { and: [view.view.where, filter.where, { field: 'state', op: 'eq', value: 'todo' }] },
    order: view.view.order, after: cursor, min_seq: 100, limit: 20,
  })
  expect(bucket.after).toBe(cursor)
})

it('invalidates paging on board, schema generation, view definition or selection changes', () => {
  const identity = pageIdentity('board', 1, view, [filter])
  expect(pageIdentity('other', 1, view, [filter])).not.toBe(identity)
  expect(pageIdentity('board', 2, view, [filter])).not.toBe(identity)
  expect(pageIdentity('board', 1, view, [])).not.toBe(identity)
  expect(pageIdentity('board', 1, { ...view, view: { ...view.view, group_by: undefined } }, [filter])).not.toBe(identity)
})

it('reads item detail with Work’s typed item reference and includes only requested sections', async () => {
  const boardRead = vi.fn(async () => ({}))
  const work = { boardRead } as unknown as WorkClient
  await readItemDetail(work, 'board', 'issue-21', ['transitions'])
  expect(boardRead).toHaveBeenCalledExactlyOnceWith('board', 'get', { item: { id: 'issue-21' }, include: ['transitions'] })
})

it('reads every page of shared list and table views in Work order and keeps Board and Backlog lookups', async () => {
  const board = { view_id: 'b0', board_id: 'board', title: 'Board', view: { type: 'kanban_board', group_by: 'state' } }
  const list = { view_id: 'l1', board_id: 'board', title: 'Open requests', view: { type: 'kanban_list', columns: ['title', 'state'] } }
  const crossBoard = { view_id: 'x1', board_id: 'board', title: 'Everything', view: { type: 'kanban_table', boards: ['board', 'other'] } }
  const table = { view_id: 't2', board_id: 'board', title: 'Details', view: { type: 'kanban_table' } }
  const odd = { view_id: 'NOT VALID', board_id: 'board', title: 'Odd', view: { type: 'kanban_list' } }
  const boardRead = vi.fn()
    .mockResolvedValueOnce({ views: [board, list, crossBoard], after: 'p2' })
    .mockResolvedValueOnce({ views: [{ status: 'unavailable' }, table, odd] })
  const reader = createViewReader({ boardRead } as unknown as WorkClient, 'board')
  expect(await reader('kanban_board')).toBe(board)
  const shared = await reader.shared()
  expect(shared.map(view => view.view_id)).toEqual(['l1', 't2'])
  expect(shared.map(sharedTab)).toEqual(['view-l1', 'view-t2'])
  expect(boardRead).toHaveBeenNthCalledWith(2, 'board', 'list_views', { limit: 50, after: 'p2' })
  await expect(reader('kanban_backlog')).rejects.toThrow('This board needs a shared Backlog view.')
  expect(boardRead).toHaveBeenCalledTimes(2)
})
