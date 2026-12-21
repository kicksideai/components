// SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
import { describe, expect, it, vi } from 'vitest'
import { linkOperation, linkRows, openBlockers, relationChoices, unlinkOperation, withPeers } from './links'
import type { Issue, Link, Schema } from './types'

const schema = {
  fields: [], item_types: [{ id: 'task', title: 'Task', process: 'delivery', fields: [], parent_types: [false] }],
  processes: [{ id: 'delivery', initial: 'todo', states: [
    { id: 'todo', name: 'To Do', category: 'unstarted' }, { id: 'doing', name: 'In Progress', category: 'started' }, { id: 'done', name: 'Done', category: 'completed' },
  ] }],
  relation_types: [{ id: 'blocks', outward: 'blocks', inward: 'is blocked by' }, { id: 'relates', outward: 'relates to', inward: 'relates to', symmetric: true }],
} as unknown as Schema
const issue = (id: string, state: string): Issue => ({ id, key: 'SHOP-' + id, type: 'task', state, version: 1, values: { title: 'Issue ' + id }, value_states: {} })
const link = (type: string, source: string, target: string, board = 'b'): Link => ({ type, source: { board: 'b', item: source }, target: { board, item: target } })

describe('linked issues', () => {
  it('names each link from the open issue and the peer by key, title and state', async () => {
    const work = { boardRead: vi.fn().mockResolvedValue({ items: [issue('2', 'doing'), issue('3', 'done')] }) }
    const rows = await withPeers(work, 'b', linkRows(schema, 'b', '1', [link('blocks', '2', '1'), link('blocks', '1', '3'), { type: 'blocks', source: { unavailable: true }, target: { board: 'b', item: '1' } }]))
    expect(work.boardRead).toHaveBeenCalledExactlyOnceWith('b', 'query', { where: { field: 'id', op: 'in', value: ['2', '3'] }, limit: 2 })
    expect(rows.map(row => [row.label, row.outward, row.peer?.key])).toEqual([['is blocked by', false, 'SHOP-2'], ['blocks', true, 'SHOP-3'], ['is blocked by', false, undefined]])
  })
  it('keeps a link to another board without reading it here', async () => {
    const work = { boardRead: vi.fn() }
    const rows = await withPeers(work, 'b', linkRows(schema, 'b', '1', [link('blocks', '1', '9', 'other')]))
    expect(work.boardRead).not.toHaveBeenCalled()
    expect(rows[0]).toMatchObject({ item: '9', board: 'other' })
  })
  it('counts only open issues as blockers', async () => {
    const work = { boardRead: vi.fn().mockResolvedValue({ items: [issue('2', 'doing'), issue('3', 'done'), issue('4', 'todo')] }) }
    const rows = await withPeers(work, 'b', linkRows(schema, 'b', '1', [link('blocks', '2', '1'), link('blocks', '3', '1'), link('blocks', '1', '4')]))
    expect(openBlockers(schema, rows).map(row => row.peer?.key)).toEqual(['SHOP-2'])
  })
  it('offers each relation in both directions and a symmetric one once', () => {
    expect(relationChoices(schema).map(choice => choice.label)).toEqual(['is blocked by', 'blocks', 'relates to'])
  })
  it('writes the link from the issue that holds it', () => {
    const [blockedBy, blocks, relates] = relationChoices(schema)
    expect(linkOperation('1', blockedBy!, '2')).toEqual({ op: 'link', item: '2', type: 'blocks', target: { item: '1' } })
    expect(linkOperation('1', blocks!, '2')).toEqual({ op: 'link', item: '1', type: 'blocks', target: { item: '2' } })
    expect(linkOperation('1', relates!, '2')).toEqual({ op: 'link', item: '1', type: 'relates', target: { item: '2' } })
  })
  it('removes a link from the side that holds it, and only offers it on this board', () => {
    const [inward, outward, foreign] = linkRows(schema, 'b', '1', [link('blocks', '2', '1'), link('blocks', '1', '3'), { type: 'blocks', source: { board: 'other', item: '7' }, target: { board: 'b', item: '1' } }])
    expect(unlinkOperation('b', '1', inward!)).toEqual({ op: 'unlink', item: '2', type: 'blocks', target: { item: '1' } })
    expect(unlinkOperation('b', '1', outward!)).toEqual({ op: 'unlink', item: '1', type: 'blocks', target: { item: '3', board: 'b' } })
    expect(unlinkOperation('b', '1', foreign!)).toBeUndefined()
  })
})
