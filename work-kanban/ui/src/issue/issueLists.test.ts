// SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
// @vitest-environment happy-dom
import PrimeVue from 'primevue/config'
import { createApp, h, nextTick, type Component } from 'vue'
import { afterEach, describe, expect, it, vi } from 'vitest'
import LinkIssue from './LinkIssue.vue'
import { WorkError } from '../work/client'
import CreateIssue from '../create/CreateIssue.vue'
import type { ItemPage, Schema } from './types'

vi.mock('@wippy-fe/proxy', () => ({ host: { confirm: vi.fn(), toast: vi.fn() }, on: vi.fn(), api: {} }))
vi.mock('@iconify/vue', () => ({ Icon: () => null }))

const compiled = {
  fields: [{ code: 'title', title: 'Summary', form: 'text' }],
  item_types: [{ id: 'task', title: 'Task', process: 'flow', fields: ['title'], parent_types: ['epic', false] },
    { id: 'epic', title: 'Epic', process: 'flow', fields: ['title'], parent_types: [false] }],
  processes: [{ id: 'flow', initial: 'todo', states: [{ id: 'todo', name: 'To Do' }] }],
  relation_types: [{ id: 'blocks', outward: 'blocks', inward: 'is blocked by' }],
} as unknown as Schema
const page = { items: [{ id: 'i2', key: 'WEB-2', type: 'epic', state: 'todo', version: 1, values: { title: 'Order the new hinges' }, value_states: {} }] } as ItemPage
const settle = async () => { for (let turn = 0; turn < 20; turn++) { await nextTick(); await Promise.resolve() } }


let close = () => {}
afterEach(() => close())

// Mounts the form over a board whose issues arrive when the test says so, and opens the named list with one click.
async function openList(form: Component, props: object, label: string) {
  const reads: { answer: (page: ItemPage) => void, fail: (error: unknown) => void }[] = []
  const work = { boardRead: vi.fn(() => new Promise<ItemPage>((answer, fail) => { reads.push({ answer, fail }) })) }
  const root = document.createElement('div')
  document.body.append(root)
  const app = createApp({ render: () => h(form, { work, ...props }) }).use(PrimeVue)
  app.mount(root)
  close = () => { app.unmount(); root.remove() }
  await settle()
  document.querySelector<HTMLElement>(`[role=combobox][aria-label="${label}"]`)!.click()
  await settle()
  return { read: reads[0]!, retried: () => reads.length > 1, text: () => document.querySelector('.p-select-overlay')?.textContent ?? '' }
}

const board = { board_id: 'b1', title: 'Web shop', access: { read: true, write: true, delete: true, admin: true } }
describe.each([
  { list: 'the issues to link', loading: 'Loading issues…', none: 'No other issues', row: 'WEB-2 Order the new hinges', form: LinkIssue as Component,
    label: 'Issue', props: { board: 'b1', schema: compiled, item: 'i1', linked: [], locked: false, relation: 'blocks:inward' } },
  { list: 'the parents of a new issue', loading: 'Loading parents…', none: 'No eligible parents', row: 'WEB-2 · Order the new hinges', form: CreateIssue as Component,
    label: 'Parent', props: { board, schema: { compiled }, visible: true } },
])('The list of $list', ({ form, props, label, loading, none, row }) => {
  it('opens at the first click, says that it loads and shows the rows when they arrive', async () => {
    const list = await openList(form, props, label)
    expect(list.text()).toContain(loading)
    expect(list.text()).not.toContain(none)
    list.read.answer(page)
    await settle()
    expect(list.text()).toContain(row)
    expect(document.querySelector('.p-select-overlay [title]')?.getAttribute('title')).toBe(row)
    expect(list.text()).not.toContain(loading)
  })

  it('says why it could not load and offers another try', async () => {
    const list = await openList(form, props, label)
    list.read.fail(new WorkError({ code: 'projection_paused' }, 503))
    await settle()
    expect(list.text()).toContain('Work could not complete the request. Try again.')
    expect(list.text()).not.toContain(loading)
    expect(list.text()).not.toContain(none)
    ;[...document.querySelectorAll<HTMLElement>('.p-select-overlay button')].find(node => node.textContent?.trim() === 'Retry')!.click()
    await settle()
    expect(list.retried()).toBe(true)
    expect(list.text()).toContain(loading)
  })

  it('says that there is nothing to choose when the board has nothing', async () => {
    const list = await openList(form, props, label)
    list.read.answer({ items: [] })
    await settle()
    expect(list.text()).toContain(none)
  })
})
