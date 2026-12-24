// SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
// @vitest-environment happy-dom
import PrimeVue from 'primevue/config'
import { createApp, h, nextTick, reactive } from 'vue'
import { expect, it, vi } from 'vitest'
import IssueDrawer from './IssueDrawer.vue'
import type { Detail, Operation, WriteResult } from './types'
import type { BoardOption, BoardSchema } from '../work/types'

vi.mock('@wippy-fe/proxy', () => ({ host: { confirm: vi.fn(), toast: vi.fn(), getChatWidget: vi.fn() }, on: vi.fn(), api: {} }))
vi.mock('@iconify/vue', () => ({ Icon: () => null }))

const access = { read: true, write: true, delete: true, admin: true }
const board = { board_id: 'b1', title: 'Web shop', access } as unknown as BoardOption
const schema = { compiled: {
  fields: [{ code: 'title', title: 'Summary', form: 'text' }, { code: 'description', title: 'Description', form: 'text' }],
  item_types: [{ id: 'task', title: 'Task', process: 'flow', fields: ['title', 'description'], parent_types: [false] }],
  processes: [{ id: 'flow', initial: 'todo', states: [{ id: 'todo', name: 'To Do', category: 'todo' }], transitions: [] }],
  relation_types: [],
} } as unknown as BoardSchema

const issue = (version: number, title: string): Detail => ({
  item: { id: 'i1', key: 'WEB-1', type: 'task', state: 'todo', version, visit: 1, created_seq: 1, values: { title }, value_states: { title: 'visible', description: 'visible' } },
  access, field_edit: { title: 'editable', description: 'editable' }, transitions: [],
})
const settle = async () => { for (let turn = 0; turn < 20; turn++) { await nextTick(); await Promise.resolve() } }

function panel() {
  const reads: ((detail: Detail) => void)[] = []
  const writes: { ops: Operation[]; done: (result: WriteResult) => void }[] = []
  const work = { boardRead: vi.fn((_board: string, method: string, body: { ops: Operation[] }) => {
    if (method === 'get') return new Promise(done => reads.push(done))
    if (method === 'apply') return new Promise(done => writes.push({ ops: body.ops, done }))
    return Promise.resolve({ links: [], comments: [], entries: [], stage_runs: [] })
  }) }
  const props = reactive({ board, schema, work: work as never, issue: 'i1', sequence: 1 })
  const root = document.createElement('div')
  document.body.append(root)
  const app = createApp({ render: () => h(IssueDrawer, { ...props, key: 'panel' }) }).use(PrimeVue)
  app.mount(root)
  const button = (name: string) => [...root.querySelectorAll('button')]
    .find(node => node.getAttribute('aria-label') === name || node.textContent?.trim() === name)
  return { root, props, reads, writes, button, close: () => { app.unmount(); root.remove() } }
}

it('takes the next edit once it shows the saved issue, also when a live update replaces the read of the write', async () => {
  const view = panel()
  await settle()
  view.reads.shift()!(issue(1, 'Count the crates'))
  await settle()

  view.button('Edit Summary')!.click()
  await settle()
  const input = view.root.querySelector<HTMLInputElement>('.kanban-inline-editor input')!
  input.value = 'Count the crates twice'
  input.dispatchEvent(new Event('input'))
  input.dispatchEvent(new KeyboardEvent('keydown', { key: 'Enter', bubbles: true }))
  await settle()
  expect(view.writes).toHaveLength(1)
  view.writes[0].done({ applied: true, outcomes: [{ status: 'applied', item: 'i1' }], seq: 2 })
  await settle()
  view.props.sequence = 2
  await settle()
  expect(view.reads).toHaveLength(2)
  view.reads[0](issue(2, 'Count the crates twice'))
  await settle()
  expect(view.button('Add description…')!.getAttribute('aria-disabled')).toBe('true')

  view.reads[1](issue(2, 'Count the crates twice'))
  await settle()
  expect(view.button('Add description…')!.getAttribute('aria-disabled')).toBeNull()

  view.button('Add description…')!.click()
  await settle()
  const description = view.root.querySelector<HTMLTextAreaElement>('.kanban-inline-editor textarea')!
  description.value = 'Two people count every crate.'
  description.dispatchEvent(new Event('input'))
  view.button('Save')!.click()
  await settle()
  expect(view.writes[1].ops).toEqual([expect.objectContaining({ item: 'i1', expect_version: 2, values: { description: 'Two people count every crate.' } })])
  view.close()
})
