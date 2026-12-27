// SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
// @vitest-environment happy-dom
import PrimeVue from 'primevue/config'
import { createApp, h, nextTick } from 'vue'
import { afterEach, describe, expect, it, vi } from 'vitest'
import IssueDrawer from './IssueDrawer.vue'
import type { Detail, Issue, Link } from './types'
import type { BoardOption, BoardSchema } from '../work/types'

const crossBoardPeer: Issue = {
  id: 'blocker-9',
  key: 'OPS-9',
  type: 'task',
  state: 'todo',
  version: 1,
  values: { title: 'Provision database' },
  value_states: { title: 'visible' },
}

vi.mock('@wippy-fe/proxy', () => ({ host: { confirm: vi.fn(), toast: vi.fn(), getChatWidget: vi.fn() }, on: vi.fn(), api: {} }))
vi.mock('@iconify/vue', () => ({ Icon: () => null }))
vi.mock('./links', async importOriginal => {
  const actual = await importOriginal<typeof import('./links')>()
  return {
    ...actual,
    withPeers: vi.fn(async (work, board, rows) => {
      const enriched = await actual.withPeers(work, board, rows)
      return enriched.map(row => row.item === crossBoardPeer.id && row.board === 'ops-board' ? { ...row, peer: crossBoardPeer } : row)
    }),
  }
})

const access = { read: true, write: true, delete: true, admin: true }
const board = { board_id: 'web-board', title: 'Web shop', access } as unknown as BoardOption
const schema = {
  compiled: {
    fields: [{ code: 'title', title: 'Summary', form: 'text' }],
    item_types: [{ id: 'task', title: 'Task', process: 'flow', fields: ['title'], parent_types: [false] }],
    processes: [{ id: 'flow', initial: 'todo', states: [{ id: 'todo', name: 'To Do', category: 'unstarted' }], transitions: [] }],
    relation_types: [{ id: 'blocks', outward: 'blocks', inward: 'is blocked by' }],
  },
} as unknown as BoardSchema

const detail: Detail = {
  item: {
    id: 'i1', key: 'WEB-1', type: 'task', state: 'todo', version: 1, visit: 1, created_seq: 1,
    values: { title: 'Ship checkout' }, value_states: { title: 'visible' },
  },
  access, field_edit: { title: 'editable' }, transitions: [],
}

const settle = async () => { for (let turn = 0; turn < 20; turn++) { await nextTick(); await Promise.resolve() } }

let cleanup = () => {}
afterEach(() => { cleanup(); cleanup = () => {} })

describe('IssueDrawer blocker navigation', () => {
  it('emits open with both item id and cross-board id when clicking a cross-board blocker', async () => {
    const onOpen = vi.fn()
    const links: Link[] = [
      { type: 'blocks', source: { board: 'ops-board', item: 'blocker-9' }, target: { board: 'web-board', item: 'i1' } },
    ]
    const work = {
      boardRead: vi.fn((_board: string, method: string) => {
        if (method === 'get') return Promise.resolve(detail)
        if (method === 'list_links') return Promise.resolve({ links })
        return Promise.resolve({ comments: [], entries: [], items: [], stage_runs: [] })
      }),
    }
    const root = document.createElement('div')
    document.body.append(root)
    const app = createApp({
      render: () => h(IssueDrawer, { board, schema, work: work as never, issue: 'i1', sequence: 1, onOpen }),
    }).use(PrimeVue)
    app.mount(root)
    cleanup = () => { app.unmount(); root.remove() }
    await settle()

    const anchor = root.querySelector<HTMLAnchorElement>('.kanban-issue-blockers a.kanban-issue-link')!
    expect(anchor).toBeTruthy()
    expect(anchor.textContent).toContain('OPS-9 · Provision database')
    expect(anchor.getAttribute('href')).toContain('ops-board')

    // Modifier clicks keep default browser navigation and do not emit open.
    anchor.dispatchEvent(new MouseEvent('click', { bubbles: true, cancelable: true, ctrlKey: true }))
    expect(onOpen).not.toHaveBeenCalled()

    // Normal click emits open(row.item, row.board) for the cross-board blocker.
    const event = new MouseEvent('click', { bubbles: true, cancelable: true })
    anchor.dispatchEvent(event)
    expect(event.defaultPrevented).toBe(true)
    expect(onOpen).toHaveBeenCalledExactlyOnceWith('blocker-9', 'ops-board')
  })
})
